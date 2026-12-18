"use client";

import React, { useCallback, useEffect, useState } from "react";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/i18n-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Check,
  CheckCircle2,
  Copy,
  CreditCard,
  Globe,
  KeyRound,
  Loader2,
  Lock,
  RefreshCw,
  Save,
  ShieldCheck,
  Wallet
} from "lucide-react";

interface OAuthProviderAdminDto {
  provider: string;
  displayName: string;
  enabled: boolean;
  clientId: string;
  hasClientSecret: boolean;
  clientSecretMasked?: string | null;
  source: string;
  suggestedCallbackPath: string;
}

interface OAuthAdminConfigDto {
  google: OAuthProviderAdminDto;
  gitHub: OAuthProviderAdminDto;
  updatedAtUtc?: string | null;
}

interface ManualPayoutChannelDto {
  enabled: boolean;
  accountValue: string;
  customInstructionsEn?: string | null;
  customInstructionsAr?: string | null;
}

interface PayPalGatewayAdminDto {
  enabled: boolean;
  sandboxMode: boolean;
  merchantEmail: string;
  clientId: string;
  hasClientSecret: boolean;
  clientSecretMasked?: string | null;
  source: string;
}

interface PaymobGatewayAdminDto {
  enabled: boolean;
  apiBaseUrl: string;
  hasApiKey: boolean;
  apiKeyMasked?: string | null;
  hasHmacSecret: boolean;
  hmacSecretMasked?: string | null;
  cardIntegrationId: string;
  walletIntegrationId: string;
  kioskIntegrationId: string;
  iframeId: string;
  egpExchangeRate: number;
  source: string;
}

interface PaymentAdminConfigDto {
  fawry: ManualPayoutChannelDto;
  instaPay: ManualPayoutChannelDto;
  vodafoneCash: ManualPayoutChannelDto;
  airtm: ManualPayoutChannelDto;
  payPal: PayPalGatewayAdminDto;
  paymob: PaymobGatewayAdminDto;
  updatedAtUtc?: string | null;
}

export default function AdminIntegrationsPage() {
  const { user } = useAuth();
  const { language } = useI18n();
  const isAr = language === "ar";
  const isAdminOrOwner = Boolean(user?.roles?.some((r) => r === "Admin" || r === "SuperAdmin"));

  const [loading, setLoading] = useState(true);
  const [savingOAuth, setSavingOAuth] = useState(false);
  const [savingPayments, setSavingPayments] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);
  const [origin, setOrigin] = useState("http://localhost:3000");

  // OAuth form state
  const [oauthMeta, setOauthMeta] = useState<OAuthAdminConfigDto | null>(null);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [googleClientId, setGoogleClientId] = useState("");
  const [googleSecretInput, setGoogleSecretInput] = useState("");
  const [clearGoogleSecret, setClearGoogleSecret] = useState(false);

  const [githubEnabled, setGithubEnabled] = useState(false);
  const [githubClientId, setGithubClientId] = useState("");
  const [githubSecretInput, setGithubSecretInput] = useState("");
  const [clearGithubSecret, setClearGithubSecret] = useState(false);

  // Payment accounts & gateways form state
  const [payMeta, setPayMeta] = useState<PaymentAdminConfigDto | null>(null);
  const [fawryEnabled, setFawryEnabled] = useState(true);
  const [fawryCode, setFawryCode] = useState("");
  const [instaPayEnabled, setInstaPayEnabled] = useState(true);
  const [instaPayIpa, setInstaPayIpa] = useState("");
  const [vodafoneEnabled, setVodafoneEnabled] = useState(true);
  const [vodafoneWallet, setVodafoneWallet] = useState("");
  const [airtmEnabled, setAirtmEnabled] = useState(true);
  const [airtmEmail, setAirtmEmail] = useState("");

  const [ppEnabled, setPpEnabled] = useState(true);
  const [ppSandbox, setPpSandbox] = useState(true);
  const [ppEmail, setPpEmail] = useState("");
  const [ppClientId, setPpClientId] = useState("");
  const [ppSecretInput, setPpSecretInput] = useState("");
  const [clearPpSecret, setClearPpSecret] = useState(false);

  const [pmEnabled, setPmEnabled] = useState(false);
  const [pmBaseUrl, setPmBaseUrl] = useState("https://accept.paymob.com");
  const [pmApiKeyInput, setPmApiKeyInput] = useState("");
  const [clearPmApiKey, setClearPmApiKey] = useState(false);
  const [pmHmacInput, setPmHmacInput] = useState("");
  const [clearPmHmac, setClearPmHmac] = useState(false);
  const [pmCardId, setPmCardId] = useState("");
  const [pmWalletId, setPmWalletId] = useState("");
  const [pmKioskId, setPmKioskId] = useState("");
  const [pmIframeId, setPmIframeId] = useState("");
  const [pmRate, setPmRate] = useState("50");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin);
    }
  }, []);

  const loadConfigs = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [oauthRes, payRes] = await Promise.all([
        apiClient.get<OAuthAdminConfigDto>("/api/admin/integrations/oauth"),
        apiClient.get<PaymentAdminConfigDto>("/api/admin/integrations/payments")
      ]);

      const oa = oauthRes.data;
      setOauthMeta(oa);
      setGoogleEnabled(oa.google.enabled);
      setGoogleClientId(oa.google.clientId || "");
      setGoogleSecretInput("");
      setClearGoogleSecret(false);

      setGithubEnabled(oa.gitHub.enabled);
      setGithubClientId(oa.gitHub.clientId || "");
      setGithubSecretInput("");
      setClearGithubSecret(false);

      const py = payRes.data;
      setPayMeta(py);
      setFawryEnabled(py.fawry.enabled);
      setFawryCode(py.fawry.accountValue || "");
      setInstaPayEnabled(py.instaPay.enabled);
      setInstaPayIpa(py.instaPay.accountValue || "");
      setVodafoneEnabled(py.vodafoneCash.enabled);
      setVodafoneWallet(py.vodafoneCash.accountValue || "");
      setAirtmEnabled(py.airtm.enabled);
      setAirtmEmail(py.airtm.accountValue || "");

      setPpEnabled(py.payPal.enabled);
      setPpSandbox(py.payPal.sandboxMode);
      setPpEmail(py.payPal.merchantEmail || "");
      setPpClientId(py.payPal.clientId || "");
      setPpSecretInput("");
      setClearPpSecret(false);

      setPmEnabled(py.paymob.enabled);
      setPmBaseUrl(py.paymob.apiBaseUrl || "https://accept.paymob.com");
      setPmApiKeyInput("");
      setClearPmApiKey(false);
      setPmHmacInput("");
      setClearPmHmac(false);
      setPmCardId(py.paymob.cardIntegrationId || "");
      setPmWalletId(py.paymob.walletIntegrationId || "");
      setPmKioskId(py.paymob.kioskIntegrationId || "");
      setPmIframeId(py.paymob.iframeId || "");
      setPmRate(String(py.paymob.egpExchangeRate || 50));
    } catch (err) {
      setError(getApiErrorMessage(err, "Could not load integration configurations."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isAdminOrOwner) {
      loadConfigs();
    } else {
      setLoading(false);
    }
  }, [isAdminOrOwner, loadConfigs]);

  const handleCopy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(label);
      setTimeout(() => setCopiedText(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSaveOAuth = async () => {
    setSavingOAuth(true);
    setFeedback(null);
    setError(null);
    try {
      await apiClient.put("/api/admin/integrations/oauth", {
        google: {
          enabled: googleEnabled,
          clientId: googleClientId.trim(),
          clientSecret: googleSecretInput.trim() || null,
          clearClientSecret: clearGoogleSecret
        },
        gitHub: {
          enabled: githubEnabled,
          clientId: githubClientId.trim(),
          clientSecret: githubSecretInput.trim() || null,
          clearClientSecret: clearGithubSecret
        }
      });
      setFeedback(
        isAr
          ? "تم حفظ إعدادات الدخول عبر Google و GitHub وتفعيلها فوراً."
          : "Google & GitHub OAuth credentials saved and active immediately."
      );
      await loadConfigs();
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to update OAuth settings."));
    } finally {
      setSavingOAuth(false);
    }
  };

  const handleSavePayments = async () => {
    setSavingPayments(true);
    setFeedback(null);
    setError(null);
    try {
      const parsedRate = Number(pmRate);
      await apiClient.put("/api/admin/integrations/payments", {
        fawry: { enabled: fawryEnabled, accountValue: fawryCode.trim() },
        instaPay: { enabled: instaPayEnabled, accountValue: instaPayIpa.trim() },
        vodafoneCash: { enabled: vodafoneEnabled, accountValue: vodafoneWallet.trim() },
        airtm: { enabled: airtmEnabled, accountValue: airtmEmail.trim() },
        payPal: {
          enabled: ppEnabled,
          sandboxMode: ppSandbox,
          merchantEmail: ppEmail.trim(),
          clientId: ppClientId.trim(),
          clientSecret: ppSecretInput.trim() || null,
          clearClientSecret: clearPpSecret
        },
        paymob: {
          enabled: pmEnabled,
          apiBaseUrl: pmBaseUrl.trim() || "https://accept.paymob.com",
          apiKey: pmApiKeyInput.trim() || null,
          hmacSecret: pmHmacInput.trim() || null,
          cardIntegrationId: pmCardId.trim(),
          walletIntegrationId: pmWalletId.trim(),
          kioskIntegrationId: pmKioskId.trim(),
          iframeId: pmIframeId.trim(),
          egpExchangeRate: Number.isFinite(parsedRate) && parsedRate > 1 ? parsedRate : 50,
          clearApiKey: clearPmApiKey,
          clearHmacSecret: clearPmHmac
        }
      });
      setFeedback(
        isAr
          ? "تم حفظ حسابات الاستلام وبوابات PayPal و Paymob بنجاح."
          : "Merchant payout accounts, PayPal, and Paymob gateway settings saved."
      );
      await loadConfigs();
    } catch (err) {
      setError(getApiErrorMessage(err, "Failed to update payment gateway settings."));
    } finally {
      setSavingPayments(false);
    }
  };

  if (!isAdminOrOwner) {
    return (
      <Card className="border-rose-500/30 bg-rose-950/15 p-8 text-center">
        <Lock className="w-8 h-8 text-rose-400 mx-auto mb-3" />
        <CardTitle className="text-lg text-rose-300">Admin or SuperAdmin Role Required</CardTitle>
        <CardDescription className="mt-2">
          Integrations & secrets configuration is restricted to Admin and SuperAdmin accounts.
        </CardDescription>
      </Card>
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-[55vh] items-center justify-center">
        <Loader2 className="w-9 h-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8" dir={isAr ? "rtl" : "ltr"}>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2.5">
            <KeyRound className="w-7 h-7 text-indigo-400" />
            {isAr ? "ربط تسجيل الدخول وبوابات الدفع" : "OAuth 2.0 & Payment Gateways"}
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            {isAr
              ? "اضبط مفاتيح Google و GitHub وحسابات فوري وإنستا باي وفودافون كاش و PayPal و Paymob مباشرة بدون إعادة تشغيل الخادم."
              : "Configure Google/GitHub SSO credentials, local merchant accounts, PayPal Checkout, and Paymob Egypt webhooks live in PostgreSQL."}
          </p>
        </div>

        <Button variant="outline" size="sm" onClick={loadConfigs}>
          <RefreshCw className="w-4 h-4 me-2" />
          {isAr ? "تحديث" : "Refresh"}
        </Button>
      </div>

      {feedback && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/20 px-4 py-3 text-sm text-emerald-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/25 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      )}

      {/* SECTION 1: OAUTH 2.0 PROVIDERS */}
      <Card className="border-white/10 bg-zinc-950/90">
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
          <div>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Globe className="w-5 h-5 text-indigo-400" />
              {isAr ? "تسجيل الدخول الاجتماعي (OAuth 2.0)" : "Social Sign-In (Google & GitHub OAuth 2.0)"}
            </CardTitle>
            <CardDescription className="mt-1">
              {isAr
                ? "انسخ روابط الـ Callback وأضفها في Google Cloud Console و GitHub Developer Settings ثم أدخل المفاتيح هنا."
                : "Register the callback URLs below in Google Cloud Console & GitHub Developer Settings, then save Client IDs and Secrets."}
            </CardDescription>
          </div>
          <Button
            onClick={handleSaveOAuth}
            disabled={savingOAuth}
            className="bg-indigo-600 hover:bg-indigo-500 text-white"
          >
            {savingOAuth ? <Loader2 className="w-4 h-4 me-2 animate-spin" /> : <Save className="w-4 h-4 me-2" />}
            {isAr ? "حفظ مفاتيح OAuth" : "Save OAuth Config"}
          </Button>
        </CardHeader>

        <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Google */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">Google OAuth 2.0</span>
                <Badge variant={oauthMeta?.google.hasClientSecret && googleClientId ? "success" : "secondary"}>
                  {oauthMeta?.google.hasClientSecret && googleClientId ? `Active (${oauthMeta.google.source})` : "Not Set"}
                </Badge>
              </div>
              <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={googleEnabled}
                  onChange={(e) => setGoogleEnabled(e.target.checked)}
                  className="rounded border-white/20"
                />
                Enabled
              </label>
            </div>

            <div className="rounded-xl bg-zinc-900/90 border border-white/10 p-3 space-y-1">
              <div className="text-[11px] text-zinc-400">Authorized Redirect URI</div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-cyan-300 break-all" dir="ltr">
                <span>{`${origin}/oauth/callback/google`}</span>
                <button
                  type="button"
                  onClick={() => handleCopy("google-uri", `${origin}/oauth/callback/google`)}
                  className="text-zinc-400 hover:text-white shrink-0"
                >
                  {copiedText === "google-uri" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">Google Client ID</label>
              <Input
                dir="ltr"
                value={googleClientId}
                onChange={(e) => setGoogleClientId(e.target.value)}
                placeholder="1234567890-xxxx.apps.googleusercontent.com"
                className="font-mono text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label className="font-medium text-zinc-300">Google Client Secret</label>
                {oauthMeta?.google.hasClientSecret && (
                  <span className="font-mono text-[11px] text-emerald-400">
                    Stored: {oauthMeta.google.clientSecretMasked}
                  </span>
                )}
              </div>
              <Input
                dir="ltr"
                type="password"
                value={googleSecretInput}
                onChange={(e) => setGoogleSecretInput(e.target.value)}
                placeholder={oauthMeta?.google.hasClientSecret ? "Leave blank to keep stored secret" : "GOCSPX-..."}
                className="font-mono text-xs"
              />
              {oauthMeta?.google.hasClientSecret && (
                <label className="flex items-center gap-2 text-[11px] text-zinc-400 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={clearGoogleSecret}
                    onChange={(e) => setClearGoogleSecret(e.target.checked)}
                  />
                  Clear existing secret on save
                </label>
              )}
            </div>
          </div>

          {/* GitHub */}
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">GitHub OAuth App</span>
                <Badge variant={oauthMeta?.gitHub.hasClientSecret && githubClientId ? "success" : "secondary"}>
                  {oauthMeta?.gitHub.hasClientSecret && githubClientId ? `Active (${oauthMeta.gitHub.source})` : "Not Set"}
                </Badge>
              </div>
              <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={githubEnabled}
                  onChange={(e) => setGithubEnabled(e.target.checked)}
                  className="rounded border-white/20"
                />
                Enabled
              </label>
            </div>

            <div className="rounded-xl bg-zinc-900/90 border border-white/10 p-3 space-y-1">
              <div className="text-[11px] text-zinc-400">Authorization Callback URL</div>
              <div className="flex items-center justify-between gap-2 font-mono text-xs text-cyan-300 break-all" dir="ltr">
                <span>{`${origin}/oauth/callback/github`}</span>
                <button
                  type="button"
                  onClick={() => handleCopy("github-uri", `${origin}/oauth/callback/github`)}
                  className="text-zinc-400 hover:text-white shrink-0"
                >
                  {copiedText === "github-uri" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-zinc-300">GitHub Client ID</label>
              <Input
                dir="ltr"
                value={githubClientId}
                onChange={(e) => setGithubClientId(e.target.value)}
                placeholder="Ov23li..."
                className="font-mono text-xs"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <label className="font-medium text-zinc-300">GitHub Client Secret</label>
                {oauthMeta?.gitHub.hasClientSecret && (
                  <span className="font-mono text-[11px] text-emerald-400">
                    Stored: {oauthMeta.gitHub.clientSecretMasked}
                  </span>
                )}
              </div>
              <Input
                dir="ltr"
                type="password"
                value={githubSecretInput}
                onChange={(e) => setGithubSecretInput(e.target.value)}
                placeholder={oauthMeta?.gitHub.hasClientSecret ? "Leave blank to keep stored secret" : "GitHub Client Secret"}
                className="font-mono text-xs"
              />
              {oauthMeta?.gitHub.hasClientSecret && (
                <label className="flex items-center gap-2 text-[11px] text-zinc-400 pt-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={clearGithubSecret}
                    onChange={(e) => setClearGithubSecret(e.target.checked)}
                  />
                  Clear existing secret on save
                </label>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SECTION 2: PAYMENT ACCOUNTS & AUTOMATED GATEWAYS */}
      <div id="payments" className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Wallet className="w-6 h-6 text-emerald-400" />
              {isAr ? "حسابات الاستلام وبوابات الدفع التلقائي" : "Merchant Payout Accounts & Payment Gateways"}
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              {isAr
                ? "أدخل أرقام وحسابات الاستلام الحقيقية أو فعّل PayPal و Paymob للتحقق الفوري التلقائي."
                : "Configure real merchant accounts for manual receipts or enable automated verification via PayPal & Paymob."}
            </p>
          </div>
          <Button
            onClick={handleSavePayments}
            disabled={savingPayments}
            className="bg-emerald-600 hover:bg-emerald-500 text-white"
          >
            {savingPayments ? <Loader2 className="w-4 h-4 me-2 animate-spin" /> : <Save className="w-4 h-4 me-2" />}
            {isAr ? "حفظ إعدادات الدفع" : "Save Payment Config"}
          </Button>
        </div>

        {/* Manual Merchant Payout Accounts */}
        <Card className="border-white/10 bg-zinc-950/90">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              {isAr ? "حسابات التحويل المباشر (فوري / إنستا باي / فودافون كاش / Airtm)" : "Direct Transfer Merchant Accounts (Manual Verification)"}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Fawry Service Code</span>
                <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer">
                  <input type="checkbox" checked={fawryEnabled} onChange={(e) => setFawryEnabled(e.target.checked)} />
                  Enabled
                </label>
              </div>
              <Input
                dir="ltr"
                value={fawryCode}
                onChange={(e) => setFawryCode(e.target.value)}
                placeholder="e.g. 78421 (Your real Fawry merchant code)"
                className="font-mono text-xs"
              />
            </div>

            <div className="rounded-xl border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">InstaPay IPA Address</span>
                <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer">
                  <input type="checkbox" checked={instaPayEnabled} onChange={(e) => setInstaPayEnabled(e.target.checked)} />
                  Enabled
                </label>
              </div>
              <Input
                dir="ltr"
                value={instaPayIpa}
                onChange={(e) => setInstaPayIpa(e.target.value)}
                placeholder="e.g. yourname@instapay"
                className="font-mono text-xs"
              />
            </div>

            <div className="rounded-xl border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Vodafone Cash Wallet</span>
                <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer">
                  <input type="checkbox" checked={vodafoneEnabled} onChange={(e) => setVodafoneEnabled(e.target.checked)} />
                  Enabled
                </label>
              </div>
              <Input
                dir="ltr"
                value={vodafoneWallet}
                onChange={(e) => setVodafoneWallet(e.target.value)}
                placeholder="e.g. 010xxxxxxxx"
                className="font-mono text-xs"
              />
            </div>

            <div className="rounded-xl border border-white/10 p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-white">Airtm Email / Account</span>
                <label className="flex items-center gap-1.5 text-xs text-zinc-300 cursor-pointer">
                  <input type="checkbox" checked={airtmEnabled} onChange={(e) => setAirtmEnabled(e.target.checked)} />
                  Enabled
                </label>
              </div>
              <Input
                dir="ltr"
                value={airtmEmail}
                onChange={(e) => setAirtmEmail(e.target.value)}
                placeholder="e.g. billing@yourdomain.com"
                className="font-mono text-xs"
              />
            </div>
          </CardContent>
        </Card>

        {/* Automated Gateways */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* PayPal */}
          <Card className="border-indigo-500/25 bg-zinc-950/90">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-indigo-400" />
                  PayPal REST Orders v2 + Manual Fallback
                </CardTitle>
                <Badge variant={payMeta?.payPal.hasClientSecret && ppClientId ? "success" : "secondary"}>
                  {payMeta?.payPal.hasClientSecret && ppClientId ? "Auto Checkout Ready" : "Manual / Unconfigured"}
                </Badge>
              </div>
              <CardDescription>
                Supports automated instant checkout capture with PayPal Client ID + Secret, or manual merchant email transfers.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-300">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={ppEnabled} onChange={(e) => setPpEnabled(e.target.checked)} />
                  Enable PayPal
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={ppSandbox} onChange={(e) => setPpSandbox(e.target.checked)} />
                  Sandbox Mode (Testing)
                </label>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">PayPal Merchant Email (Manual fallback)</label>
                <Input
                  dir="ltr"
                  value={ppEmail}
                  onChange={(e) => setPpEmail(e.target.value)}
                  placeholder="payments@yourdomain.com"
                  className="font-mono text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-zinc-300">PayPal Client ID</label>
                <Input
                  dir="ltr"
                  value={ppClientId}
                  onChange={(e) => setPpClientId(e.target.value)}
                  placeholder="PayPal REST App Client ID"
                  className="font-mono text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <label className="font-medium text-zinc-300">PayPal Client Secret</label>
                  {payMeta?.payPal.hasClientSecret && (
                    <span className="font-mono text-[11px] text-emerald-400">
                      Stored: {payMeta.payPal.clientSecretMasked}
                    </span>
                  )}
                </div>
                <Input
                  dir="ltr"
                  type="password"
                  value={ppSecretInput}
                  onChange={(e) => setPpSecretInput(e.target.value)}
                  placeholder={payMeta?.payPal.hasClientSecret ? "Leave blank to keep stored secret" : "PayPal REST App Secret"}
                  className="font-mono text-xs"
                />
                {payMeta?.payPal.hasClientSecret && (
                  <label className="flex items-center gap-2 text-[11px] text-zinc-400 cursor-pointer">
                    <input type="checkbox" checked={clearPpSecret} onChange={(e) => setClearPpSecret(e.target.checked)} />
                    Clear existing PayPal secret
                  </label>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Paymob Egypt */}
          <Card className="border-cyan-500/25 bg-zinc-950/90">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-cyan-400" />
                  Paymob Accept Egypt (Card / Wallet / Fawry Kiosk)
                </CardTitle>
                <Badge variant={payMeta?.paymob.hasApiKey && payMeta?.paymob.hasHmacSecret && pmEnabled ? "success" : "secondary"}>
                  {payMeta?.paymob.hasApiKey && payMeta?.paymob.hasHmacSecret && pmEnabled ? "Gateway Active" : "Inactive"}
                </Badge>
              </div>
              <CardDescription>
                Automates Egyptian Visa/Mastercard iFrame, Mobile Wallets, and Fawry Kiosk codes with HMAC-SHA512 webhook activation.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-xs text-zinc-300">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={pmEnabled} onChange={(e) => setPmEnabled(e.target.checked)} />
                  Enable Paymob Automation
                </label>
                <div className="flex items-center gap-2">
                  <span>1 USD =</span>
                  <Input
                    dir="ltr"
                    type="number"
                    step="0.5"
                    value={pmRate}
                    onChange={(e) => setPmRate(e.target.value)}
                    className="w-20 h-7 text-xs font-mono"
                  />
                  <span>EGP</span>
                </div>
              </div>

              <div className="rounded-xl bg-zinc-900/90 border border-white/10 p-3 space-y-1">
                <div className="text-[11px] text-zinc-400">Paymob Transaction Processed Webhook URL</div>
                <div className="flex items-center justify-between gap-2 font-mono text-xs text-cyan-300 break-all" dir="ltr">
                  <span>{`${origin}/api/subscriptions/paymob/webhook`}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy("paymob-hook", `${origin}/api/subscriptions/paymob/webhook`)}
                    className="text-zinc-400 hover:text-white shrink-0"
                  >
                    {copiedText === "paymob-hook" ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <label className="font-medium text-zinc-300">Paymob API Key</label>
                    {payMeta?.paymob.hasApiKey && <span className="text-emerald-400 font-mono">{payMeta.paymob.apiKeyMasked}</span>}
                  </div>
                  <Input
                    dir="ltr"
                    type="password"
                    value={pmApiKeyInput}
                    onChange={(e) => setPmApiKeyInput(e.target.value)}
                    placeholder={payMeta?.paymob.hasApiKey ? "Keep existing API key" : "ZXlKa..."}
                    className="font-mono text-xs"
                  />
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <label className="font-medium text-zinc-300">HMAC-SHA512 Secret</label>
                    {payMeta?.paymob.hasHmacSecret && <span className="text-emerald-400 font-mono">{payMeta.paymob.hmacSecretMasked}</span>}
                  </div>
                  <Input
                    dir="ltr"
                    type="password"
                    value={pmHmacInput}
                    onChange={(e) => setPmHmacInput(e.target.value)}
                    placeholder={payMeta?.paymob.hasHmacSecret ? "Keep existing HMAC" : "HMAC Secret"}
                    className="font-mono text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                <div className="space-y-1">
                  <label className="text-[11px] text-zinc-400">Card Integration ID</label>
                  <Input dir="ltr" value={pmCardId} onChange={(e) => setPmCardId(e.target.value)} placeholder="123456" className="font-mono text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-zinc-400">iFrame ID</label>
                  <Input dir="ltr" value={pmIframeId} onChange={(e) => setPmIframeId(e.target.value)} placeholder="78910" className="font-mono text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-zinc-400">Wallet Integration ID</label>
                  <Input dir="ltr" value={pmWalletId} onChange={(e) => setPmWalletId(e.target.value)} placeholder="123457" className="font-mono text-xs" />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] text-zinc-400">Kiosk Integration ID</label>
                  <Input dir="ltr" value={pmKioskId} onChange={(e) => setPmKioskId(e.target.value)} placeholder="123458" className="font-mono text-xs" />
                </div>
              </div>

              {(payMeta?.paymob.hasApiKey || payMeta?.paymob.hasHmacSecret) && (
                <div className="flex flex-wrap gap-4 text-[11px] text-zinc-400">
                  {payMeta?.paymob.hasApiKey && (
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input type="checkbox" checked={clearPmApiKey} onChange={(e) => setClearPmApiKey(e.target.checked)} />
                      Clear API Key
                    </label>
                  )}
                  {payMeta?.paymob.hasHmacSecret && (
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input type="checkbox" checked={clearPmHmac} onChange={(e) => setClearPmHmac(e.target.checked)} />
                      Clear HMAC Secret
                    </label>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
