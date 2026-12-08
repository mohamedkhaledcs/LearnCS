"use client";

import React, { useState } from "react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GitBranch, GitCommitHorizontal, GitMerge, RotateCcw } from "lucide-react";

type CommitNode = {
  id: string;
  label: string;
  parents: string[];
  branch: "main" | "feature";
  col: number;
  row: number;
};

type GitWorkflowScenario = "initial" | "merge" | "rebase";

export function GitWorkflowVisualizer() {
  const { language } = useI18n();
  const isAr = language === "ar";
  const [scenario, setScenario] = useState<GitWorkflowScenario>("initial");
  const [stepNote, setStepNote] = useState<string>(
    isAr
      ? "تم إنشاء فرع feature/auth من النقطة c2 وتطوّر كلا الفرعين بالتوازي."
      : "Branch feature/auth split off c2 while main also gained c3."
  );

  const commits: CommitNode[] =
    scenario === "initial"
      ? [
          { id: "c1", label: "a1f3 init", parents: [], branch: "main", col: 0, row: 0 },
          { id: "c2", label: "b4d9 routes", parents: ["c1"], branch: "main", col: 1, row: 0 },
          { id: "c3", label: "d80c hotfix", parents: ["c2"], branch: "main", col: 2, row: 0 },
          { id: "f1", label: "e91a login UI", parents: ["c2"], branch: "feature", col: 2, row: 1 },
          { id: "f2", label: "f20b jwt guard", parents: ["f1"], branch: "feature", col: 3, row: 1 }
        ]
      : scenario === "merge"
        ? [
            { id: "c1", label: "a1f3 init", parents: [], branch: "main", col: 0, row: 0 },
            { id: "c2", label: "b4d9 routes", parents: ["c1"], branch: "main", col: 1, row: 0 },
            { id: "c3", label: "d80c hotfix", parents: ["c2"], branch: "main", col: 2, row: 0 },
            { id: "f1", label: "e91a login UI", parents: ["c2"], branch: "feature", col: 2, row: 1 },
            { id: "f2", label: "f20b jwt guard", parents: ["f1"], branch: "feature", col: 3, row: 1 },
            { id: "m1", label: "9c4e merge commit", parents: ["c3", "f2"], branch: "main", col: 4, row: 0 }
          ]
        : [
            { id: "c1", label: "a1f3 init", parents: [], branch: "main", col: 0, row: 0 },
            { id: "c2", label: "b4d9 routes", parents: ["c1"], branch: "main", col: 1, row: 0 },
            { id: "c3", label: "d80c hotfix", parents: ["c2"], branch: "main", col: 2, row: 0 },
            { id: "f1r", label: "7a1d login UI*", parents: ["c3"], branch: "feature", col: 3, row: 0 },
            { id: "f2r", label: "8b92 jwt guard*", parents: ["f1r"], branch: "feature", col: 4, row: 0 }
          ];

  const mainTip = scenario === "merge" ? "m1" : "c3";
  const featureTip = scenario === "initial" || scenario === "merge" ? "f2" : "f2r";

  const nodePos = (c: CommitNode) => ({
    x: 60 + c.col * 125,
    y: c.row === 0 ? 75 : 175
  });

  const byId = new Map(commits.map((c) => [c.id, c]));

  const runMerge = () => {
    setScenario("merge");
    setStepNote(
      isAr
        ? "`git merge` يحافظ على التاريخ كما حدث فعلياً ويضيف عقدة دمج لها أبوان (c3 + f2)، لذا فهو آمن تماماً للفروع المشتركة."
        : "`git merge` preserves exact history and creates a 2-parent merge commit (c3 + f2), safe on shared branches."
    );
  };

  const runRebase = () => {
    setScenario("rebase");
    setStepNote(
      isAr
        ? "`git rebase main` يعيد تطبيق تغييراتك فوق أحدث main برموز SHA جديدة (*): تاريخ خطي نظيف، لكنه يُمنع بعد الـ push على فرع مشترك!"
        : "`git rebase main` replays feature commits onto c3 with brand-new SHA hashes (*): linear history, but never rebase shared pushed branches!"
    );
  };

  const reset = () => {
    setScenario("initial");
    setStepNote(
      isAr
        ? "تمت إعادة الحالة الابتدائية: فرع main وفرع feature/auth تفرعا بعد c2."
        : "Reset to initial diverged DAG: main and feature/auth diverged after c2."
    );
  };

  return (
    <Card className="border-white/10 bg-slate-950/80" dir={isAr ? "rtl" : "ltr"}>
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <CardTitle className="text-lg flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-cyan-400" />
              {isAr ? "محاكي شجرة Git: الدمج مقابل إعادة التأسيس" : "Interactive Git DAG: Merge vs Rebase Simulator"}
            </CardTitle>
            <CardDescription className="mt-1">
              {isAr
                ? "قارن أثر الدمج (Preserve History) وإعادة التأسيس (Linear SHA Rewrite) على رسم الالتزامات الموجه."
                : "Compare non-destructive 2-parent merges vs history-rewriting linear rebases."}
            </CardDescription>
          </div>
          <Badge variant="outline" className="font-mono text-xs border-cyan-500/30 text-cyan-300">
            HEAD -&gt; {scenario === "rebase" ? "feature/auth" : "main"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant={scenario === "merge" ? "default" : "outline"} onClick={runMerge}>
            <GitMerge className="h-4 w-4 me-1.5" />
            git merge feature/auth
          </Button>
          <Button size="sm" variant={scenario === "rebase" ? "default" : "outline"} onClick={runRebase}>
            <GitCommitHorizontal className="h-4 w-4 me-1.5" />
            git rebase main
          </Button>
          <Button size="sm" variant="ghost" onClick={reset}>
            <RotateCcw className="h-4 w-4 me-1.5" />
            {isAr ? "إعادة ضبط" : "Reset DAG"}
          </Button>
        </div>

        {/* SVG Commit DAG (LTR layout for technical graph clarity) */}
        <div dir="ltr" className="rounded-xl border border-white/10 bg-black/50 p-3 overflow-x-auto">
          <svg viewBox="0 0 620 235" className="w-full min-w-[520px] h-52">
            {commits.map((c) =>
              c.parents.map((pid) => {
                const parent = byId.get(pid);
                if (!parent) return null;
                const p1 = nodePos(parent);
                const p2 = nodePos(c);
                return (
                  <path
                    key={`${pid}-${c.id}`}
                    d={`M ${p1.x} ${p1.y} C ${(p1.x + p2.x) / 2} ${p1.y}, ${(p1.x + p2.x) / 2} ${p2.y}, ${p2.x} ${p2.y}`}
                    fill="none"
                    stroke={c.branch === "feature" ? "#a78bfa" : "#22d3ee"}
                    strokeWidth="2.5"
                    strokeDasharray={scenario === "rebase" && c.branch === "feature" ? "5 3" : undefined}
                  />
                );
              })
            )}

            {commits.map((c) => {
              const { x, y } = nodePos(c);
              const isMainTip = c.id === mainTip;
              const isFeatTip = c.id === featureTip;
              const fill = c.branch === "feature" ? "#7c3aed" : "#0891b2";

              return (
                <g key={c.id}>
                  <circle cx={x} cy={y} r="18" fill={fill} stroke="#0f172a" strokeWidth="3" />
                  <text x={x} y={y + 4} textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="monospace">
                    {c.id}
                  </text>
                  <text x={x} y={y + 34} textAnchor="middle" fill="#cbd5e1" fontSize="10" fontFamily="monospace">
                    {c.label}
                  </text>
                  {isMainTip && (
                    <g transform={`translate(${x - 24}, ${y - 44})`}>
                      <rect width="48" height="18" rx="5" fill="#0e7490" stroke="#22d3ee" strokeWidth="1" />
                      <text x="24" y="12" textAnchor="middle" fill="#ecfeff" fontSize="10" fontWeight="700" fontFamily="monospace">
                        main
                      </text>
                    </g>
                  )}
                  {isFeatTip && (
                    <g transform={`translate(${x - 42}, ${y - (isMainTip ? 66 : 44)})`}>
                      <rect width="84" height="18" rx="5" fill="#5b21b6" stroke="#a78bfa" strokeWidth="1" />
                      <text x="42" y="12" textAnchor="middle" fill="#f5f3ff" fontSize="10" fontWeight="700" fontFamily="monospace">
                        feature/auth
                      </text>
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="rounded-lg border border-cyan-500/20 bg-cyan-950/20 px-4 py-3 text-xs md:text-sm text-cyan-100">
          {stepNote}
        </div>
      </CardContent>
    </Card>
  );
}
