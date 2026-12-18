"use client";

import React, { useCallback, useEffect, useState } from "react";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useI18n } from "@/lib/i18n/i18n-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import {
  Check,
  Crown,
  Sparkles,
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Loader2,
  History,
  Tag,
  Wallet,
  ShieldCheck,
  Receipt,
  CreditCard,
  ExternalLink
} from "lucide-react";

interface PlanDto {
  id: string;
  name: string;
  badge?: string | null;
  descriptionEn: string;
  descriptionAr: string;
  monthlyPrice: number;
  originalMonthlyPrice?: number | null;
  annualPrice: number;
  originalAnnualPrice?: number | null;
  featuresEn: string[];
  featuresAr: string[];
  entitlements?: Record<string, any>;
  isPopular: boolean;
  displayOrder: number;
}

interface PendingRequestDto {
  id: string;
  requestedPlanId: string;
  requestedPlanName: string;
  billingInterval: string;
  status: string;
  orderReference?: string;
  promoCodeApplied?: string | null;
  discountPercent?: number;
  originalPrice?: number;
  finalPrice?: number;
  paymentMethod?: string | null;
  paymentReference?: string | null;
  notes?: string | null;
  createdAt: string;
}

interface SubscriptionHistoryDto {
  id: string;
  planId: string;
  previousPlanId?: string | null;
  action: string;
  billingInterval: string;
  status: string;
  notes?: string | null;
  createdAt: string;
}

interface MySubscriptionDto {
  planId: string;
  planName: string;
  status: string;
  billingInterval: string;
  paymentStatus: string;
  startedAt?: string | null;
  expiresAt?: string | null;
  cancelAtPeriodEnd?: boolean;
  cancelledAt?: string | null;
  notes?: string | null;
  pendingRequest?: PendingRequestDto | null;
  history: SubscriptionHistoryDto[];
}

interface QuotaStatusDto {
  entitlements: {
    planId: string;
    planName: string;
    fastTrackCorePaths: boolean;
    fastTrackAllPaths: boolean;
    maxFastTrackPaths: number;
    dailyAssessmentLimit: number;
    dailyAiMessageLimit: number;
    dailyRevisionLimit: number;
    allowIntermediateProjects: boolean;
    allowAdvancedProjects: boolean;
    certificatesEnabled: boolean;
    priorityReview: boolean;
    cancelAtPeriodEnd: boolean;
    expiresAt?: string | null;
  };
  assessmentsUsedToday: number;
  aiMessagesUsedToday: number;
  revisionsCompletedToday: number;
  nextResetUtc: string;
}

interface PaymentMethodDto {
  id: string;
  title: { en: string; ar: string };
  region: string;
  accountLabel: { en: string; ar: string };
  accountValue: string;
  instructions: { en: string; ar: string };
  requiresProof: boolean;
  isConfigured?: boolean;
  automatedAvailable?: boolean;
  gatewayKind?: string;
  sandboxMode?: boolean;
  egpExchangeRate?: number;
}

interface PromoValidationDto {
  valid: boolean;
  code: string;
  influencerName?: string | null;
  discountPercent: number;
  originalPrice: number;
  discountAmount: number;
  finalPrice: number;
  remainingRedemptions: number;
  message: string;
}

export default function PlansPage() {
  const { language: lang } = useI18n();
  const isAr = lang === "ar";

  const [plans, setPlans] = useState<PlanDto[]>([]);
  const [mySub, setMySub] = useState<MySubscriptionDto | null>(null);
  const [quotas, setQuotas] = useState<QuotaStatusDto | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodDto[]>([]);
  const [interval, setInterval] = useState<"Monthly" | "Annual">("Monthly");
  const [loading, setLoading] = useState(true);
  const [actingPlanId, setActingPlanId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "info" | "error"; text: string } | null>(null);

  // Revert to Free confirmation modal state
  const [cancelConfirmOpen, setCancelConfirmOpen] = useState(false);

  // Checkout Modal state (paid plans + promo + payment method + proof)
  const [checkoutPlan, setCheckoutPlan] = useState<PlanDto | null>(null);
  const [promoInput, setPromoInput] = useState("");
  const [promoLoading, setPromoLoading] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState<PromoValidationDto | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [selectedMethodId, setSelectedMethodId] = useState("InstaPay");
  const [paymentRefInput, setPaymentRefInput] = useState("");
  const [checkoutNote, setCheckoutNote] = useState("");
  const [gatewayBusy, setGatewayBusy] = useState(false);
  const [walletPhoneInput, setWalletPhoneInput] = useState("");
  const [paymobIframeUrl, setPaymobIframeUrl] = useState<string | null>(null);
  const [kioskResult, setKioskResult] = useState<{ billReference: string; orderReference: string; amountEgp: number } | null>(null);

  // Payment proof attachment modal for already-created pending order
  const [proofModalOpen, setProofModalOpen] = useState(false);
  const [proofMethodId, setProofMethodId] = useState("InstaPay");
  const [proofRefInput, setProofRefInput] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [plansRes, myRes, quotaRes, methodsRes] = await Promise.all([
        apiClient.get<PlanDto[]>("/api/subscriptions/plans"),
        apiClient.get<MySubscriptionDto>("/api/subscriptions/my"),
        apiClient.get<QuotaStatusDto>("/api/subscriptions/quotas").catch(() => ({ data: null as any })),
        apiClient.get<PaymentMethodDto[]>("/api/subscriptions/payment-methods").catch(() => ({ data: [] as PaymentMethodDto[] }))
      ]);
      setPlans(plansRes.data || []);
      setMySub(myRes.data || null);
      setQuotas(quotaRes.data || null);
      setPaymentMethods(methodsRes.data || []);
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: getApiErrorMessage(err, isAr ? "تعذر تحميل خطط الاشتراك." : "Could not load subscription plans.")
      });
    } finally {
      setLoading(false);
    }
  }, [isAr]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const qs = new URLSearchParams(window.location.search);
    const ppReturn = qs.get("paypal_return");
    const ppToken = qs.get("token");
    const ppCancel = qs.get("paypal_cancel");
    const paymobSuccess = qs.get("success");

    if (ppReturn === "1" && ppToken) {
      window.history.replaceState({}, "", "/plans");
      setGatewayBusy(true);
      apiClient
        .post<{ message: string }>("/api/subscriptions/paypal/capture", { payPalOrderId: ppToken })
        .then(async (res) => {
          setFeedback({
            type: "success",
            text: res.data?.message || (isAr ? "تم تأكيد دفع PayPal وتفعيل اشتراكك!" : "PayPal payment captured and subscription activated!")
          });
          await loadData();
        })
        .catch((err) => {
          setFeedback({
            type: "error",
            text: getApiErrorMessage(err, isAr ? "تعذر تأكيد دفعة PayPal." : "Could not capture PayPal payment.")
          });
        })
        .finally(() => setGatewayBusy(false));
    } else if (ppCancel === "1") {
      window.history.replaceState({}, "", "/plans");
      setFeedback({
        type: "info",
        text: isAr ? "تم إلغاء عملية الدفع عبر PayPal. خطتك الحالية كما هي." : "PayPal checkout was cancelled."
      });
    } else if (paymobSuccess !== null) {
      window.history.replaceState({}, "", "/plans");
      if (paymobSuccess === "true") {
        setFeedback({
          type: "success",
          text: isAr
            ? "تم استلام تأكيد الدفع من Paymob. جارٍ تحديث حالة الاشتراك."
            : "Paymob payment confirmation received. Refreshing subscription status."
        });
      } else {
        setFeedback({
          type: "error",
          text: isAr ? "لم تكتمل عملية الدفع عبر Paymob." : "Paymob payment was not completed."
        });
      }
      loadData();
    }
  }, [isAr, loadData]);

  const openCheckoutOrActivate = (plan: PlanDto) => {
    if (plan.monthlyPrice === 0) {
      if (mySub && mySub.planId !== "plan-free" && mySub.status === "Active") {
        setCancelConfirmOpen(true);
      } else {
        handleSelectPlanDirect(plan.id);
      }
      return;
    }

    setCheckoutPlan(plan);
    setPromoInput("");
    setAppliedPromo(null);
    setPromoError(null);
    setPaymentRefInput("");
    setCheckoutNote("");
    setKioskResult(null);
    setPaymobIframeUrl(null);
    if (paymentMethods.length > 0 && !paymentMethods.some((m) => m.id === selectedMethodId)) {
      setSelectedMethodId(paymentMethods[0].id);
    }
  };

  const handleAutomatedPayPal = async () => {
    if (!checkoutPlan || gatewayBusy) return;
    setGatewayBusy(true);
    setFeedback(null);
    try {
      const origin = window.location.origin;
      const res = await apiClient.post<{ approvalUrl: string }>("/api/subscriptions/paypal/create-order", {
        planId: checkoutPlan.id,
        billingInterval: interval,
        promoCode: appliedPromo?.code || null,
        returnUrl: `${origin}/plans?paypal_return=1`,
        cancelUrl: `${origin}/plans?paypal_cancel=1`
      });
      if (res.data?.approvalUrl) {
        window.location.href = res.data.approvalUrl;
        return;
      }
      setFeedback({ type: "error", text: "PayPal checkout URL missing." });
    } catch (err) {
      setFeedback({
        type: "error",
        text: getApiErrorMessage(err, isAr ? "تعذر بدء الدفع عبر PayPal." : "Could not start PayPal checkout.")
      });
    } finally {
      setGatewayBusy(false);
    }
  };

  const handleAutomatedPaymob = async (channel: "Card" | "Wallet" | "Kiosk") => {
    if (!checkoutPlan || gatewayBusy) return;
    setGatewayBusy(true);
    setFeedback(null);
    setKioskResult(null);
    try {
      const origin = window.location.origin;
      const res = await apiClient.post<{
        orderReference: string;
        amountEgp: number;
        iframeUrl?: string | null;
        walletRedirectUrl?: string | null;
        kioskBillReference?: string | null;
        message: string;
      }>("/api/subscriptions/paymob/initiate", {
        planId: checkoutPlan.id,
        billingInterval: interval,
        channel,
        promoCode: appliedPromo?.code || null,
        walletPhoneNumber: channel === "Wallet" ? walletPhoneInput.trim() : null,
        redirectionUrl: `${origin}/plans?paymob_return=1`
      });

      if (channel === "Card" && res.data?.iframeUrl) {
        setPaymobIframeUrl(res.data.iframeUrl);
        await loadData();
      } else if (channel === "Wallet" && res.data?.walletRedirectUrl) {
        window.open(res.data.walletRedirectUrl, "_blank", "noopener,noreferrer");
        setFeedback({ type: "info", text: res.data.message });
        await loadData();
      } else if (channel === "Kiosk" && res.data?.kioskBillReference) {
        setKioskResult({
          billReference: res.data.kioskBillReference,
          orderReference: res.data.orderReference,
          amountEgp: res.data.amountEgp
        });
        setFeedback({ type: "info", text: res.data.message });
        await loadData();
      } else {
        setFeedback({ type: "info", text: res.data?.message || "Paymob transaction initiated." });
        await loadData();
      }
    } catch (err) {
      setFeedback({
        type: "error",
        text: getApiErrorMessage(err, isAr ? "تعذر بدء الدفع عبر Paymob." : "Could not initiate Paymob checkout.")
      });
    } finally {
      setGatewayBusy(false);
    }
  };

  const handleValidatePromo = async () => {
    if (!checkoutPlan || !promoInput.trim() || promoLoading) return;
    setPromoLoading(true);
    setPromoError(null);
    setAppliedPromo(null);
    try {
      const res = await apiClient.post<PromoValidationDto>("/api/subscriptions/validate-promo", {
        code: promoInput.trim(),
        planId: checkoutPlan.id,
        billingInterval: interval
      });
      setAppliedPromo(res.data);
    } catch (err: any) {
      setPromoError(
        getApiErrorMessage(err, isAr ? "كود الخصم غير صالح أو غير متاح لهذه الخطة." : "Promo code invalid or expired.")
      );
    } finally {
      setPromoLoading(false);
    }
  };

  const handleSelectPlanDirect = async (
    planId: string,
    options?: { promoCode?: string; paymentMethod?: string; paymentReference?: string; note?: string }
  ) => {
    if (actingPlanId) return;
    setActingPlanId(planId);
    setFeedback(null);
    try {
      const res = await apiClient.post<{
        planId: string;
        planName?: string;
        orderReference?: string;
        finalPrice?: number;
        status: string;
        paymentRequired?: boolean;
        duplicatePrevented?: boolean;
        alreadyActive?: boolean;
        message?: string;
      }>("/api/subscriptions/select", {
        planId,
        billingInterval: interval,
        note: options?.note || `Requested via Plans UI (${interval})`,
        promoCode: options?.promoCode || null,
        paymentMethod: options?.paymentMethod || null,
        paymentReference: options?.paymentReference || null
      });

      setCheckoutPlan(null);

      if (res.data.alreadyActive) {
        setFeedback({
          type: "info",
          text: isAr ? "هذه الخطة مفعلة على حسابك بالفعل." : (res.data.message || "This plan is already active.")
        });
      } else if (res.data.paymentRequired) {
        const orderTag = res.data.orderReference ? ` [${res.data.orderReference}]` : "";
        setFeedback({
          type: "info",
          text: res.data.duplicatePrevented
            ? (isAr
                ? `لديك طلب معلق مطابق${orderTag} قيد المراجعة.`
                : res.data.message || `An identical pending order${orderTag} already exists.`)
            : (isAr
                ? `تم إنشاء طلب الترقية${orderTag} لخطة (${res.data.planName || planId}) بقيمة $${res.data.finalPrice ?? ""}. يحتفظ حسابك بمزايا خطتك الحالية حتى مراجعة الدفع واعتماده.`
                : res.data.message || `Order${orderTag} created for ${res.data.planName || planId}.`)
        });
      } else {
        setFeedback({
          type: "success",
          text: isAr ? "تم تفعيل الخطة المجانية بنجاح." : (res.data.message || "Plan activated successfully.")
        });
      }
      await loadData();
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: getApiErrorMessage(err, isAr ? "تعذر تحديث الخطة." : "Failed to select subscription plan.")
      });
    } finally {
      setActingPlanId(null);
    }
  };

  const handleCancelPendingRequest = async () => {
    if (actingPlanId) return;
    setActingPlanId("cancel-req");
    setFeedback(null);
    try {
      await apiClient.post("/api/subscriptions/cancel-request");
      setFeedback({
        type: "success",
        text: isAr ? "تم إلغاء طلب الترقية المعلق مع الإبقاء على اشتراكك الحالي." : "Pending upgrade request cancelled; your current active plan remains untouched."
      });
      await loadData();
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: getApiErrorMessage(err, isAr ? "تعذر إلغاء الطلب المعلق." : "Could not cancel pending request.")
      });
    } finally {
      setActingPlanId(null);
    }
  };

  const handleSubmitPaymentProof = async () => {
    if (!mySub?.pendingRequest?.id || actingPlanId) return;
    setActingPlanId("proof");
    setFeedback(null);
    try {
      await apiClient.post(`/api/subscriptions/requests/${mySub.pendingRequest.id}/submit-payment`, {
        paymentMethod: proofMethodId,
        paymentReference: proofRefInput.trim() || null
      });
      setProofModalOpen(false);
      setFeedback({
        type: "success",
        text: isAr
          ? "تم تسجيل مرجع الدفع بنجاح. ستتم مراجعته وتفعيل اشتراكك قريباً."
          : "Payment reference submitted! Admin verification will activate your plan shortly."
      });
      await loadData();
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: getApiErrorMessage(err, isAr ? "تعذر حفظ مرجع الدفع." : "Could not submit payment proof.")
      });
    } finally {
      setActingPlanId(null);
    }
  };

  const handleConfirmScheduleCancel = async () => {
    if (actingPlanId) return;
    setActingPlanId("cancel");
    setFeedback(null);
    try {
      const res = await apiClient.post<{
        cancelAtPeriodEnd?: boolean;
        effectiveUntil?: string | null;
        message?: string;
      }>("/api/subscriptions/cancel");
      setCancelConfirmOpen(false);
      setFeedback({
        type: "info",
        text: res.data?.cancelAtPeriodEnd
          ? (isAr
              ? `تمت جدولة الإلغاء بنجاح: تظل مزايا خطتك سارية حتى نهاية الفترة (${res.data.effectiveUntil ? new Date(res.data.effectiveUntil).toLocaleDateString() : ""}) ثم تعود تلقائياً للمجانية.`
              : res.data.message || "Cancellation scheduled for period end. Your paid benefits remain active until expiration.")
          : (isAr ? "تمت العودة للخطة المجانية بنجاح." : "Reverted to Free plan successfully.")
      });
      await loadData();
    } catch (err: any) {
      setFeedback({
        type: "error",
        text: getApiErrorMessage(err, isAr ? "تعذر جدولة إلغاء الاشتراك." : "Could not schedule cancellation.")
      });
    } finally {
      setActingPlanId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  const pendingReq = mySub?.pendingRequest;
  const activeEnt = quotas?.entitlements;
  const selectedMethod = paymentMethods.find((m) => m.id === selectedMethodId) || paymentMethods[0];
  const proofMethod = paymentMethods.find((m) => m.id === proofMethodId) || paymentMethods[0];

  const checkoutOrigPrice = checkoutPlan
    ? interval === "Annual"
      ? checkoutPlan.annualPrice
      : checkoutPlan.monthlyPrice
    : 0;
  const checkoutFinalPrice = appliedPromo ? appliedPromo.finalPrice : checkoutOrigPrice;

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-16" dir={isAr ? "rtl" : "ltr"}>
      <section className="rounded-3xl border border-white/10 bg-zinc-950/90 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300 mb-3">
              <Crown className="h-3.5 w-3.5" />
              {isAr ? "خطط الاشتراك والتعلم" : "Subscription Plans"}
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              {isAr ? "اختر الخطة المناسبة لرحلتك" : "Choose Your Learning Plan"}
            </h1>
            <p className="text-zinc-400 mt-2 max-w-2xl text-sm md:text-base">
              {isAr
                ? "الجميع يتعلم بالمنهج خطوة بخطوة في الباقة المجانية، والباقات المدفوعة تمنحك فتحاً مباشراً (Fast-Track) وحدوداً يومية أعلى ومشاريع متقدمة."
                : "Everyone can learn progressively on Free, while paid tiers unlock Fast-Track navigation, higher daily quotas, Intermediate/Advanced projects, and verified certificates."}
            </p>
          </div>

          {/* Interval Switcher */}
          <div className="inline-flex rounded-xl border border-white/10 bg-zinc-900 p-1 self-start md:self-auto shrink-0">
            <button
              type="button"
              onClick={() => setInterval("Monthly")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                interval === "Monthly"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {isAr ? "شهري" : "Monthly"}
            </button>
            <button
              type="button"
              onClick={() => setInterval("Annual")}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                interval === "Annual"
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-neutral-400 hover:text-white"
              }`}
            >
              {isAr ? "سنوي (وفر أكثر)" : "Annual (Save More)"}
            </button>
          </div>
        </div>
      </section>

      {/* Current Subscription + Real Quota Telemetry + Pending Request */}
      {mySub && (
        <Card className="rounded-3xl border-white/10 bg-zinc-950/80">
          <CardContent className="p-6 space-y-5">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-zinc-400">
                    {isAr ? "خطتك النشطة الحالية:" : "Active Subscription:"}
                  </span>
                  <Badge variant="default" className="bg-indigo-600">{mySub.planName}</Badge>
                  <Badge variant="success">{mySub.status}</Badge>
                  <Badge variant="outline">{mySub.billingInterval}</Badge>
                  {mySub.cancelAtPeriodEnd && (
                    <Badge variant="warning" className="gap-1">
                      <Clock className="h-3 w-3" />
                      {isAr
                        ? `ينتهي بنهاية الفترة (${mySub.expiresAt ? new Date(mySub.expiresAt).toLocaleDateString() : ""})`
                        : `Cancels on ${mySub.expiresAt ? new Date(mySub.expiresAt).toLocaleDateString() : "period end"}`}
                    </Badge>
                  )}
                </div>
                {mySub.notes && <p className="text-xs text-zinc-400">{mySub.notes}</p>}
              </div>

              {mySub.planId !== "plan-free" && !mySub.cancelAtPeriodEnd && (
                <Button
                  variant="outline"
                  size="sm"
                  disabled={Boolean(actingPlanId)}
                  onClick={() => setCancelConfirmOpen(true)}
                  className="border-destructive/40 text-destructive hover:bg-destructive/10"
                >
                  <XCircle className="h-3.5 w-3.5 me-2" />
                  {isAr ? "إلغاء الاشتراك والعودة للمجانية" : "Revert to Free Plan"}
                </Button>
              )}
            </div>

            {quotas && activeEnt && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2 border-t border-white/10">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <div className="text-[11px] text-zinc-400">
                    {isAr ? "الاختبارات اليوم" : "Daily Assessments"}
                  </div>
                  <div className="text-base font-bold text-white mt-0.5 tabular-nums">
                    {activeEnt.dailyAssessmentLimit < 0
                      ? `${quotas.assessmentsUsedToday} / Unlimited`
                      : `${quotas.assessmentsUsedToday} / ${activeEnt.dailyAssessmentLimit}`}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <div className="text-[11px] text-zinc-400">
                    {isAr ? "رسائل المعلم الذكي اليوم" : "AI Mentor Today"}
                  </div>
                  <div className="text-base font-bold text-white mt-0.5 tabular-nums">
                    {activeEnt.dailyAiMessageLimit < 0
                      ? `${quotas.aiMessagesUsedToday} / Unlimited`
                      : `${quotas.aiMessagesUsedToday} / ${activeEnt.dailyAiMessageLimit}`}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <div className="text-[11px] text-zinc-400">
                    {isAr ? "المراجعة اليومية" : "Daily Revision"}
                  </div>
                  <div className="text-base font-bold text-white mt-0.5 tabular-nums">
                    {quotas.revisionsCompletedToday} / {activeEnt.dailyRevisionLimit}
                  </div>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3">
                  <div className="text-[11px] text-zinc-400">
                    {isAr ? "مستوى فتح المسارات والمشاريع" : "Path & Project Scope"}
                  </div>
                  <div className="text-xs font-semibold text-indigo-300 mt-1">
                    {activeEnt.fastTrackAllPaths
                      ? isAr ? "فتح مباشر لكل المسارات + متقدم" : "Fast-Track All 14 + Advanced"
                      : activeEnt.fastTrackCorePaths
                      ? isAr ? "فتح مباشر 1-6 + مشاريع متوسطة" : "Fast-Track Core 1-6 + Interm."
                      : isAr ? "تدرج متسلسل + مشاريع المبتدئين" : "Sequential + Beginner Projects"}
                  </div>
                </div>
              </div>
            )}

            {pendingReq && (
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 rounded-xl border border-amber-500/30 bg-amber-950/15 p-4">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Clock className="h-4 w-4 text-amber-400" />
                    <span className="text-sm font-semibold text-amber-200">
                      {isAr ? "طلب ترقية بانتظار التحقق:" : "Pending Upgrade Order:"}
                    </span>
                    {pendingReq.orderReference && (
                      <Badge variant="outline" className="font-mono text-xs border-amber-400/40 text-amber-200">
                        {pendingReq.orderReference}
                      </Badge>
                    )}
                    <Badge variant="warning">{pendingReq.requestedPlanName}</Badge>
                    <Badge variant="outline">{pendingReq.billingInterval}</Badge>
                    {typeof pendingReq.finalPrice === "number" && (
                      <Badge variant="secondary" className="font-mono">
                        ${pendingReq.finalPrice}
                        {pendingReq.promoCodeApplied ? ` (${pendingReq.promoCodeApplied} -${pendingReq.discountPercent}%)` : ""}
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-amber-200/80">
                    {pendingReq.paymentMethod
                      ? isAr
                        ? `طريقة الدفع: ${pendingReq.paymentMethod}${pendingReq.paymentReference ? ` | المرجع: ${pendingReq.paymentReference}` : ""}. اشتراكك الحالي نشط لحين تأكيد الإدارة.`
                        : `Method: ${pendingReq.paymentMethod}${pendingReq.paymentReference ? ` | Ref: ${pendingReq.paymentReference}` : ""}. Active subscription stays intact until Admin confirms.`
                      : isAr
                        ? "أرسل مرجع الدفع لتسريع المراجعة، أو اختر خطة أخرى لاستبدال الطلب."
                        : "Submit your payment receipt/reference to speed up verification, or select another plan to replace this order."}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={Boolean(actingPlanId)}
                    onClick={() => {
                      setProofMethodId(pendingReq.paymentMethod || paymentMethods[0]?.id || "InstaPay");
                      setProofRefInput(pendingReq.paymentReference || "");
                      setProofModalOpen(true);
                    }}
                    className="border-indigo-400/40 text-indigo-200 hover:bg-indigo-950/40"
                  >
                    <Receipt className="h-3.5 w-3.5 me-1.5" />
                    {isAr ? "تأكيد مرجع الدفع" : "Submit Proof"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={Boolean(actingPlanId)}
                    onClick={handleCancelPendingRequest}
                    className="border-amber-500/40 text-amber-200 hover:bg-amber-900/30"
                  >
                    {actingPlanId === "cancel-req" ? <Loader2 className="h-3.5 w-3.5 me-1.5 animate-spin" /> : <XCircle className="h-3.5 w-3.5 me-1.5" />}
                    {isAr ? "إلغاء الطلب" : "Cancel Order"}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {feedback && (
        <div
          className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
            feedback.type === "success"
              ? "border-emerald-500/40 bg-emerald-950/20 text-emerald-200"
              : feedback.type === "info"
              ? "border-amber-500/40 bg-amber-950/20 text-amber-200"
              : "border-destructive/40 bg-destructive/10 text-destructive"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Plans Grid (Clean Homepage-Inspired Surface Hierarchy) */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
        {plans.map((plan) => {
          const isCurrent =
            mySub?.planId === plan.id &&
            mySub?.status === "Active" &&
            (plan.monthlyPrice === 0 || mySub?.billingInterval.toLowerCase() === interval.toLowerCase());
          const isPendingThis =
            pendingReq?.requestedPlanId === plan.id &&
            pendingReq?.billingInterval.toLowerCase() === interval.toLowerCase();
          const price = interval === "Annual" ? plan.annualPrice : plan.monthlyPrice;
          const origPrice = interval === "Annual" ? plan.originalAnnualPrice : plan.originalMonthlyPrice;
          const features = isAr ? plan.featuresAr : plan.featuresEn;

          return (
            <Card
              key={plan.id}
              className={`rounded-2xl flex flex-col justify-between border transition-all duration-200 hover:-translate-y-0.5 ${
                plan.isPopular
                  ? "border-indigo-500/50 bg-zinc-950 shadow-lg shadow-indigo-950/20"
                  : isCurrent
                  ? "border-emerald-500/45 bg-zinc-950/90"
                  : isPendingThis
                  ? "border-amber-500/45 bg-zinc-950/90"
                  : "border-white/10 bg-zinc-950/80 hover:border-white/20"
              }`}
            >
              <div>
                <CardHeader>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <CardTitle className="text-xl text-white">{plan.name}</CardTitle>
                    {plan.badge && (
                      <Badge variant={plan.isPopular ? "default" : "outline"} className="text-[11px]">
                        <Sparkles className="h-3 w-3 me-1" />
                        {plan.badge}
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="text-zinc-400">
                    {isAr ? plan.descriptionAr : plan.descriptionEn}
                  </CardDescription>
                </CardHeader>

                <CardContent className="space-y-5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-white tabular-nums">
                      {price === 0 ? (isAr ? "مجاني" : "Free") : `$${price}`}
                    </span>
                    {price > 0 && (
                      <span className="text-xs text-zinc-400">
                        /{interval === "Annual" ? (isAr ? "سنة" : "year") : (isAr ? "شهر" : "mo")}
                      </span>
                    )}
                    {origPrice && origPrice > price && (
                      <span className="text-xs line-through text-zinc-500">${origPrice}</span>
                    )}
                  </div>

                  <ul className="space-y-2.5 text-sm">
                    {features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="text-zinc-300">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </div>

              <CardFooter className="pt-4">
                <Button
                  className={`w-full ${
                    isCurrent
                      ? "bg-emerald-600/20 text-emerald-300 border border-emerald-500/40"
                      : plan.isPopular && !isPendingThis
                      ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                      : ""
                  }`}
                  variant={isCurrent || isPendingThis ? "outline" : plan.isPopular ? "default" : "outline"}
                  disabled={isCurrent || isPendingThis || Boolean(actingPlanId)}
                  onClick={() => openCheckoutOrActivate(plan)}
                >
                  {actingPlanId === plan.id ? (
                    <Loader2 className="h-4 w-4 me-2 animate-spin" />
                  ) : isCurrent ? (
                    <CheckCircle2 className="h-4 w-4 me-2" />
                  ) : isPendingThis ? (
                    <Clock className="h-4 w-4 me-2" />
                  ) : null}
                  {isCurrent
                    ? (isAr ? "خطتك النشطة الحالية" : "Current Active Plan")
                    : isPendingThis
                    ? (isAr ? "طلب قيد المراجعة" : "Pending Admin Review")
                    : plan.monthlyPrice === 0
                    ? (mySub && mySub.planId !== "plan-free"
                        ? (isAr ? "الرجوع للمجانية بعد الانتهاء" : "Revert to Free at Period End")
                        : (isAr ? "التفعيل مجاناً" : "Activate Free Plan"))
                    : pendingReq
                    ? (isAr ? "ترقية / استبدال الطلب" : "Upgrade / Replace Order")
                    : (isAr ? "اشترك الآن" : "Subscribe Now")}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* Supported Payment Gateways Reference Strip */}
      {paymentMethods.length > 0 && (
        <Card className="border-white/10 bg-zinc-950/70">
          <CardContent className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Wallet className="h-4 w-4 text-indigo-400" />
                {isAr ? "طرق الدفع المدعومة محلياً ودولياً" : "Supported Local & Global Payment Channels"}
              </div>
              <p className="text-xs text-zinc-400">
                {isAr
                  ? "كل طلب يصدر له رقم مرجعي فريد (Order ID) للتحقق السريع وتفعيل اشتراكك."
                  : "Every checkout receives a unique Order Reference for verification and activation."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {paymentMethods.map((pm) => (
                <Badge key={pm.id} variant="outline" className="text-xs border-white/15 bg-white/[0.03]">
                  {isAr ? pm.title.ar : pm.title.en}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Subscription History Table */}
      {mySub && mySub.history.length > 0 && (
        <Card className="border-white/10 bg-zinc-950/70">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <History className="h-5 w-5 text-indigo-400" />
              {isAr ? "سجل تغييرات الاشتراك" : "Subscription Activity History"}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {mySub.history.map((h) => (
              <div
                key={h.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/5 bg-background/40 px-4 py-2.5 text-sm"
              >
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{h.action}</Badge>
                  <span className="font-medium">{h.planId}</span>
                  <span className="text-xs text-muted-foreground">({h.billingInterval})</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <Badge variant={h.status === "Active" ? "success" : "warning"} className="text-[10px]">
                    {h.status}
                  </Badge>
                  <span>{new Date(h.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Revert to Free Confirmation Modal ("Are you sure?") */}
      <Modal
        isOpen={cancelConfirmOpen}
        onClose={() => setCancelConfirmOpen(false)}
        title={isAr ? "هل أنت متأكد من إلغاء الاشتراك؟" : "Are you sure you want to cancel your subscription?"}
        description={
          isAr
            ? "سيتم جدولة الإلغاء ولن تفقد صلاحياتك المدفوعة فوراً."
            : "Your cancellation will take effect cleanly at the end of your billing period."
        }
      >
        <div className="space-y-4 text-sm text-zinc-300">
          <div className="rounded-xl border border-amber-500/30 bg-amber-950/15 p-4 space-y-2 text-xs leading-relaxed">
            <p className="font-semibold text-amber-200 flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              {isAr ? "ماذا يحدث بعد التأكيد؟" : "What happens when you confirm?"}
            </p>
            <ul className="list-disc list-inside space-y-1 text-zinc-300">
              <li>
                {isAr
                  ? `تحتفظ بكامل مميزات خطة ${mySub?.planName || ""} حتى انتهاء فترتك الحالية${mySub?.expiresAt ? ` (${new Date(mySub.expiresAt).toLocaleDateString()})` : ""}.`
                  : `You keep full ${mySub?.planName || ""} privileges until ${mySub?.expiresAt ? new Date(mySub.expiresAt).toLocaleDateString() : "the end of your billing cycle"}.`}
              </li>
              <li>
                {isAr
                  ? "يتحول حسابك تلقائياً إلى الخطة المجانية (Free) فور انتهاء الفترة."
                  : "After expiration, your account reverts cleanly to the Free tier."}
              </li>
              <li>
                {isAr
                  ? "إذا اشتركت لاحقاً في باقة أعلى وتم اعتماد الدفع، يتفعل الاشتراك الجديد فوراً."
                  : "If you purchase a higher tier before expiry, the new plan replaces this cancellation immediately once verified."}
              </li>
            </ul>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setCancelConfirmOpen(false)}>
              {isAr ? "الاحتفاظ بالاشتراك" : "Keep Current Plan"}
            </Button>
            <Button
              disabled={actingPlanId === "cancel"}
              onClick={handleConfirmScheduleCancel}
              className="bg-rose-600 hover:bg-rose-700 text-white"
            >
              {actingPlanId === "cancel" && <Loader2 className="h-4 w-4 me-2 animate-spin" />}
              {isAr ? "تأكيد الجدولة للمجانية" : "Confirm Cancel at Period End"}
            </Button>
          </div>
        </div>
      </Modal>

      {/* Checkout Modal (Promo Code + Payment Method + Unique Order Ref) */}
      <Modal
        isOpen={Boolean(checkoutPlan)}
        onClose={() => setCheckoutPlan(null)}
        className="max-w-xl"
        title={
          checkoutPlan
            ? isAr
              ? `إتمام الترقية إلى خطة ${checkoutPlan.name}`
              : `Checkout: ${checkoutPlan.name} (${interval})`
            : ""
        }
        description={
          isAr
            ? "طبّق كود الخصم إن وجد، اختر وسيلة الدفع المناسبة، وأرسل رقم العملية."
            : "Apply an optional creator promo code, choose your payment channel, and submit verification."
        }
      >
        {checkoutPlan && (
          <div className="space-y-5 text-sm">
            {/* Price Summary */}
            <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4 flex items-center justify-between">
              <div>
                <div className="text-xs text-zinc-400">
                  {checkoutPlan.name} ({interval})
                </div>
                <div className="text-xl font-bold text-white mt-0.5 tabular-nums">
                  ${checkoutFinalPrice}
                  {appliedPromo && (
                    <span className="text-xs line-through text-zinc-500 ms-2">${checkoutOrigPrice}</span>
                  )}
                </div>
              </div>
              {appliedPromo && (
                <Badge variant="success" className="text-xs">
                  {appliedPromo.code} (-{appliedPromo.discountPercent}%)
                </Badge>
              )}
            </div>

            {/* Promo Code Input */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                <Tag className="h-3.5 w-3.5 text-indigo-400" />
                {isAr ? "كود خصم المؤثرين (Promo Code)" : "Influencer Promo Code (Optional)"}
              </label>
              <div className="flex gap-2">
                <Input
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                  placeholder={isAr ? "مثال: WELCOME20" : "e.g. WELCOME20"}
                  className="font-mono uppercase"
                />
                <Button
                  type="button"
                  variant="outline"
                  disabled={!promoInput.trim() || promoLoading}
                  onClick={handleValidatePromo}
                >
                  {promoLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : (isAr ? "تطبيق" : "Apply")}
                </Button>
              </div>
              {promoError && <p className="text-xs text-rose-400">{promoError}</p>}
              {appliedPromo && (
                <p className="text-xs text-emerald-400">
                  {appliedPromo.message}
                  {appliedPromo.influencerName ? ` (${appliedPromo.influencerName})` : ""}
                </p>
              )}
            </div>

            {/* Payment Method Picker */}
            <div className="space-y-2">
              <label className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                <Wallet className="h-3.5 w-3.5 text-indigo-400" />
                {isAr ? "اختر بوابة / وسيلة الدفع" : "Select Payment Channel"}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {paymentMethods.map((pm) => {
                  const active = pm.id === selectedMethodId;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => {
                        setSelectedMethodId(pm.id);
                        setKioskResult(null);
                      }}
                      className={`rounded-xl border px-3 py-2 text-start text-xs transition-all ${
                        active
                          ? "border-indigo-500 bg-indigo-500/15 text-white font-semibold"
                          : "border-white/10 bg-white/[0.02] text-zinc-400 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="truncate">{isAr ? pm.title.ar : pm.title.en}</span>
                        {pm.automatedAvailable && (
                          <span className="shrink-0 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                            Auto
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] text-zinc-500 truncate mt-0.5">{pm.region}</div>
                    </button>
                  );
                })}
              </div>

              {selectedMethod && (
                <div className="rounded-xl border border-indigo-500/25 bg-indigo-950/15 p-3.5 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-zinc-400">{isAr ? selectedMethod.accountLabel.ar : selectedMethod.accountLabel.en}:</span>
                    <span className="font-mono font-bold text-indigo-300 select-all">
                      {selectedMethod.accountValue || (isAr ? "غير مُعدّ بعد" : "Not set by Admin yet")}
                    </span>
                  </div>
                  <p className="text-zinc-300 leading-relaxed">
                    {isAr ? selectedMethod.instructions.ar : selectedMethod.instructions.en}
                  </p>
                  {selectedMethod.automatedAvailable && selectedMethod.egpExchangeRate && selectedMethod.gatewayKind?.startsWith("paymob") && (
                    <div className="text-[11px] text-cyan-300 font-mono">
                      Estimated EGP Total: {(checkoutFinalPrice * selectedMethod.egpExchangeRate).toFixed(2)} EGP (Rate: {selectedMethod.egpExchangeRate})
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Automated Instant Gateway Actions (when enabled) */}
            {selectedMethod?.automatedAvailable && selectedMethod.gatewayKind === "paypal" && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-200 flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-emerald-400" />
                    {isAr ? "الدفع الفوري عبر PayPal" : "Instant PayPal Automated Checkout"}
                  </span>
                  {selectedMethod.sandboxMode && <Badge variant="outline" className="text-[10px]">Sandbox</Badge>}
                </div>
                <Button
                  type="button"
                  disabled={gatewayBusy}
                  onClick={handleAutomatedPayPal}
                  className="w-full bg-indigo-600 hover:bg-indigo-500 text-white"
                >
                  {gatewayBusy ? <Loader2 className="h-4 w-4 me-2 animate-spin" /> : <ExternalLink className="h-4 w-4 me-2" />}
                  {isAr ? `ادفع الآن $${checkoutFinalPrice} عبر PayPal` : `Pay $${checkoutFinalPrice} with PayPal`}
                </Button>
              </div>
            )}

            {selectedMethod?.automatedAvailable && selectedMethod.gatewayKind === "paymob_card" && (
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/15 p-4 space-y-3">
                <div className="text-xs font-semibold text-cyan-200 flex items-center gap-1.5">
                  <CreditCard className="w-4 h-4 text-cyan-400" />
                  {isAr ? "الدفع الفوري بالبطاقة البنكية (Paymob Accept)" : "Instant Card Checkout via Paymob Accept"}
                </div>
                <Button
                  type="button"
                  disabled={gatewayBusy}
                  onClick={() => handleAutomatedPaymob("Card")}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white"
                >
                  {gatewayBusy ? <Loader2 className="h-4 w-4 me-2 animate-spin" /> : <CreditCard className="h-4 w-4 me-2" />}
                  {isAr ? "متابعة للدفع بالفيزا / ماستركارد" : "Proceed to Card Checkout"}
                </Button>
              </div>
            )}

            {selectedMethod?.automatedAvailable && selectedMethod.gatewayKind === "paymob_wallet" && (
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/15 p-4 space-y-3">
                <div className="text-xs font-semibold text-cyan-200">
                  {isAr ? "دفع تلقائي بمحفظة الهاتف (Paymob Wallet)" : "Automated Mobile Wallet Pay (Paymob)"}
                </div>
                <div className="flex gap-2">
                  <Input
                    dir="ltr"
                    value={walletPhoneInput}
                    onChange={(e) => setWalletPhoneInput(e.target.value)}
                    placeholder="010xxxxxxxx"
                    className="font-mono text-xs"
                  />
                  <Button
                    type="button"
                    disabled={gatewayBusy || !walletPhoneInput.trim()}
                    onClick={() => handleAutomatedPaymob("Wallet")}
                    className="bg-cyan-600 hover:bg-cyan-500 text-white shrink-0"
                  >
                    {gatewayBusy && <Loader2 className="h-4 w-4 me-1.5 animate-spin" />}
                    {isAr ? "ادفع" : "Pay Wallet"}
                  </Button>
                </div>
              </div>
            )}

            {selectedMethod?.automatedAvailable && selectedMethod.gatewayKind === "paymob_kiosk" && (
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/15 p-4 space-y-3">
                <div className="text-xs font-semibold text-cyan-200">
                  {isAr ? "استخراج كود دفع فوري تلقائي (Paymob Kiosk)" : "Generate Instant Fawry Kiosk Code"}
                </div>
                <Button
                  type="button"
                  disabled={gatewayBusy}
                  onClick={() => handleAutomatedPaymob("Kiosk")}
                  className="w-full bg-cyan-600 hover:bg-cyan-500 text-white"
                >
                  {gatewayBusy && <Loader2 className="h-4 w-4 me-2 animate-spin" />}
                  {isAr ? "استخراج كود الدفع في فوري الآن" : "Generate Fawry Bill Reference"}
                </Button>
                {kioskResult && (
                  <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-3 text-xs space-y-1">
                    <div className="text-emerald-300 font-semibold">
                      {isAr ? "كود فوري جاهز للدفع:" : "Pay at any Fawry machine using Reference:"}
                    </div>
                    <div className="text-xl font-black font-mono text-white select-all">{kioskResult.billReference}</div>
                    <div className="text-[11px] text-zinc-400">
                      Order {kioskResult.orderReference} | {kioskResult.amountEgp.toFixed(2)} EGP
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Manual Transfer Reference Input (when manual proof is supported/needed) */}
            {(selectedMethod?.requiresProof ?? true) && (
              <>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300 flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                    {isAr ? "رقم مرجع التحويل / الإيصال (للتحقق اليدوي)" : "Manual Transaction Reference / Receipt ID"}
                  </label>
                  <Input
                    value={paymentRefInput}
                    onChange={(e) => setPaymentRefInput(e.target.value)}
                    placeholder={isAr ? "مثال: رقم مرجع إنستا باي أو فوري أو PayPal TX" : "e.g. InstaPay Ref, Fawry Code, or PayPal Transaction ID"}
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-zinc-300">
                    {isAr ? "ملاحظة إضافية (اختياري)" : "Additional Note (Optional)"}
                  </label>
                  <Input
                    value={checkoutNote}
                    onChange={(e) => setCheckoutNote(e.target.value)}
                    placeholder={isAr ? "رقم المحفظة المحول منها أو أي تفاصيل" : "Sender wallet/account or timing details"}
                  />
                </div>
              </>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" onClick={() => setCheckoutPlan(null)}>
                {isAr ? "إلغاء" : "Cancel"}
              </Button>
              {(selectedMethod?.requiresProof ?? true) && (
                <Button
                  disabled={Boolean(actingPlanId) || gatewayBusy}
                  onClick={() =>
                    handleSelectPlanDirect(checkoutPlan.id, {
                      promoCode: appliedPromo?.code || undefined,
                      paymentMethod: selectedMethodId,
                      paymentReference: paymentRefInput.trim() || undefined,
                      note: checkoutNote.trim() || undefined
                    })
                  }
                  className="bg-indigo-600 hover:bg-indigo-700 text-white"
                >
                  {actingPlanId === checkoutPlan.id && <Loader2 className="h-4 w-4 me-2 animate-spin" />}
                  {isAr ? "إنشاء الطلب وإرسال التأكيد" : "Place Manual Upgrade Order"}
                </Button>
              )}
            </div>
          </div>
        )}
      </Modal>

      {/* Embedded Paymob Secure iFrame Modal */}
      <Modal
        isOpen={Boolean(paymobIframeUrl)}
        onClose={() => {
          setPaymobIframeUrl(null);
          loadData();
        }}
        className="max-w-2xl"
        title={isAr ? "بوابة Paymob الآمنة للدفع بالبطاقة" : "Paymob Secure Card Checkout"}
      >
        {paymobIframeUrl && (
          <div className="space-y-3">
            <iframe
              src={paymobIframeUrl}
              title="Paymob Card Checkout"
              className="w-full h-[540px] rounded-xl border border-white/10 bg-white"
            />
            <div className="flex justify-between items-center text-xs text-zinc-400">
              <span>{isAr ? "بمجرد نجاح العملية سيتم تفعيل باقتك تلقائياً." : "Your subscription activates automatically once confirmed."}</span>
              <a
                href={paymobIframeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 hover:underline inline-flex items-center gap-1"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                {isAr ? "فتح في نافذة جديدة" : "Open in new tab"}
              </a>
            </div>
          </div>
        )}
      </Modal>

      {/* Attach / Update Payment Reference Modal for Existing Pending Order */}
      <Modal
        isOpen={proofModalOpen && Boolean(pendingReq)}
        onClose={() => setProofModalOpen(false)}
        title={isAr ? "تحديث بيانات تأكيد الدفع" : "Submit Payment Verification Reference"}
        description={pendingReq?.orderReference ? `Order: ${pendingReq.orderReference}` : undefined}
      >
        <div className="space-y-4 text-sm">
          <div className="space-y-1.5">
            <label className="text-xs font-medium">{isAr ? "طريقة الدفع" : "Payment Method"}</label>
            <select
              value={proofMethodId}
              onChange={(e) => setProofMethodId(e.target.value)}
              className="w-full rounded-md border border-input bg-slate-950 px-3 py-2 text-sm text-white"
            >
              {paymentMethods.map((pm) => (
                <option key={pm.id} value={pm.id}>
                  {isAr ? pm.title.ar : pm.title.en}
                </option>
              ))}
            </select>
          </div>
          {proofMethod && (
            <p className="text-xs text-zinc-400">
              {isAr ? proofMethod.instructions.ar : proofMethod.instructions.en} ({proofMethod.accountValue})
            </p>
          )}
          <div className="space-y-1.5">
            <label className="text-xs font-medium">{isAr ? "رقم مرجع التحويل / الإيصال" : "Transaction / Receipt ID"}</label>
            <Input
              value={proofRefInput}
              onChange={(e) => setProofRefInput(e.target.value)}
              placeholder="e.g. IPN-4499102 / Fawry #..."
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setProofModalOpen(false)}>
              {isAr ? "إلغاء" : "Cancel"}
            </Button>
            <Button
              disabled={actingPlanId === "proof" || !proofRefInput.trim()}
              onClick={handleSubmitPaymentProof}
              className="bg-indigo-600 text-white"
            >
              {actingPlanId === "proof" && <Loader2 className="h-4 w-4 me-2 animate-spin" />}
              {isAr ? "حفظ المرجع للمراجعة" : "Save Verification Reference"}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
