"use client";

import React, { useMemo, useState } from "react";
import { Layers, FlaskConical, ShieldCheck, CheckCircle2, XCircle } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { cn } from "@/lib/utils/utils";

type QaTab = "bva" | "pyramid" | "doubles";

export function TestingQaVisualizer() {
  const { language } = useI18n();
  const isAr = language === "ar";

  const [tab, setTab] = useState<QaTab>("bva");

  // Boundary Value Analysis: Discount coupon valid strictly for order amount 100..500 inclusive
  const [orderAmount, setOrderAmount] = useState<number>(100);

  // Test Pyramid mix sliders (percentages summing visually or weighted)
  const [unitShare, setUnitShare] = useState(70);
  const [integrationShare, setIntegrationShare] = useState(20);
  const [e2eShare, setE2eShare] = useState(10);

  // Test Double selector
  const [doubleMode, setDoubleMode] = useState<"real_db" | "fake" | "tautology_mock">("real_db");

  const bvaOutcome = useMemo(() => {
    const valid = Number.isFinite(orderAmount) && orderAmount >= 100 && orderAmount <= 500;
    const isBoundary = orderAmount === 99 || orderAmount === 100 || orderAmount === 101 || orderAmount === 499 || orderAmount === 500 || orderAmount === 501;
    let partitionEn = "Inside valid inclusive partition [100..500]";
    let partitionAr = "ضمن نطاق القبول الصالح [100..500]";
    if (orderAmount < 100) {
      partitionEn = "Below lower bound (< 100): must reject cleanly";
      partitionAr = "أقل من الحد الأدنى (< 100): يجب الرفض";
    } else if (orderAmount > 500) {
      partitionEn = "Above upper bound (> 500): must reject cleanly";
      partitionAr = "أعلى من الحد الأقصى (> 500): يجب الرفض";
    }
    return { valid, isBoundary, partitionEn, partitionAr };
  }, [orderAmount]);

  const pyramidStats = useMemo(() => {
    const sum = Math.max(1, unitShare + integrationShare + e2eShare);
    const uPct = Math.round((unitShare / sum) * 100);
    const iPct = Math.round((integrationShare / sum) * 100);
    const ePct = Math.max(0, 100 - uPct - iPct);

    const ciMinutes = Math.max(1, Math.round(uPct * 0.04 + iPct * 0.22 + ePct * 0.75));
    const flakeRisk = Math.min(95, Math.round(ePct * 0.85 + iPct * 0.15));
    const bugCatchScore = Math.min(98, Math.round(uPct * 0.85 + iPct * 1.1 + ePct * 0.6));
    const isIceCream = ePct > uPct;

    return { uPct, iPct, ePct, ciMinutes, flakeRisk, bugCatchScore, isIceCream };
  }, [unitShare, integrationShare, e2eShare]);

  return (
    <div className="rounded-xl border border-emerald-500/25 bg-zinc-950/90 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 pb-3">
        {(
          [
            { id: "bva", icon: FlaskConical, en: "Boundary Value Tester", ar: "اختبار الحدود BVA" },
            { id: "pyramid", icon: Layers, en: "Test Pyramid Simulator", ar: "محاكي هرم الاختبارات" },
            { id: "doubles", icon: ShieldCheck, en: "Mocks vs Real DB Lab", ar: "البدائل الوهمية مقابل القاعدة" }
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
              tab === t.id
                ? "bg-emerald-600/20 border-emerald-400/50 text-emerald-200"
                : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white"
            )}
          >
            <t.icon className="h-3.5 w-3.5" />
            {isAr ? t.ar : t.en}
          </button>
        ))}
      </div>

      {tab === "bva" && (
        <div className="space-y-4 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-zinc-300">
              {isAr
                ? "قاعدة العمل: يقبل الكوبون قيمة طلب بين 100 و 500 شاملتين. اختبر القيم الحرجة على الحواف:"
                : "Rule Under Test: Discount applies ONLY when `100 <= amount <= 500`. Probe edge values:"}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[99, 100, 101, 250, 499, 500, 501].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setOrderAmount(v)}
                  className={cn(
                    "px-2.5 py-1 rounded-md border font-mono tabular-nums transition-colors",
                    orderAmount === v
                      ? "border-indigo-400 bg-indigo-500/20 text-white"
                      : "border-white/10 bg-zinc-900 text-zinc-400 hover:text-white"
                  )}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1.5">
              <span className="text-zinc-400 block">{isAr ? "القيمة المدخلة:" : "Custom Test Input:"}</span>
              <input
                type="number"
                value={orderAmount}
                onChange={(e) => setOrderAmount(Number(e.target.value))}
                className="w-full rounded-lg border border-white/15 bg-zinc-900 px-3 py-2 text-sm text-white font-mono tabular-nums"
              />
            </label>

            <div
              className={cn(
                "rounded-xl border p-3.5 flex items-center gap-3",
                bvaOutcome.valid
                  ? "border-emerald-500/40 bg-emerald-950/20 text-emerald-200"
                  : "border-rose-500/40 bg-rose-950/20 text-rose-200"
              )}
            >
              {bvaOutcome.valid ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
              ) : (
                <XCircle className="h-5 w-5 text-rose-400 shrink-0" />
              )}
              <div>
                <p className="font-semibold">
                  {bvaOutcome.valid ? (isAr ? "مقبول (PASS)" : "ACCEPTED") : isAr ? "مرفوض (REJECT)" : "REJECTED"}
                  {bvaOutcome.isBoundary && (isAr ? " • نقطة حدية BVA!" : " • Critical Boundary Point!")}
                </p>
                <p className="text-[11px] opacity-85 mt-0.5">
                  {isAr ? bvaOutcome.partitionAr : bvaOutcome.partitionEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === "pyramid" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="space-y-3">
            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-zinc-300">Unit Tests (Fast Isolated)</span>
                <span className="font-mono text-emerald-300 tabular-nums">{pyramidStats.uPct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={85}
                value={unitShare}
                onChange={(e) => setUnitShare(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-zinc-300">Integration / DB Tests</span>
                <span className="font-mono text-cyan-300 tabular-nums">{pyramidStats.iPct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={60}
                value={integrationShare}
                onChange={(e) => setIntegrationShare(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-zinc-300">Browser UI E2E Tests</span>
                <span className="font-mono text-amber-300 tabular-nums">{pyramidStats.ePct}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={85}
                value={e2eShare}
                onChange={(e) => setE2eShare(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </label>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg bg-zinc-900 p-2.5 border border-white/10">
                <p className="text-[10px] text-zinc-400">{isAr ? "زمن CI" : "CI Time"}</p>
                <p className="text-base font-bold text-white tabular-nums mt-0.5">{pyramidStats.ciMinutes}m</p>
              </div>
              <div className="rounded-lg bg-zinc-900 p-2.5 border border-white/10">
                <p className="text-[10px] text-zinc-400">{isAr ? "تذبذب" : "Flakiness"}</p>
                <p className="text-base font-bold text-amber-300 tabular-nums mt-0.5">{pyramidStats.flakeRisk}%</p>
              </div>
              <div className="rounded-lg bg-zinc-900 p-2.5 border border-white/10">
                <p className="text-[10px] text-zinc-400">{isAr ? "التغطية" : "Confidence"}</p>
                <p className="text-base font-bold text-emerald-300 tabular-nums mt-0.5">{pyramidStats.bugCatchScore}%</p>
              </div>
            </div>
            <p className={cn("text-xs leading-relaxed", pyramidStats.isIceCream ? "text-rose-300" : "text-emerald-300")}>
              {pyramidStats.isIceCream
                ? isAr
                  ? "تحذير (Ice Cream Cone Anti-Pattern): الاعتماد المفرط على اختبارات الواجهة يبطئ CI ويزيد الأعطال العشوائية."
                  : "Warning (Ice Cream Cone Anti-Pattern): Too many heavy E2E tests drag CI feedback and spike flaky UI breaks."
                : isAr
                  ? "توزيع هرمي سليم: قاعدة واسعة من اختبارات الوحدات السريعة مع تكامل حقيقي وقمة E2E مركزة."
                  : "Healthy Testing Pyramid: fast unit foundation + real contract integration + focused critical E2E journeys."}
            </p>
          </div>
        </div>
      )}

      {tab === "doubles" && (
        <div className="space-y-3 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {(
              [
                { id: "real_db", en: "Real Ephemeral Postgres", ar: "قاعدة Postgres فعلية للاختبار" },
                { id: "fake", en: "In-Memory Fake Repo", ar: "مستودع محاكي In-Memory" },
                { id: "tautology_mock", en: "Mock Everything Blindly", ar: "Mock لكل شيء بلا تحقق" }
              ] as const
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setDoubleMode(m.id)}
                className={cn(
                  "rounded-lg border px-3 py-2 font-medium text-start transition-colors",
                  doubleMode === m.id
                    ? "border-indigo-400 bg-indigo-500/20 text-white"
                    : "border-white/10 bg-zinc-900 text-zinc-400 hover:text-white"
                )}
              >
                {isAr ? m.ar : m.en}
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-zinc-900/70 p-3.5 text-zinc-200 leading-relaxed">
            {doubleMode === "real_db" &&
              (isAr
                ? "يكتشف فورا أخطاء قيود UNIQUE، والفهارس، وعمليات Transaction/Rollback وحالات التوازي الحقيقية!"
                : "Catches real SQL unique constraints, EF Core translation mismatches, foreign keys, and race-condition rollbacks!")}
            {doubleMode === "fake" &&
              (isAr
                ? "سريع ومفيد للتحقق من تدفق التطبيق دون شبكة، لكنه لا يضمن عمل استعلامات SQL الفعلية أو قيود قاعدة البيانات."
                : "Great speed for domain/application flow tests, yet still needs DB integration checks to validate SQL queries & constraints.")}
            {doubleMode === "tautology_mock" &&
              (isAr
                ? "خطر! اختبار يعيد برمجة الدالة بالـ Mock ثم يتأكد أن الـ Mock أعاد ما أعطيته يعطيك ثقة 100% وهمية بينما ينهار الكود بالإنتاج!"
                : "Trap! Tautological mocks verifying your own stubbed return values pass cleanly even when production SQL, serialization, and auth crash!")}
          </div>
        </div>
      )}
    </div>
  );
}
