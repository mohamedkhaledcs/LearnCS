"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { apiClient } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/i18n-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import {
  Crown,
  CheckCircle2,
  XCircle,
  Clock,
  Edit3,
  Loader2,
  Users,
  Tag,
  Plus,
  Trash2,
  Power
} from "lucide-react";

interface AdminPlanDto {
  id: string;
  name: string;
  badge?: string | null;
  descriptionEn?: string;
  descriptionAr?: string;
  price: number;
  monthlyPrice?: number;
  originalMonthlyPrice?: number | null;
  annualPrice: number;
  originalAnnualPrice?: number | null;
  features: string[];
  featuresEn?: string[];
  featuresAr: string[];
  isPopular?: boolean;
  isActive?: boolean;
  displayOrder?: number;
  subscribersCount: number;
  pendingRequestsCount: number;
}

interface PendingRequestDto {
  id: string;
  userId: string;
  username?: string;
  email?: string;
  userEmail?: string;
  planId: string;
  planName?: string;
  previousActivePlanId?: string | null;
  billingInterval: string;
  orderReference?: string;
  promoCodeApplied?: string | null;
  discountPercent?: number;
  originalPrice?: number;
  finalPrice?: number;
  paymentMethod?: string | null;
  paymentReference?: string | null;
  notes?: string | null;
  requestedAt?: string;
  createdAt?: string;
}

interface PromoCodeDto {
  id: string;
  code: string;
  influencerName?: string | null;
  targetPlanId?: string | null;
  discountPercent: number;
  maxRedemptions: number;
  currentRedemptions: number;
  remainingRedemptions: number;
  expiresAt?: string | null;
  isActive: boolean;
  totalOrdersReferred: number;
  pendingOrdersReferred: number;
  approvedOrdersReferred: number;
  createdAt: string;
}

interface SubHistoryDto {
  id: string;
  userId?: string;
  username?: string;
  planId: string;
  action: string;
  status: string;
  billingInterval: string;
  notes?: string | null;
  createdAt: string;
}

export default function AdminSubscriptionsPage() {
  const { user } = useAuth();
  const { language: lang } = useI18n();
  const isAr = lang === "ar";
  const isSuperAdmin = Boolean(user?.roles?.includes("SuperAdmin"));
  const isAdminOrOwner = Boolean(user?.roles?.some((r) => r === "Admin" || r === "SuperAdmin"));

  const [plans, setPlans] = useState<AdminPlanDto[]>([]);
  const [pending, setPending] = useState<PendingRequestDto[]>([]);
  const [history, setHistory] = useState<SubHistoryDto[]>([]);
  const [promos, setPromos] = useState<PromoCodeDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [acting, setActing] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  // New Promo Code modal/form state
  const [promoCodeInput, setPromoCodeInput] = useState("");
  const [promoDiscountInput, setPromoDiscountInput] = useState("20");
  const [promoInfluencerInput, setPromoInfluencerInput] = useState("");
  const [promoTargetPlanInput, setPromoTargetPlanInput] = useState("");
  const [promoMaxInput, setPromoMaxInput] = useState("50");

  // Plan editor (SuperAdmin)
  const [editPlan, setEditPlan] = useState<AdminPlanDto | null>(null);
  const [planName, setPlanName] = useState("");
  const [planDescEn, setPlanDescEn] = useState("");
  const [planDescAr, setPlanDescAr] = useState("");
  const [monthlyPrice, setMonthlyPrice] = useState("0");
  const [annualPrice, setAnnualPrice] = useState("0");
  const [badgeText, setBadgeText] = useState("");
  const [planIsPopular, setPlanIsPopular] = useState(false);
  const [planIsActive, setPlanIsActive] = useState(true);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [pRes, hRes, prRes] = await Promise.all([
        apiClient.get<AdminPlanDto[]>("/api/admin/subscriptions"),
        apiClient.get<{ pendingRequests: PendingRequestDto[]; history: SubHistoryDto[] }>(
          "/api/admin/subscriptions/history"
        ),
        apiClient.get<PromoCodeDto[]>("/api/admin/promos").catch(() => ({ data: [] as PromoCodeDto[] }))
      ]);
      setPlans(pRes.data || []);
      setPending(hRes.data?.pendingRequests || []);
      setHistory(hRes.data?.history || []);
      setPromos(prRes.data || []);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to load subscription management data.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleCreatePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCodeInput.trim()) return;
    setActing("promo-create");
    setError(null);
    setFeedback(null);
    try {
      await apiClient.post("/api/admin/promos", {
        code: promoCodeInput.trim().toUpperCase(),
        discountPercent: Number(promoDiscountInput) || 10,
        influencerName: promoInfluencerInput.trim() || null,
        targetPlanId: promoTargetPlanInput || null,
        maxRedemptions: Number(promoMaxInput) || 0
      });
      setPromoCodeInput("");
      setPromoInfluencerInput("");
      setFeedback("Influencer promo code created cleanly.");
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to create promo code.");
    } finally {
      setActing(null);
    }
  };

  const handleTogglePromo = async (promoId: string) => {
    setActing(promoId);
    setError(null);
    try {
      await apiClient.put(`/api/admin/promos/${promoId}/toggle`);
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to toggle promo code.");
    } finally {
      setActing(null);
    }
  };

  const handleDeletePromo = async (promoId: string) => {
    setActing(promoId);
    setError(null);
    try {
      await apiClient.delete(`/api/admin/promos/${promoId}`);
      setFeedback("Promo code deleted.");
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Only SuperAdmin can delete promo codes.");
    } finally {
      setActing(null);
    }
  };

  useEffect(() => {
    if (isAdminOrOwner) {
      loadAll();
    } else {
      setLoading(false);
    }
  }, [loadAll, isAdminOrOwner]);

  const handleDecision = async (req: PendingRequestDto, approve: boolean) => {
    setActing(req.id || req.userId);
    setFeedback(null);
    setError(null);
    try {
      if (req.id) {
        const endpoint = approve
          ? `/api/admin/subscriptions/requests/${req.id}/approve`
          : `/api/admin/subscriptions/requests/${req.id}/reject`;
        await apiClient.post(endpoint, {
          note: approve ? "Approved by Admin" : "Rejected by Admin"
        });
      } else {
        const planLabel = req.planName || req.planId.replace("plan-", "");
        await apiClient.put(`/api/admin/users/${req.userId}/subscription`, {
          plan: approve ? planLabel : "Free",
          status: approve ? "Active" : "Cancelled",
          billingInterval: req.billingInterval || "Monthly",
          note: approve ? "Approved by Admin" : "Rejected by Admin"
        });
      }
      setFeedback(approve ? "Upgrade request approved and activated." : "Upgrade request rejected; active plan preserved.");
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to process subscription request.");
    } finally {
      setActing(null);
    }
  };

  const handleSavePlan = async () => {
    if (!editPlan) return;
    setActing(editPlan.id);
    setError(null);
    setFeedback(null);
    try {
      await apiClient.put(`/api/admin/subscriptions/plans/${editPlan.id}`, {
        name: planName.trim() || editPlan.name,
        badge: badgeText.trim() || null,
        descriptionEn: planDescEn.trim() || editPlan.descriptionEn || editPlan.name,
        descriptionAr: planDescAr.trim() || editPlan.descriptionAr || editPlan.name,
        monthlyPrice: Number(monthlyPrice),
        originalMonthlyPrice: editPlan.originalMonthlyPrice ?? null,
        annualPrice: Number(annualPrice),
        originalAnnualPrice: editPlan.originalAnnualPrice ?? null,
        featuresEn: editPlan.featuresEn || editPlan.features || [],
        featuresAr: editPlan.featuresAr || [],
        isPopular: planIsPopular,
        isActive: planIsActive,
        displayOrder: editPlan.displayOrder ?? 1
      });
      setEditPlan(null);
      setFeedback("Subscription plan pricing and metadata updated.");
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Could not update plan.");
    } finally {
      setActing(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (!isAdminOrOwner) {
    return (
      <Card className="border-rose-500/30 bg-rose-950/15 p-8 text-center">
        <CardTitle className="text-lg text-rose-300">
          {isAr ? "مقتصر على الإدارة العليا" : "Admin or SuperAdmin Role Required"}
        </CardTitle>
        <CardDescription className="mt-2">
          {isAr
            ? "دور ContentManager مخصص لإدارة المناهج وبنك الأسئلة ولا يملك صلاحية الوصول للاشتراكات وأكواد الخصم."
            : "ContentManager accounts can manage Curriculum & QBank only and do not access billing or promo codes."}
        </CardDescription>
      </Card>
    );
  }

  return (
    <div className="space-y-8" dir={isAr ? "rtl" : "ltr"}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {isAr ? "إدارة خطط الاشتراك وطلبات الترقية" : "Subscription Plans & Upgrade Approvals"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {isAr
              ? "راجع طلبات الترقية المدفوعة، وفعّل الاشتراكات، وحدّث أسعار الباقات الأربع."
              : "Review pending upgrade requests, track subscription audit events, and configure the 4 tiers."}
          </p>
        </div>
        <Button asChild variant="outline" size="sm" className="border-indigo-500/35 text-indigo-300 hover:bg-indigo-500/15">
          <Link href="/admin/integrations#payments">
            {isAr ? "إعداد بوابات الدفع و OAuth" : "Configure Payment Gateways & OAuth"}
          </Link>
        </Button>
      </div>

      {feedback && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/20 p-3.5 text-sm text-emerald-200">
          {feedback}
        </div>
      )}
      {error && (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3.5 text-sm text-destructive">
          {error}
        </div>
      )}

      {/* 4 Plans Overview */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {plans.map((p) => (
          <Card key={p.id} className="border-white/10 bg-card/60">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center gap-1.5">
                  <Crown className="h-4 w-4 text-amber-400" />
                  {p.name}
                </CardTitle>
                {p.badge && <Badge variant="outline" className="text-[10px]">{p.badge}</Badge>}
              </div>
              <CardDescription>
                ${p.price}/mo • ${p.annualPrice}/yr
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  {isAr ? "المشتركون:" : "Subscribers:"}
                </span>
                <span className="font-semibold">{p.subscribersCount}</span>
              </div>
              {p.pendingRequestsCount > 0 && (
                <Badge variant="warning" className="text-[10px]">
                  {p.pendingRequestsCount} {isAr ? "طلب معلق" : "pending requests"}
                </Badge>
              )}
              {isSuperAdmin && (
                <Button
                  size="sm"
                  variant="outline"
                  className="w-full"
                  onClick={() => {
                    setEditPlan(p);
                    setPlanName(p.name);
                    setPlanDescEn(p.descriptionEn || "");
                    setPlanDescAr(p.descriptionAr || "");
                    setMonthlyPrice(String(p.monthlyPrice ?? p.price));
                    setAnnualPrice(String(p.annualPrice));
                    setBadgeText(p.badge || "");
                    setPlanIsPopular(Boolean(p.isPopular));
                    setPlanIsActive(p.isActive ?? true);
                  }}
                >
                  <Edit3 className="h-3.5 w-3.5 me-1.5" />
                  {isAr ? "تعديل السعر والشارة" : "Edit Tier"}
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pending Upgrade Requests */}
      <Card className="border-amber-500/30 bg-card/60">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Clock className="h-5 w-5 text-amber-400" />
            {isAr ? "طلبات الترقية بانتظار الموافقة" : "Pending Upgrade Requests"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {pending.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              {isAr ? "لا توجد طلبات معلقة حالياً." : "No pending upgrade requests at this time."}
            </p>
          ) : (
            pending.map((req) => (
              <div
                key={req.id || `${req.userId}-${req.planId}`}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-amber-500/20 bg-amber-950/10 p-4"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-white">{req.username || req.userId}</span>
                    {req.orderReference && (
                      <Badge variant="outline" className="font-mono text-[11px] border-amber-400/40 text-amber-200">
                        {req.orderReference}
                      </Badge>
                    )}
                    <Badge variant="outline">{req.planName || req.planId}</Badge>
                    <Badge variant="secondary">{req.billingInterval}</Badge>
                    {typeof req.finalPrice === "number" && (
                      <Badge variant="success" className="font-mono text-[11px]">
                        ${req.finalPrice}
                        {typeof req.originalPrice === "number" && req.finalPrice < req.originalPrice ? ` (was $${req.originalPrice})` : ""}
                      </Badge>
                    )}
                    {req.promoCodeApplied && (
                      <Badge variant="outline" className="text-[10px] border-indigo-400/40 text-indigo-300">
                        Promo: {req.promoCodeApplied} (-{req.discountPercent}%)
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {req.userEmail || req.email}
                    {req.paymentMethod ? ` | Method: ${req.paymentMethod}` : ""}
                    {req.paymentReference ? ` | Receipt/Ref: ${req.paymentReference}` : ""}
                    {req.notes ? ` | ${req.notes}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    disabled={acting === (req.id || req.userId)}
                    onClick={() => handleDecision(req, true)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 me-1.5" />
                    {isAr ? "موافقة وتفعيل" : "Approve"}
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={acting === (req.id || req.userId)}
                    onClick={() => handleDecision(req, false)}
                    className="border-destructive/40 text-destructive"
                  >
                    <XCircle className="h-3.5 w-3.5 me-1.5" />
                    {isAr ? "رفض" : "Reject"}
                  </Button>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Influencer Promo Codes & Tracking */}
      <Card className="border-white/10 bg-card/60">
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Tag className="h-5 w-5 text-indigo-400" />
            {isAr ? "أكواد الخصم وتتبع المؤثرين (Promos)" : "Influencer Promo Codes & Referral Tracking"}
          </CardTitle>
          <CardDescription>
            {isAr
              ? "أنشئ أكواد خصم لباقة محددة أو كل الباقات مع حد أقصى للاستخدام وتتبع عدد المشتركين عبر كل كود."
              : "Create discount codes for specific plans or creators with usage limits and live referral conversion counts."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          <form onSubmit={handleCreatePromo} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5">
            <Input
              value={promoCodeInput}
              onChange={(e) => setPromoCodeInput(e.target.value.toUpperCase())}
              placeholder={isAr ? "الكود (مثل AHMED25)" : "Code (e.g. CREATOR25)"}
              className="font-mono uppercase"
              required
            />
            <Input
              type="number"
              min={1}
              max={100}
              value={promoDiscountInput}
              onChange={(e) => setPromoDiscountInput(e.target.value)}
              placeholder="Discount %"
              required
            />
            <Input
              value={promoInfluencerInput}
              onChange={(e) => setPromoInfluencerInput(e.target.value)}
              placeholder={isAr ? "اسم المؤثر / الحملة" : "Influencer / Campaign"}
            />
            <select
              value={promoTargetPlanInput}
              onChange={(e) => setPromoTargetPlanInput(e.target.value)}
              className="rounded-md border border-input bg-slate-950 px-3 py-2 text-sm text-white"
            >
              <option value="">{isAr ? "كل الباقات المدفوعة" : "All Paid Plans"}</option>
              {plans.filter((pl) => pl.price > 0).map((pl) => (
                <option key={pl.id} value={pl.id}>{pl.name}</option>
              ))}
            </select>
            <Input
              type="number"
              min={0}
              value={promoMaxInput}
              onChange={(e) => setPromoMaxInput(e.target.value)}
              placeholder={isAr ? "أقصى عدد (0 = مفتوح)" : "Max uses (0=unlim)"}
            />
            <Button type="submit" disabled={acting === "promo-create"} className="bg-indigo-600 hover:bg-indigo-700 text-white">
              <Plus className="h-4 w-4 me-1.5" />
              {isAr ? "إنشاء كود" : "Create Promo"}
            </Button>
          </form>

          {promos.length > 0 && (
            <div className="space-y-2">
              {promos.map((pr) => (
                <div
                  key={pr.id}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-3 rounded-xl border border-white/10 bg-background/40 px-4 py-3 text-xs"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="font-mono font-bold text-indigo-300 border-indigo-500/40">
                      {pr.code}
                    </Badge>
                    <Badge variant="secondary">-{pr.discountPercent}%</Badge>
                    {pr.influencerName && (
                      <span className="text-white font-medium">{pr.influencerName}</span>
                    )}
                    <Badge variant="outline" className="text-[10px]">
                      {pr.targetPlanId || (isAr ? "كل الباقات" : "All Plans")}
                    </Badge>
                    <Badge variant={pr.isActive ? "success" : "destructive"} className="text-[10px]">
                      {pr.isActive ? (isAr ? "فعال" : "Active") : (isAr ? "معطل" : "Inactive")}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="text-zinc-400 tabular-nums">
                      {isAr ? "الاستخدام:" : "Redemptions:"}{" "}
                      <strong className="text-white">{pr.currentRedemptions}</strong>
                      {pr.maxRedemptions > 0 ? ` / ${pr.maxRedemptions}` : " / Unlimited"}
                    </span>
                    <span className="text-zinc-400 tabular-nums">
                      {isAr ? "طلبات محالة:" : "Referred Orders:"}{" "}
                      <strong className="text-emerald-300">{pr.approvedOrdersReferred} approved</strong>
                      {pr.pendingOrdersReferred > 0 ? ` (${pr.pendingOrdersReferred} pending)` : ""}
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={acting === pr.id}
                      onClick={() => handleTogglePromo(pr.id)}
                      className="h-7 px-2 text-xs"
                    >
                      <Power className="h-3 w-3 me-1" />
                      {pr.isActive ? (isAr ? "إيقاف" : "Disable") : (isAr ? "تفعيل" : "Enable")}
                    </Button>
                    {isSuperAdmin && (
                      <Button
                        size="sm"
                        variant="outline"
                        disabled={acting === pr.id}
                        onClick={() => handleDeletePromo(pr.id)}
                        className="h-7 px-2 text-xs border-destructive/40 text-destructive"
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Subscription Audit History */}
      <Card className="border-white/10 bg-card/60">
        <CardHeader>
          <CardTitle className="text-lg">
            {isAr ? "سجل الاشتراكات الكامل" : "Subscription Event History"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 max-h-[340px] overflow-y-auto">
          {history.length === 0 ? (
            <p className="text-sm text-muted-foreground">No subscription events recorded yet.</p>
          ) : (
            history.map((h) => (
              <div
                key={h.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/5 bg-background/40 px-3.5 py-2.5 text-xs"
              >
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{h.action}</Badge>
                  <span className="font-medium">{h.username || h.userId}</span>
                  <span className="text-muted-foreground">→ {h.planId} ({h.billingInterval})</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={h.status === "Active" ? "success" : "warning"} className="text-[10px]">
                    {h.status}
                  </Badge>
                  <span className="text-muted-foreground">{new Date(h.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* SuperAdmin Edit Plan Modal */}
      <Modal
        isOpen={Boolean(editPlan)}
        onClose={() => setEditPlan(null)}
        title={editPlan ? `Edit Plan: ${editPlan.name}` : ""}
      >
        <div className="space-y-3 pt-2">
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-xs font-medium">Plan Name</label>
              <Input value={planName} onChange={(e) => setPlanName(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium">Marketing Badge</label>
              <Input value={badgeText} onChange={(e) => setBadgeText(e.target.value)} placeholder="e.g. Most Popular" />
            </div>
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium">Description (EN)</label>
            <Input value={planDescEn} onChange={(e) => setPlanDescEn(e.target.value)} />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-medium">Description (AR)</label>
            <Input value={planDescAr} onChange={(e) => setPlanDescAr(e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-xs font-medium">Monthly Price ($)</label>
              <Input type="number" step="0.01" value={monthlyPrice} onChange={(e) => setMonthlyPrice(e.target.value)} />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium">Annual Price ($)</label>
              <Input type="number" step="0.01" value={annualPrice} onChange={(e) => setAnnualPrice(e.target.value)} />
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <label className="flex items-center gap-1.5">
              <input type="checkbox" checked={planIsPopular} onChange={(e) => setPlanIsPopular(e.target.checked)} />
              Highlight Popular
            </label>
            <label className="flex items-center gap-1.5">
              <input type="checkbox" checked={planIsActive} onChange={(e) => setPlanIsActive(e.target.checked)} />
              Plan Active
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setEditPlan(null)}>Cancel</Button>
            <Button onClick={handleSavePlan} className="bg-indigo-600 text-white">Save Tier Pricing</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
