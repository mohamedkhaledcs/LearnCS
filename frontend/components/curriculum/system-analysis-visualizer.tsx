"use client";

import React, { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, ClipboardCheck, Workflow } from "lucide-react";
import { useI18n } from "@/lib/i18n/i18n-context";
import { cn } from "@/lib/utils/utils";

interface DfdStep {
  node: string;
  titleEn: string;
  titleAr: string;
  flowEn: string;
  flowAr: string;
  ruleEn: string;
  ruleAr: string;
}

const DFD_STEPS: DfdStep[] = [
  {
    node: "External Entity -> P1",
    titleEn: "Customer Submits Order Payload",
    titleAr: "العميل يرسل طلب الشراء (كيان خارجي)",
    flowEn: "OrderRequest(customerId, items[], couponCode)",
    flowAr: "تدفق البيانات: طلب_شراء(رقم_العميل، الأصناف، الخصم)",
    ruleEn: "External entities supply/consume data but never talk directly to Data Stores in valid DFDs.",
    ruleAr: "قاعدة DFD: الكيان الخارجي يتفاعل مع العمليات (Processes) ولا يتصل مباشرة بمخازن البيانات."
  },
  {
    node: "P1: Validate Order <- D1",
    titleEn: "Process 1.0 Reads Inventory Data Store",
    titleAr: "العملية 1.0 تتحقق من المخزون في مخزن البيانات D1",
    flowEn: "StockQuery -> InventoryItem(sku, availableQty, price)",
    flowAr: "استعلام الرصيد -> كمية_متاحة، سعر_الوحدة من مخزن D1",
    ruleEn: "Every data flow from a Data Store to a Process represents a read without mutating stored rows.",
    ruleAr: "قراءة البيانات من مخزن D1 تغذّي منطق التحقق دون تغيير السجلات."
  },
  {
    node: "P1 -> P2: Authorize Payment",
    titleEn: "Validated Order Routed to Billing Process 2.0",
    titleAr: "تمرير الطلب المعتمد إلى العملية 2.0 (تأكيد الدفع)",
    flowEn: "PricedOrder(totalAmount, tax, currency) -> PaymentGateway Entity",
    flowAr: "إجمالي_الفاتورة -> بوابة_الدفع (كيان خارجي)",
    ruleEn: "Processes must obey Conservation of Data: every output flow derives from input flows.",
    ruleAr: "يجب أن تحترم العملية مبدأ حفظ البيانات: لا تخرج مخرجات دون مدخلات كافية."
  },
  {
    node: "P2 -> D2 Orders & Customer",
    titleEn: "Persist Confirmed Order & Emit Invoice",
    titleAr: "حفظ الطلب المؤكد في D2 وإصدار الفاتورة للعميل",
    flowEn: "Write ConfirmedOrder -> D2 Orders | Receipt -> Customer",
    flowAr: "حفظ السجل في مخزن الطلبات D2 + إرسال الإيصال للعميل",
    ruleEn: "Black holes (inputs with no outputs) or miracles (outputs with no inputs) reveal missing specs!",
    ruleAr: "تساعد مراجعة DFD على اكتشاف العمليات الناقصة مثل الثقب الأسود أو المعجزات المبكرة."
  }
];

export function SystemAnalysisVisualizer() {
  const { language } = useI18n();
  const isAr = language === "ar";

  const [tab, setTab] = useState<"dfd" | "telos">("dfd");
  const [stepIdx, setStepIdx] = useState(0);

  // TELOS Feasibility sliders
  const [tech, setTech] = useState(85);
  const [economic, setEconomic] = useState(75);
  const [legal, setLegal] = useState(90);
  const [operational, setOperational] = useState(80);
  const [schedule, setSchedule] = useState(70);

  const telosReport = useMemo(() => {
    const minScore = Math.min(tech, economic, legal, operational, schedule);
    const avg = Math.round((tech + economic + legal + operational + schedule) / 5);
    const verdictEn =
      minScore < 50
        ? "NO-GO / RE-SCOPE: One critical TELOS dimension is blocked below 50%."
        : avg >= 75
        ? "GO APPROVED: Balanced Technical, Economic, Legal, Operational, and Schedule feasibility."
        : "CONDITIONAL GO: Mitigate weakest dimension before committing engineering headcount.";
    const verdictAr =
      minScore < 50
        ? "رفض / إعادة نطاق: أحد أبعاد الجدوى الخمسة (TELOS) أقل من 50% ويمثل عائقاً حرجاً."
        : avg >= 75
        ? "موافقة على البدء (GO): جميع أبعاد الجدوى متوازنة وقابلة للتنفيذ."
        : "موافقة مشروطة: عالج أضعف بُعد في الخطة قبل تخصيص ميزانية التطوير الكاملة.";
    return { avg, minScore, verdictEn, verdictAr };
  }, [tech, economic, legal, operational, schedule]);

  const curStep = DFD_STEPS[stepIdx];

  return (
    <div
      className="rounded-2xl border border-cyan-500/20 bg-neutral-950/90 p-5 md:p-6 space-y-5 shadow-2xl"
      dir={isAr ? "rtl" : "ltr"}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 text-cyan-400">
            <Workflow className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-bold text-white text-base">
              {isAr ? "مختبر تحليل النظم: مخطط تدفق البيانات وجدوى TELOS" : "System Analysis Lab: DFD Tracer & TELOS Feasibility"}
            </h4>
            <p className="text-xs text-neutral-400">
              {isAr
                ? "تتبّع حركة البيانات داخل النظام ثم قيّم أبعاد الجدوى الخمسة لاتخاذ القرار الهندسي."
                : "Step through a clean Data Flow Diagram trace and evaluate TELOS project feasibility."}
            </p>
          </div>
        </div>

        <div className="flex gap-1.5 text-xs">
          <button
            type="button"
            onClick={() => setTab("dfd")}
            className={cn(
              "px-3 py-1.5 rounded-lg border transition",
              tab === "dfd"
                ? "bg-cyan-600/30 border-cyan-400 text-cyan-200 font-semibold"
                : "border-white/10 text-neutral-400 hover:text-white"
            )}
          >
            {isAr ? "1. تتبع DFD" : "1. DFD Level-0 Trace"}
          </button>
          <button
            type="button"
            onClick={() => setTab("telos")}
            className={cn(
              "px-3 py-1.5 rounded-lg border transition",
              tab === "telos"
                ? "bg-emerald-600/30 border-emerald-400 text-emerald-200 font-semibold"
                : "border-white/10 text-neutral-400 hover:text-white"
            )}
          >
            {isAr ? "2. حاسبة جدوى TELOS" : "2. TELOS Feasibility"}
          </button>
        </div>
      </div>

      {tab === "dfd" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 text-xs">
            {DFD_STEPS.map((st, idx) => (
              <button
                key={st.node}
                type="button"
                onClick={() => setStepIdx(idx)}
                className={cn(
                  "text-start rounded-xl border p-3 transition",
                  idx === stepIdx
                    ? "border-cyan-400 bg-cyan-950/30 text-white"
                    : "border-white/10 bg-black/40 text-neutral-400 hover:border-white/25"
                )}
              >
                <div className="text-[10px] font-mono text-cyan-300 mb-1">STEP {idx + 1}</div>
                <div className="font-semibold leading-snug">{st.node}</div>
              </button>
            ))}
          </div>

          <div className="rounded-xl border border-cyan-500/30 bg-black/50 p-4 space-y-2 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-cyan-200">{isAr ? curStep.titleAr : curStep.titleEn}</span>
              <button
                type="button"
                onClick={() => setStepIdx((prev) => (prev + 1) % DFD_STEPS.length)}
                className="inline-flex items-center gap-1 text-xs rounded-md bg-cyan-600 hover:bg-cyan-700 text-white px-2.5 py-1"
              >
                <span>{isAr ? "الخطوة التالية" : "Next Step"}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>
            <div className="rounded-lg bg-neutral-900/90 border border-white/10 px-3 py-2 font-mono text-xs text-emerald-300" dir="ltr">
              {isAr ? curStep.flowAr : curStep.flowEn}
            </div>
            <p className="text-xs text-neutral-300">
              {isAr ? curStep.ruleAr : curStep.ruleEn}
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
            {[
              [isAr ? "T: الجدوى التقنية" : "Technical (T)", tech, setTech],
              [isAr ? "E: الجدوى الاقتصادية ROI" : "Economic (E)", economic, setEconomic],
              [isAr ? "L: الجدوى القانونية" : "Legal (L)", legal, setLegal],
              [isAr ? "O: الجدوى التشغيلية" : "Operational (O)", operational, setOperational],
              [isAr ? "S: الجدوى الزمنية" : "Schedule (S)", schedule, setSchedule]
            ].map(([label, val, setter]) => (
              <div key={String(label)} className="rounded-xl border border-white/10 bg-black/40 p-3 space-y-1.5">
                <div className="flex justify-between font-medium text-neutral-200">
                  <span>{String(label)}</span>
                  <span className="font-mono text-emerald-300">{Number(val)}%</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={100}
                  step={5}
                  value={Number(val)}
                  onChange={(e) => (setter as React.Dispatch<React.SetStateAction<number>>)(Number(e.target.value))}
                  className="w-full accent-emerald-500"
                />
              </div>
            ))}
          </div>

          <div className="rounded-xl border border-emerald-500/30 bg-black/50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-start gap-2">
              {telosReport.minScore >= 50 ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <ClipboardCheck className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              )}
              <span className={telosReport.minScore < 50 ? "text-rose-300 font-semibold" : "text-emerald-200 font-semibold"}>
                {isAr ? telosReport.verdictAr : telosReport.verdictEn}
              </span>
            </div>
            <div className="font-mono text-neutral-300 shrink-0">
              AVG: <span className="text-white font-bold">{telosReport.avg}%</span> | MIN:{" "}
              <span className="text-white font-bold">{telosReport.minScore}%</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
