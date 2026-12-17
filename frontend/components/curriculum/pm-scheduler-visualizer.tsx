"use client";

import React, { useMemo, useState } from "react";
import { CalendarClock, Gauge, ShieldAlert, RotateCcw } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { cn } from "@/lib/utils/utils";

type PmTab = "pert_cpm" | "kanban_wip" | "risk_emv";

export function PmSchedulerVisualizer() {
  const { language } = useI18n();
  const isAr = language === "ar";

  const [tab, setTab] = useState<PmTab>("pert_cpm");

  // 3-Point PERT inputs
  const [opt, setOpt] = useState(2);
  const [likely, setLikely] = useState(5);
  const [pess, setPess] = useState(14);

  // CPM DAG durations: A -> B -> D -> E, and A -> C -> D (parallel branch C beside B)
  const [durA, setDurA] = useState(2);
  const [durB, setDurB] = useState(6);
  const [durC, setDurC] = useState(3);
  const [durD, setDurD] = useState(2);

  // Kanban Little's Law
  const [wip, setWip] = useState(24);
  const [throughput, setThroughput] = useState(8);
  const [qaLimit, setQaLimit] = useState(4);
  const [qaWaiting, setQaWaiting] = useState(4);

  // Risk EMV
  const [riskProb, setRiskProb] = useState(25);
  const [riskImpact, setRiskImpact] = useState(40000);
  const [strategy, setStrategy] = useState<"Avoid" | "Transfer" | "Mitigate" | "Accept">("Mitigate");

  const pertStats = useMemo(() => {
    const safeLikely = Math.max(opt, likely);
    const safePess = Math.max(safeLikely, pess);
    const expected = (opt + 4 * safeLikely + safePess) / 6;
    const stdDev = (safePess - opt) / 6;
    return {
      expected: expected.toFixed(1),
      stdDev: stdDev.toFixed(2),
      rangeLow: Math.max(1, expected - stdDev).toFixed(1),
      rangeHigh: (expected + stdDev).toFixed(1)
    };
  }, [opt, likely, pess]);

  const cpmStats = useMemo(() => {
    const esA = 0;
    const efA = esA + durA;

    const esB = efA;
    const efB = esB + durB;

    const esC = efA;
    const efC = esC + durC;

    const esD = Math.max(efB, efC);
    const efD = esD + durD;

    const lfD = efD;
    const lsD = lfD - durD;

    const lfB = lsD;
    const lsB = lfB - durB;
    const floatB = lsB - esB;

    const lfC = lsD;
    const lsC = lfC - durC;
    const floatC = lsC - esC;

    const lfA = Math.min(lsB, lsC);
    const lsA = lfA - durA;
    const floatA = lsA - esA;

    return {
      totalDuration: efD,
      criticalPath: floatB === 0 && floatC > 0 ? "A -> B -> D" : floatC === 0 && floatB > 0 ? "A -> C -> D" : "A -> (B & C) -> D",
      tasks: [
        { id: "A", nameEn: "Setup & Charter", nameAr: "الإعداد والميثاق", dur: durA, es: esA, ef: efA, ls: lsA, lf: lfA, slack: floatA },
        { id: "B", nameEn: "Core API & DB", nameAr: "الواجهة والقاعدة", dur: durB, es: esB, ef: efB, ls: lsB, lf: lfB, slack: floatB },
        { id: "C", nameEn: "Docs & Assets", nameAr: "التوثيق والأصول", dur: durC, es: esC, ef: efC, ls: lsC, lf: lfC, slack: floatC },
        { id: "D", nameEn: "Release & Verify", nameAr: "الإطلاق والتحقق", dur: durD, es: esD, ef: efD, ls: lsD, lf: lfD, slack: 0 }
      ]
    };
  }, [durA, durB, durC, durD]);

  const cycleTimeWeeks = useMemo(() => {
    return (wip / Math.max(1, throughput)).toFixed(1);
  }, [wip, throughput]);

  const emvDollars = useMemo(() => {
    return Math.round((riskProb / 100) * riskImpact);
  }, [riskProb, riskImpact]);

  const resetAll = () => {
    setOpt(2);
    setLikely(5);
    setPess(14);
    setDurA(2);
    setDurB(6);
    setDurC(3);
    setDurD(2);
    setWip(24);
    setThroughput(8);
    setQaLimit(4);
    setQaWaiting(4);
    setRiskProb(25);
    setRiskImpact(40000);
    setStrategy("Mitigate");
  };

  return (
    <div className="rounded-xl border border-indigo-500/25 bg-zinc-950/90 p-4 sm:p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "pert_cpm", icon: CalendarClock, en: "PERT & Critical Path (CPM)", ar: "تقدير PERT والمسار الحرج" },
              { id: "kanban_wip", icon: Gauge, en: "Kanban & Little's Law", ar: "قانون ليتل وWIP" },
              { id: "risk_emv", icon: ShieldAlert, en: "Risk EMV & Strategy", ar: "حساب EMV والمخاطر" }
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors",
                tab === t.id
                  ? "bg-indigo-600/25 border-indigo-400/50 text-indigo-200"
                  : "bg-white/[0.03] border-white/10 text-zinc-400 hover:text-white"
              )}
            >
              <t.icon className="h-3.5 w-3.5" />
              {isAr ? t.ar : t.en}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white px-2 py-1 rounded-md border border-white/10"
        >
          <RotateCcw className="h-3 w-3" />
          {isAr ? "إعادة ضبط" : "Reset"}
        </button>
      </div>

      {tab === "pert_cpm" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-indigo-300">
                {isAr ? "1. حاسبة PERT ثلاثي النقاط" : "1. Three-Point PERT Estimator"}
              </span>
              <span className="text-xs font-mono text-emerald-300 tabular-nums">
                E = {pertStats.expected}d (±{pertStats.stdDev}d)
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-xs">
              <label className="space-y-1">
                <span className="text-zinc-400 block">{isAr ? "المتفائل (O)" : "Optimistic (O)"}</span>
                <input
                  type="number"
                  min={1}
                  max={60}
                  value={opt}
                  onChange={(e) => setOpt(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-md border border-white/15 bg-zinc-900 px-2 py-1 text-white tabular-nums"
                />
              </label>
              <label className="space-y-1">
                <span className="text-zinc-400 block">{isAr ? "المرجح (M)" : "Likely (M)"}</span>
                <input
                  type="number"
                  min={1}
                  max={90}
                  value={likely}
                  onChange={(e) => setLikely(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-md border border-white/15 bg-zinc-900 px-2 py-1 text-white tabular-nums"
                />
              </label>
              <label className="space-y-1">
                <span className="text-zinc-400 block">{isAr ? "المتشائم (P)" : "Pessimistic (P)"}</span>
                <input
                  type="number"
                  min={1}
                  max={120}
                  value={pess}
                  onChange={(e) => setPess(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-md border border-white/15 bg-zinc-900 px-2 py-1 text-white tabular-nums"
                />
              </label>
            </div>
            <p className="text-[11px] text-zinc-400">
              {isAr
                ? `نطاق الثقة 68%: من ${pertStats.rangeLow} إلى ${pertStats.rangeHigh} يوم عبر الوزن (O + 4M + P) / 6.`
                : `68% confidence interval: ${pertStats.rangeLow}d to ${pertStats.rangeHigh}d using Beta (O + 4M + P) / 6.`}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-cyan-300">
                {isAr ? "2. محلل المسار الحرج CPM والفائض Float" : "2. CPM Forward/Backward Pass & Float"}
              </span>
              <span className="text-xs font-mono text-amber-300 tabular-nums">
                {isAr ? `المدة: ${cpmStats.totalDuration} يوم | المسار الحرج: ${cpmStats.criticalPath}` : `Total: ${cpmStats.totalDuration}d | Critical: ${cpmStats.criticalPath}`}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              {[
                { label: "A", val: durA, set: setDurA },
                { label: "B (Main)", val: durB, set: setDurB },
                { label: "C (Parallel)", val: durC, set: setDurC },
                { label: "D (Launch)", val: durD, set: setDurD }
              ].map((item) => (
                <label key={item.label} className="space-y-1">
                  <span className="text-[11px] text-zinc-400 block">{item.label}</span>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={item.val}
                    onChange={(e) => item.set(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-md border border-white/15 bg-zinc-900 px-2 py-1 text-white tabular-nums"
                  />
                </label>
              ))}
            </div>

            <div className="space-y-1.5 text-xs">
              {cpmStats.tasks.map((t) => {
                const isCritical = t.slack === 0;
                return (
                  <div
                    key={t.id}
                    className={cn(
                      "flex items-center justify-between rounded-lg border px-3 py-1.5 tabular-nums",
                      isCritical ? "border-rose-500/40 bg-rose-950/20 text-rose-100" : "border-white/10 bg-zinc-900/60 text-zinc-300"
                    )}
                  >
                    <span className="font-medium">
                      {t.id}: {isAr ? t.nameAr : t.nameEn}
                    </span>
                    <span className="font-mono text-[11px]">
                      ES:{t.es} EF:{t.ef} | Float: {t.slack}d {isCritical ? "(CRITICAL)" : ""}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === "kanban_wip" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
            <p className="font-semibold text-indigo-300">
              {isAr ? "محاكي قانون ليتل: Cycle Time = WIP / Throughput" : "Little's Law Simulator: Cycle Time = WIP / Throughput"}
            </p>
            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-zinc-400">{isAr ? "العمل المفتوح بالتوازي (WIP)" : "Active Concurrent WIP Tickets"}</span>
                <span className="font-mono text-white tabular-nums">{wip}</span>
              </div>
              <input
                type="range"
                min={4}
                max={40}
                value={wip}
                onChange={(e) => setWip(Number(e.target.value))}
                className="w-full accent-indigo-500"
              />
            </label>
            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-zinc-400">{isAr ? "الإنجاز الأسبوعي (Throughput)" : "Weekly Throughput (tickets/wk)"}</span>
                <span className="font-mono text-white tabular-nums">{throughput}/wk</span>
              </div>
              <input
                type="range"
                min={2}
                max={16}
                value={throughput}
                onChange={(e) => setThroughput(Number(e.target.value))}
                className="w-full accent-cyan-400"
              />
            </label>
            <div className="rounded-lg border border-indigo-500/30 bg-indigo-950/25 p-3">
              <p className="text-zinc-400">{isAr ? "متوسط زمن تسليم التذكرة للعميل:" : "Average Customer Delivery Cycle Time:"}</p>
              <p className="text-2xl font-bold text-white tabular-nums mt-0.5">
                {cycleTimeWeeks} {isAr ? "أسابيع" : "weeks"}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
            <p className="font-semibold text-amber-300">
              {isAr ? "مختبر سقف أعمدة QA (WIP Pull Policy)" : "QA Column WIP Cap & Swarming Check"}
            </p>
            <div className="grid grid-cols-2 gap-3">
              <label className="space-y-1">
                <span className="text-zinc-400 block">{isAr ? "الحد الأقصى لعمود QA" : "QA WIP Limit"}</span>
                <input
                  type="number"
                  min={1}
                  max={10}
                  value={qaLimit}
                  onChange={(e) => setQaLimit(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-md border border-white/15 bg-zinc-900 px-2.5 py-1.5 text-white tabular-nums"
                />
              </label>
              <label className="space-y-1">
                <span className="text-zinc-400 block">{isAr ? "التذاكر الحالية في QA" : "Current QA Cards"}</span>
                <input
                  type="number"
                  min={0}
                  max={12}
                  value={qaWaiting}
                  onChange={(e) => setQaWaiting(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded-md border border-white/15 bg-zinc-900 px-2.5 py-1.5 text-white tabular-nums"
                />
              </label>
            </div>
            <div
              className={cn(
                "rounded-lg border p-3 leading-relaxed",
                qaWaiting >= qaLimit
                  ? "border-amber-500/40 bg-amber-950/20 text-amber-200"
                  : "border-emerald-500/35 bg-emerald-950/15 text-emerald-200"
              )}
            >
              {qaWaiting >= qaLimit
                ? isAr
                  ? `العمود ممتلئ (${qaWaiting}/${qaLimit}): توقف عن سحب مهام جديدة وتعاون في اختبار البطاقات العالقة لفك الاختناق!`
                  : `Pull blocked (${qaWaiting}/${qaLimit} full): Stop starting new tickets and swarm on QA review to clear the bottleneck!`
                : isAr
                  ? `التدفق صحي (${qaWaiting}/${qaLimit}): السحب مسموح بمجرد استيفاء شروط جاهزية الاختبار.`
                  : `Healthy flow (${qaWaiting}/${qaLimit}): Next Ready card may enter QA once explicit exit criteria pass.`}
            </div>
          </div>
        </div>
      )}

      {tab === "risk_emv" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
            <p className="font-semibold text-indigo-300">
              {isAr ? "حساب القيمة النقدية المتوقعة (EMV = P x Impact)" : "Quantitative Risk Exposure (EMV = Probability x Impact)"}
            </p>
            <label className="block space-y-1">
              <div className="flex justify-between">
                <span className="text-zinc-400">{isAr ? "احتمال الحدوث (%)" : "Occurrence Probability (%)"}</span>
                <span className="font-mono text-white tabular-nums">{riskProb}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={95}
                step={5}
                value={riskProb}
                onChange={(e) => setRiskProb(Number(e.target.value))}
                className="w-full accent-indigo-500"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-zinc-400 block">{isAr ? "تكلفة الأثر المالي ($)" : "Financial Impact ($)"}</span>
              <input
                type="number"
                min={1000}
                step={1000}
                value={riskImpact}
                onChange={(e) => setRiskImpact(Math.max(1000, Number(e.target.value) || 1000))}
                className="w-full rounded-md border border-white/15 bg-zinc-900 px-2.5 py-1.5 text-white tabular-nums"
              />
            </label>
            <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 p-3">
              <span className="text-zinc-400">{isAr ? "احتياطي الطوارئ المطلوب (EMV):" : "Recommended Contingency Reserve (EMV):"}</span>
              <p className="text-2xl font-bold text-amber-300 tabular-nums mt-0.5">${emvDollars.toLocaleString()}</p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4 space-y-3">
            <p className="font-semibold text-cyan-300">{isAr ? "اختر استراتيجية الاستجابة للخطر:" : "Pick Threat Response Strategy:"}</p>
            <div className="grid grid-cols-2 gap-2">
              {(["Avoid", "Transfer", "Mitigate", "Accept"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setStrategy(s)}
                  className={cn(
                    "rounded-lg border px-3 py-2 font-medium transition-colors text-start",
                    strategy === s
                      ? "border-indigo-400 bg-indigo-500/20 text-white"
                      : "border-white/10 bg-zinc-900 text-zinc-400 hover:text-white"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            <p className="text-zinc-300 leading-relaxed">
              {strategy === "Avoid" &&
                (isAr
                  ? "إزالة سبب الخطر كليا (مثل تفويض حفظ البطاقات لبوابة Stripe بدل تخزينها محليا)."
                  : "Eliminate threat root cause completely (e.g., use tokenized Stripe Elements instead of storing raw card numbers).")}
              {strategy === "Transfer" &&
                (isAr
                  ? "نقل المسؤولية أو الأثر المالي لطرف ثالث متخصص عبر عقد SLA أو تأمين."
                  : "Shift financial exposure or compliance burden cleanly to a specialized vendor / insurer.")}
              {strategy === "Mitigate" &&
                (isAr
                  ? "تقليل الاحتمال أو الأثر عبر نماذج مبكرة Spikes، واختبارات الحمل، والإطلاق التدريجي."
                  : "Reduce probability or blast radius early via Spikes, failover backups, and canary rollouts.")}
              {strategy === "Accept" &&
                (isAr
                  ? "قبول خطر منخفض الأثر بوعي، مع رصد احتياطي طوارئ وخطة استجابة إذا وقع."
                  : "Consciously retain minor residual risk with contingency fallback logged inside the Risk Register.")}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
