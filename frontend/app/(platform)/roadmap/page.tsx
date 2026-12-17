"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/i18n-context";
import { CATEGORY_LABELS, DIFFICULTY_LABELS, pickLocalized } from "@/lib/i18n/platform-labels";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import {
  CheckCircle2,
  Lock,
  PlayCircle,
  Clock,
  Sparkles,
  Layers,
  Search,
  ShieldCheck,
  Share2,
  Loader2,
  ChevronDown,
  ChevronUp,
  GitBranch,
  X,
  ArrowRight,
  FlaskConical
} from "lucide-react";

interface PrereqRuleDto {
  targetType: string;
  operator: string;
  requiredIds: string[];
  enforcement: string;
}

interface RoadmapUnitDto {
  id: string;
  conceptId: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  difficulty: string;
  estimatedMinutes: number;
  isFreeTier: boolean;
  tags: string[];
  interactiveModuleIds: string[];
  prerequisites?: PrereqRuleDto[];
  sessionsCount?: number;
  sectionsCount: number;
  status: "completed" | "in_progress" | "not_started";
  isUnlocked: boolean;
  isOptional: boolean;
}

interface RoadmapModuleDto {
  id: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  displayOrder: number;
  units: RoadmapUnitDto[];
}

interface RoadmapPathDto {
  id: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  targetAudience?: { en: string; ar: string } | null;
  category: string;
  displayOrder: number;
  prerequisites?: PrereqRuleDto[];
  recommendedNextPaths: string[];
  totalUnits: number;
  completedUnits: number;
  progressPercent: number;
  isUnlocked: boolean;
  hasFastTrackAccess?: boolean;
  requiresSequentialProgression?: boolean;
  modules: RoadmapModuleDto[];
}

interface TrackAreaGroup {
  id: string;
  label: { en: string; ar: string };
  pathIds: string[];
}

type StatusFilter = "all" | "unlocked" | "completed" | "labs";

const TRACK_AREAS: TrackAreaGroup[] = [
  {
    id: "all",
    label: { en: "All Areas (14 Paths)", ar: "جميع المجالات (14 مساراً)" },
    pathIds: []
  },
  {
    id: "foundations",
    label: { en: "Foundations & Architecture", ar: "التأسيس والمعمارية" },
    pathIds: ["pre-programming", "programming-fundamentals"]
  },
  {
    id: "cs-core",
    label: { en: "CS Core & Math", ar: "جوهر علوم الحاسوب والرياضيات" },
    pathIds: ["object-oriented-programming", "discrete-mathematics", "data-structures"]
  },
  {
    id: "problem-solving",
    label: { en: "Algorithms & CP", ar: "الخوارزميات والتنافسية" },
    pathIds: ["algorithms", "competitive-programming"]
  },
  {
    id: "systems-net",
    label: { en: "OS & Networking", ar: "النظم والشبكات" },
    pathIds: ["operating-systems", "computer-networking"]
  },
  {
    id: "software-eng",
    label: { en: "Software Engineering", ar: "هندسة البرمجيات" },
    pathIds: ["software-engineering"]
  },
  {
    id: "system-design",
    label: { en: "System Design", ar: "تصميم الأنظمة" },
    pathIds: ["system-design"]
  },
  {
    id: "testing-qa",
    label: { en: "Testing & QA", ar: "الاختبار وضمان الجودة" },
    pathIds: ["software-testing-qa"]
  },
  {
    id: "project-mgmt",
    label: { en: "Project Management", ar: "إدارة المشاريع" },
    pathIds: ["project-management"]
  },
  {
    id: "data-db",
    label: { en: "Data & Databases", ar: "البيانات وقواعد البيانات" },
    pathIds: ["databases"]
  }
];

function getAreaForPath(pathId: string): TrackAreaGroup {
  return TRACK_AREAS.slice(1).find((g) => g.pathIds.includes(pathId)) || TRACK_AREAS[2];
}

function PathMiniRing({ percent, done }: { percent: number; done: boolean }) {
  const size = 46;
  const stroke = 4.5;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circ - (clamped / 100) * circ;

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={done ? "#10b981" : "#818cf8"}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-[10px] font-bold text-white tabular-nums">{Math.round(clamped)}%</span>
    </div>
  );
}

interface QuotaPillDto {
  entitlements: {
    planId: string;
    planName: string;
    fastTrackCorePaths: boolean;
    fastTrackAllPaths: boolean;
    dailyAssessmentLimit: number;
    dailyAiMessageLimit: number;
  };
  assessmentsUsedToday: number;
  aiMessagesUsedToday: number;
}

export default function RoadmapPage() {
  const { user } = useAuth();
  const { language: lang } = useI18n();
  const isAr = lang === "ar";

  const [paths, setPaths] = useState<RoadmapPathDto[]>([]);
  const [quota, setQuota] = useState<QuotaPillDto | null>(null);
  const [selectedArea, setSelectedArea] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedPaths, setExpandedPaths] = useState<Record<string, boolean>>({});
  const [showTreeModal, setShowTreeModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const isElevatedRole = Boolean(
    user?.roles?.some((r) => ["SuperAdmin", "Admin", "ContentManager"].includes(r))
  );

  useEffect(() => {
    if (!showTreeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowTreeModal(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [showTreeModal]);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [res, qRes] = await Promise.all([
          apiClient.get<RoadmapPathDto[]>("/api/curriculum/paths"),
          apiClient.get<QuotaPillDto>("/api/subscriptions/quotas").catch(() => ({ data: null as any }))
        ]);
        if (!active) return;
        const list = res.data || [];
        setPaths(list);
        if (qRes?.data) setQuota(qRes.data);

        const urlPathId =
          typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("path") : null;

        const initialExpanded: Record<string, boolean> = {};
        list.forEach((p, idx) => {
          initialExpanded[p.id] = (urlPathId && p.id === urlPathId) || idx < 3 || p.completedUnits > 0;
        });
        setExpandedPaths(initialExpanded);

        if (urlPathId && list.some((p) => p.id === urlPathId)) {
          const area = getAreaForPath(urlPathId);
          if (area) setSelectedArea(area.id);
        }
      } catch (err: any) {
        if (active) {
          setError(
            getApiErrorMessage(err, isAr ? "تعذر تحميل خريطة التعلم." : "Could not load curriculum roadmap.")
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [isAr]);

  const pathTitleMap = useMemo(() => {
    const map = new Map<string, { en: string; ar: string }>();
    for (const p of paths) map.set(p.id, p.title);
    return map;
  }, [paths]);

  const unitTitleMap = useMemo(() => {
    const map = new Map<string, { title: { en: string; ar: string }; pathId: string }>();
    for (const p of paths) {
      for (const m of p.modules) {
        for (const u of m.units) {
          if (!map.has(u.id)) map.set(u.id, { title: u.title, pathId: p.id });
        }
      }
    }
    return map;
  }, [paths]);

  const unitPathCountMap = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of paths) {
      const seenInPath = new Set<string>();
      for (const m of p.modules) {
        for (const u of m.units) {
          if (!seenInPath.has(u.id)) {
            seenInPath.add(u.id);
            map.set(u.id, (map.get(u.id) || 0) + 1);
          }
        }
      }
    }
    return map;
  }, [paths]);

  const uniqueStats = useMemo(() => {
    const seenUnits = new Set<string>();
    const doneUnits = new Set<string>();
    const uniqueConcepts = new Set<string>();
    let totalModules = 0;
    let totalSections = 0;

    for (const p of paths) {
      totalModules += p.modules.length;
      for (const m of p.modules) {
        for (const u of m.units) {
          uniqueConcepts.add(u.conceptId);
          if (!seenUnits.has(u.id)) {
            seenUnits.add(u.id);
            totalSections += u.sectionsCount;
            if (u.status === "completed") doneUnits.add(u.id);
          }
        }
      }
    }
    const sharedUnits = Array.from(unitPathCountMap.values()).filter((c) => c > 1).length;
    return {
      totalUnique: seenUnits.size,
      completedUnique: doneUnits.size,
      totalModules,
      totalConcepts: uniqueConcepts.size,
      totalSections,
      sharedUnits
    };
  }, [paths, unitPathCountMap]);

  const matchesUnitFilter = (u: RoadmapUnitDto, q: string) => {
    if (statusFilter === "completed" && u.status !== "completed") return false;
    if (statusFilter === "unlocked" && !u.isUnlocked) return false;
    if (statusFilter === "labs" && (!u.interactiveModuleIds || u.interactiveModuleIds.length === 0)) return false;
    if (!q) return true;
    return (
      u.title.en.toLowerCase().includes(q) ||
      u.title.ar.toLowerCase().includes(q) ||
      u.description.en.toLowerCase().includes(q) ||
      u.tags.some((t) => t.toLowerCase().includes(q))
    );
  };

  const filterCounts = useMemo(() => {
    const areaObj = TRACK_AREAS.find((a) => a.id === selectedArea);
    const seen = new Map<string, RoadmapUnitDto>();
    for (const p of paths) {
      if (selectedArea !== "all" && areaObj && !areaObj.pathIds.includes(p.id)) continue;
      for (const m of p.modules) {
        for (const u of m.units) {
          if (!seen.has(u.id)) seen.set(u.id, u);
        }
      }
    }
    const list = Array.from(seen.values());
    return {
      all: list.length,
      unlocked: list.filter((u) => u.isUnlocked).length,
      completed: list.filter((u) => u.status === "completed").length,
      labs: list.filter((u) => Boolean(u.interactiveModuleIds && u.interactiveModuleIds.length > 0)).length
    };
  }, [paths, selectedArea]);

  const isFilterActive = statusFilter !== "all" || searchQuery.trim().length > 0;

  const filteredPaths = useMemo(() => {
    const areaObj = TRACK_AREAS.find((a) => a.id === selectedArea);
    const q = searchQuery.trim().toLowerCase();
    return paths.filter((p) => {
      if (selectedArea !== "all" && areaObj && !areaObj.pathIds.includes(p.id)) return false;
      const inPathTitle =
        q &&
        (p.title.en.toLowerCase().includes(q) ||
          p.title.ar.toLowerCase().includes(q) ||
          p.description.en.toLowerCase().includes(q));
      if (inPathTitle && statusFilter === "all") return true;
      return p.modules.some((m) => m.units.some((u) => matchesUnitFilter(u, q)));
    });
  }, [paths, selectedArea, searchQuery, statusFilter]);

  const resolvePrereqNames = (rules?: PrereqRuleDto[]): string => {
    if (!rules || rules.length === 0) return "";
    const labels: string[] = [];
    for (const r of rules.filter((x) => x.enforcement === "hard_lock")) {
      for (const id of r.requiredIds) {
        if (r.targetType === "path") {
          const pTitle = pathTitleMap.get(id);
          labels.push(pTitle ? pickLocalized(pTitle, lang) : id);
        } else {
          const uEntry = unitTitleMap.get(id);
          labels.push(uEntry ? pickLocalized(uEntry.title, lang) : id);
        }
      }
    }
    return labels.slice(0, 3).join(", ");
  };

  const toggleAllExpanded = (expand: boolean) => {
    const next: Record<string, boolean> = {};
    for (const p of paths) next[p.id] = expand;
    setExpandedPaths(next);
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  const masteryPct = uniqueStats.totalUnique > 0 ? (uniqueStats.completedUnique / uniqueStats.totalUnique) * 100 : 0;

  return (
    <div className="space-y-8 max-w-7xl mx-auto" dir={isAr ? "rtl" : "ltr"}>
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-slate-900/90 via-indigo-950/35 to-neutral-950 p-6 md:p-8 shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -end-16 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -start-16 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                <Layers className="h-3.5 w-3.5 me-1.5" />
                {isAr
                  ? `${paths.length} مسارات • ${uniqueStats.totalUnique} وحدة موحدة`
                  : `${paths.length} Paths • ${uniqueStats.totalUnique} Canonical Units`}
              </Badge>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setShowTreeModal(true)}
                className="h-7 text-xs border-indigo-500/30 bg-indigo-500/10 text-indigo-200 hover:bg-indigo-500/20"
              >
                <GitBranch className="h-3.5 w-3.5 me-1.5" />
                {isAr ? "شجرة المنهج الكاملة" : "Curriculum Tree Overview"}
              </Button>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              {isAr ? "خريطة تعلم علوم الحاسوب" : "Computer Science Learning Roadmap"}
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              {isAr
                ? `منهج متكامل يضم ${uniqueStats.totalConcepts} مفهوماً و${uniqueStats.totalSections} قسماً تعليمياً و${uniqueStats.sharedUnits} وحدات مشتركة باحتساب تقدم موحد تلقائياً.`
                : `Structured across ${TRACK_AREAS.length - 1} dedicated track areas spanning ${uniqueStats.totalConcepts} concepts, ${uniqueStats.totalSections} sections, and ${uniqueStats.sharedUnits} cross-path shared units with unified mastery credit.`}
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-white/10 bg-black/40 p-4 shrink-0 self-start lg:self-center">
            <PathMiniRing percent={masteryPct} done={masteryPct >= 100} />
            <div>
              <div className="text-xs text-muted-foreground">
                {isAr ? "الوحدات المتقنة إجمالاً" : "Canonical Mastery"}
              </div>
              <div className="text-lg font-bold text-white tabular-nums">
                {uniqueStats.completedUnique} / {uniqueStats.totalUnique}
              </div>
            </div>
          </div>
        </div>
      </div>

      {isElevatedRole && (
        <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300">
          <ShieldCheck className="h-5 w-5 shrink-0" />
          <span>
            {isAr
              ? "وضع المعاينة الإداري مفعّل: يمكنك تصفح كل الوحدات والاختبارات عبر جميع المسارات مباشرة."
              : "Admin Preview Mode Active: All learning paths, units, and quizzes are unlocked for inspection."}
          </span>
        </div>
      )}

      {!isElevatedRole && quota?.entitlements && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950/75 px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="border-indigo-500/35 text-indigo-300">
              {quota.entitlements.planName} {isAr ? "باقة" : "Tier"}
            </Badge>
            <span className="text-zinc-300">
              {quota.entitlements.fastTrackAllPaths
                ? (isAr ? "كل المسارات الـ 14 مفتوحة بالوصول السريع" : "All 14 tracks unlocked via Fast-Track")
                : quota.entitlements.fastTrackCorePaths
                ? (isAr ? "فتح مباشر للمسارات الأساسية 1-6 وتدرج متسلسل للباقي" : "Fast-Track on Core paths 1-6, sequential beyond")
                : (isAr ? "كل المنهج متاح بالتدرج المتسلسل وحدة تلو الأخرى" : "All curriculum accessible sequentially unit by unit")}
            </span>
          </div>
          <div className="flex items-center gap-3 text-zinc-400 tabular-nums">
            <span>
              {isAr ? "الاختبارات اليوم:" : "Quizzes today:"}{" "}
              <strong className="text-white">
                {quota.assessmentsUsedToday} / {quota.entitlements.dailyAssessmentLimit < 0 ? "Unlimited" : quota.entitlements.dailyAssessmentLimit}
              </strong>
            </span>
            <Link href="/plans" className="text-indigo-300 hover:underline font-medium">
              {isAr ? "عرض الخطط" : "Plans"}
            </Link>
          </div>
        </div>
      )}

      {error && (
        <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* Filter Toolbar */}
      <div className="space-y-3 rounded-2xl border border-white/10 bg-card/45 p-4 backdrop-blur-md">
        <div className="flex flex-wrap gap-2">
          {TRACK_AREAS.map((area) => {
            const active = selectedArea === area.id;
            return (
              <Button
                key={area.id}
                size="sm"
                variant={active ? "default" : "outline"}
                onClick={() => setSelectedArea(area.id)}
                className={active ? "bg-indigo-600 hover:bg-indigo-700 text-white" : "border-white/10 bg-black/20"}
              >
                {isAr ? area.label.ar : area.label.en}
              </Button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-t border-white/5 pt-3">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "all", en: `All Units (${filterCounts.all})`, ar: `كل الوحدات (${filterCounts.all})` },
                { id: "unlocked", en: `Unlocked (${filterCounts.unlocked})`, ar: `المتاحة الآن (${filterCounts.unlocked})` },
                { id: "completed", en: `Completed (${filterCounts.completed})`, ar: `المكتملة (${filterCounts.completed})` },
                { id: "labs", en: `Interactive Labs (${filterCounts.labs})`, ar: `بها مختبر تفاعلي (${filterCounts.labs})` }
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                  statusFilter === f.id
                    ? "border-cyan-400/50 bg-cyan-500/15 text-cyan-200"
                    : "border-white/10 text-muted-foreground hover:text-white"
                }`}
              >
                {isAr ? f.ar : f.en}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative w-full sm:w-64">
              <Search className="h-4 w-4 absolute top-2.5 start-3 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAr ? "ابحث عن مسار أو وحدة..." : "Search paths, units, tags..."}
                className="ps-9 bg-black/30 border-white/10"
              />
            </div>
            <Button size="sm" variant="ghost" onClick={() => toggleAllExpanded(true)} className="text-xs">
              {isAr ? "توسيع الكل" : "Expand All"}
            </Button>
            <Button size="sm" variant="ghost" onClick={() => toggleAllExpanded(false)} className="text-xs">
              {isAr ? "طي الكل" : "Collapse"}
            </Button>
          </div>
        </div>
      </div>

      {/* Paths Accordion List */}
      <div className="space-y-5">
        {filteredPaths.map((p) => {
          const isExpanded = isFilterActive || Boolean(expandedPaths[p.id]);
          const catLabel = CATEGORY_LABELS[p.category] || { en: p.category, ar: p.category };
          const areaBadge = getAreaForPath(p.id);
          const prereqNames = resolvePrereqNames(p.prerequisites);
          const firstMissingPathId = p.prerequisites?.find((r) => r.targetType === "path")?.requiredIds?.[0];
          const q = searchQuery.trim().toLowerCase();

          return (
            <Card
              key={p.id}
              id={`path-${p.id}`}
              className={`border-white/10 transition-all ${
                p.isUnlocked ? "bg-card/65 hover:border-indigo-500/30" : "bg-card/30 opacity-90"
              }`}
            >
              <CardHeader
                className="cursor-pointer select-none"
                onClick={() => setExpandedPaths((prev) => ({ ...prev, [p.id]: !prev[p.id] }))}
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className="text-[11px] border-indigo-500/30 text-indigo-300 bg-indigo-500/5">
                        {isAr ? areaBadge.label.ar : areaBadge.label.en}
                      </Badge>
                      <Badge variant="outline" className="text-[11px]">
                        {isAr ? catLabel.ar : catLabel.en}
                      </Badge>
                      {p.hasFastTrackAccess ? (
                        <Badge variant="outline" className="text-[11px] border-emerald-500/35 text-emerald-300 bg-emerald-500/10">
                          {isAr ? "فتح مباشر (Fast-Track)" : "Fast-Track Open"}
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-[11px] border-zinc-600 text-zinc-300">
                          {isAr ? "تدرج متسلسل" : "Sequential Unlock"}
                        </Badge>
                      )}
                      {!p.isUnlocked && (
                        <Badge variant="warning" className="gap-1">
                          <Lock className="h-3 w-3" />
                          {prereqNames
                            ? isAr
                              ? `يتطلب: ${prereqNames}`
                              : `Requires: ${prereqNames}`
                            : isAr
                              ? "يتطلب إكمال مسار سابق"
                              : "Prerequisite Track Required"}
                        </Badge>
                      )}
                      {p.progressPercent >= 100 && (
                        <Badge variant="success" className="gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          {isAr ? "مكتمل" : "Completed"}
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-xl text-white">{pickLocalized(p.title, lang)}</CardTitle>
                    <CardDescription className="text-sm leading-relaxed">
                      {pickLocalized(p.description, lang)}
                    </CardDescription>
                    {!p.isUnlocked && firstMissingPathId && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedArea("all");
                          setExpandedPaths((prev) => ({ ...prev, [firstMissingPathId]: true }));
                          setTimeout(() => {
                            document.getElementById(`path-${firstMissingPathId}`)?.scrollIntoView({ behavior: "smooth" });
                          }, 80);
                        }}
                        className="text-xs text-amber-300 hover:text-amber-200 underline inline-flex items-center gap-1"
                      >
                        <span>
                          {isAr
                            ? `انتقل إلى المتطلب: ${pathTitleMap.get(firstMissingPathId)?.ar || firstMissingPathId}`
                            : `Go to prerequisite track: ${pathTitleMap.get(firstMissingPathId)?.en || firstMissingPathId}`}
                        </span>
                        <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <PathMiniRing percent={p.progressPercent} done={p.progressPercent >= 100} />
                    <div className="text-end min-w-[100px]">
                      <div className="text-sm font-semibold tabular-nums text-white">
                        {p.completedUnits} / {p.totalUnits} {isAr ? "وحدة" : "units"}
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {p.modules.length} {isAr ? "محاور" : "modules"}
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </div>
                </div>
              </CardHeader>

              {isExpanded && (
                <CardContent className="space-y-6 pt-3 border-t border-white/10">
                  {p.modules.map((mod) => {
                    const visibleUnits = mod.units.filter((u) => matchesUnitFilter(u, q));
                    if (visibleUnits.length === 0 && (q || statusFilter !== "all")) return null;
                    const renderUnits = visibleUnits.length > 0 ? visibleUnits : mod.units;

                    return (
                      <div key={mod.id} className="space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-s-2 border-indigo-500/40 ps-3">
                          <h3 className="text-base font-semibold text-indigo-300">
                            {mod.displayOrder}. {pickLocalized(mod.title, lang)}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {pickLocalized(mod.description, lang)}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 xl:grid-cols-3">
                          {renderUnits.map((u) => {
                            const isCompleted = u.status === "completed";
                            const sharedCount = unitPathCountMap.get(u.id) || 1;
                            const diffLabel = DIFFICULTY_LABELS[u.difficulty] || { en: u.difficulty, ar: u.difficulty };
                            const unitPrereqText = resolvePrereqNames(u.prerequisites);
                            const hasLab = u.interactiveModuleIds && u.interactiveModuleIds.length > 0;

                            return (
                              <div
                                key={`${mod.id}-${u.id}`}
                                className={`flex flex-col justify-between rounded-2xl border p-4 transition-all duration-200 ${
                                  isCompleted
                                    ? "border-emerald-500/35 bg-emerald-950/15 hover:border-emerald-400/50"
                                    : u.isUnlocked
                                      ? "border-white/10 bg-black/35 hover:-translate-y-0.5 hover:border-indigo-500/45 hover:shadow-lg hover:shadow-indigo-950/30"
                                      : "border-white/5 bg-black/20 opacity-80"
                                }`}
                              >
                                <div className="space-y-2.5">
                                  <div className="flex items-center justify-between gap-2">
                                    <Badge
                                      variant={isCompleted ? "success" : u.isUnlocked ? "secondary" : "outline"}
                                      className="text-[10px] gap-1"
                                    >
                                      {isCompleted ? (
                                        <CheckCircle2 className="h-3 w-3" />
                                      ) : u.isUnlocked ? (
                                        <PlayCircle className="h-3 w-3" />
                                      ) : (
                                        <Lock className="h-3 w-3" />
                                      )}
                                      {isAr ? diffLabel.ar : diffLabel.en}
                                    </Badge>

                                    <div className="flex items-center gap-1.5 flex-wrap justify-end">
                                      {hasLab && (
                                        <Badge
                                          variant="outline"
                                          className="text-[10px] border-indigo-400/35 bg-indigo-500/10 text-indigo-300 gap-1"
                                        >
                                          <FlaskConical className="h-2.5 w-2.5" />
                                          {isAr ? "مختبر" : "Lab"}
                                        </Badge>
                                      )}
                                      {sharedCount > 1 && (
                                        <Badge
                                          variant="outline"
                                          className="text-[10px] border-cyan-500/35 bg-cyan-500/10 text-cyan-300 gap-1"
                                          title={
                                            isAr
                                              ? `وحدة مشتركة ومحتسبة عبر ${sharedCount} مسارات`
                                              : `Canonical unit shared across ${sharedCount} paths`
                                          }
                                        >
                                          <Share2 className="h-2.5 w-2.5" />
                                          {isAr ? `مشتركة (${sharedCount})` : `Shared (${sharedCount})`}
                                        </Badge>
                                      )}
                                      {!u.isFreeTier && (
                                        <Badge variant="outline" className="text-[10px] border-amber-500/35 text-amber-300">
                                          Pro
                                        </Badge>
                                      )}
                                    </div>
                                  </div>

                                  <h4 className="font-bold text-sm leading-snug text-white">
                                    {pickLocalized(u.title, lang)}
                                  </h4>
                                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                                    {pickLocalized(u.description, lang)}
                                  </p>
                                  {!u.isUnlocked && unitPrereqText && (
                                    <p className="text-[11px] text-amber-300/90">
                                      {isAr ? `المتطلب: ${unitPrereqText}` : `Prereq: ${unitPrereqText}`}
                                    </p>
                                  )}
                                </div>

                                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2 text-[11px] text-muted-foreground tabular-nums">
                                    <span className="flex items-center gap-1">
                                      <Clock className="h-3 w-3" />
                                      {u.estimatedMinutes}m
                                    </span>
                                    {Boolean(u.sessionsCount && u.sessionsCount > 0) && (
                                      <>
                                        <span>•</span>
                                        <span>{u.sessionsCount} {isAr ? "جلسات" : "sess"}</span>
                                      </>
                                    )}
                                    <span>•</span>
                                    <span>{u.sectionsCount} {isAr ? "أقسام" : "sec"}</span>
                                  </div>

                                  <Button
                                    asChild
                                    size="sm"
                                    variant={isCompleted ? "outline" : "default"}
                                    className={!isCompleted && u.isUnlocked ? "bg-indigo-600 hover:bg-indigo-500 text-white" : ""}
                                  >
                                    <Link href={`/roadmap/unit/${u.id}?path=${p.id}`}>
                                      {isCompleted
                                        ? isAr
                                          ? "مراجعة"
                                          : "Review"
                                        : u.isUnlocked
                                          ? isAr
                                            ? "ابدأ"
                                            : "Start"
                                          : isAr
                                            ? "معاينة"
                                            : "Inspect"}
                                    </Link>
                                  </Button>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              )}
            </Card>
          );
        })}
        {filteredPaths.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-card/45 p-8 text-center space-y-3">
            <p className="text-sm text-zinc-300">
              {isAr
                ? "لا توجد وحدات مطابقة لهذا الفلتر حالياً في هذا القسم."
                : "No curriculum units match the selected filter in this area yet."}
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setStatusFilter("all");
                setSearchQuery("");
              }}
            >
              {isAr ? "إظهار كل الوحدات" : "Reset Filters"}
            </Button>
          </div>
        )}
      </div>

      {/* Curriculum Architecture Tree Overview Modal */}
      {showTreeModal && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain touch-pan-y p-4 sm:p-6 animate-in fade-in duration-150"
          onClick={() => setShowTreeModal(false)}
        >
          <div className="flex min-h-full items-center justify-center">
            <div
              role="dialog"
              aria-modal="true"
              className="w-full max-w-4xl max-h-[88vh] flex flex-col rounded-3xl border border-white/15 bg-neutral-950/95 shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
              dir={isAr ? "rtl" : "ltr"}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-neutral-900/80 shrink-0">
                <div>
                  <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <GitBranch className="w-5 h-5 text-indigo-400" />
                    {isAr ? "شجرة معمارية المنهج الكاملة" : "Canonical Curriculum Tree Overview"}
                  </h2>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {isAr
                      ? `${paths.length} مسارات | ${uniqueStats.totalModules} وحدة تنظيمية | ${uniqueStats.totalConcepts} مفهوماً | ${uniqueStats.totalUnique} وحدة تعليمية | ${uniqueStats.totalSections} قسماً`
                      : `${paths.length} Paths | ${uniqueStats.totalModules} Modules | ${uniqueStats.totalConcepts} Concepts | ${uniqueStats.totalUnique} Units | ${uniqueStats.totalSections} Sections`}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowTreeModal(false)}
                  aria-label="Close modal"
                  className="rounded-xl border border-white/10 bg-white/5 p-2 text-neutral-400 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1 space-y-5 text-sm">
              {TRACK_AREAS.slice(1).map((area) => {
                const areaPaths = paths.filter((p) => area.pathIds.includes(p.id));
                if (areaPaths.length === 0) return null;
                return (
                  <div key={area.id} className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
                    <div className="font-bold text-indigo-300 text-base">
                      {isAr ? area.label.ar : area.label.en}
                    </div>
                    <div className="space-y-3 ps-3 border-s border-indigo-500/30">
                      {areaPaths.map((p) => (
                        <div key={p.id} className="space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-semibold text-white">{pickLocalized(p.title, lang)}</span>
                            <span className="text-xs text-muted-foreground">
                              {p.modules.length} {isAr ? "محاور" : "modules"} / {p.totalUnits} {isAr ? "وحدات" : "units"}
                            </span>
                          </div>
                          <div className="grid gap-1.5 sm:grid-cols-2 ps-3">
                            {p.modules.map((m) => (
                              <div key={m.id} className="rounded-lg border border-white/5 bg-black/30 p-2.5 text-xs">
                                <div className="font-medium text-neutral-200 mb-1">
                                  {m.displayOrder}. {pickLocalized(m.title, lang)}
                                </div>
                                <ul className="space-y-1 text-neutral-400">
                                  {m.units.map((u) => {
                                    const shared = (unitPathCountMap.get(u.id) || 1) > 1;
                                    return (
                                      <li key={u.id} className="flex items-center justify-between gap-2">
                                        <Link
                                          href={`/roadmap/unit/${u.id}?path=${p.id}`}
                                          onClick={() => setShowTreeModal(false)}
                                          className="hover:text-indigo-300 truncate"
                                        >
                                          {pickLocalized(u.title, lang)}
                                        </Link>
                                        <span className="shrink-0 text-[10px] text-neutral-500">
                                          {u.sectionsCount}s{shared ? (isAr ? " | مشترك" : " | shared") : ""}
                                        </span>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
