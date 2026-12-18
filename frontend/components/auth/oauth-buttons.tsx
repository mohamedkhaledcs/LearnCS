"use client";

import React, { useEffect, useState } from "react";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useI18n } from "@/lib/i18n/i18n-context";
import { Loader2, AlertCircle } from "lucide-react";

interface PublicOAuthProvider {
  provider: "google" | "github" | string;
  displayName: string;
  enabled: boolean;
  isConfigured: boolean;
  source: string;
}

interface OAuthButtonsProps {
  returnUrl?: string;
}

export function OAuthButtons({ returnUrl = "/dashboard" }: OAuthButtonsProps) {
  const { language } = useI18n();
  const isAr = language === "ar";
  const [providers, setProviders] = useState<PublicOAuthProvider[]>([]);
  const [loadingProvider, setLoadingProvider] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    apiClient
      .get<PublicOAuthProvider[]>("/api/auth/oauth/providers")
      .then((res) => {
        if (active && Array.isArray(res.data)) {
          setProviders(res.data);
        }
      })
      .catch(() => {
        if (active) setProviders([]);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleContinueWith = async (provider: "google" | "github") => {
    if (loadingProvider) return;
    setNotice(null);
    setLoadingProvider(provider);

    try {
      const origin = window.location.origin;
      const redirectUri = `${origin}/oauth/callback/${provider}`;
      const res = await apiClient.get<{ provider: string; authorizationUrl: string }>(
        `/api/auth/oauth/${provider}/url`,
        {
          params: {
            redirectUri,
            returnUrl
          }
        }
      );

      if (res.data?.authorizationUrl) {
        window.location.href = res.data.authorizationUrl;
        return;
      }
      setNotice(isAr ? "تعذر إنشاء رابط تسجيل الدخول." : "Could not generate sign-in URL.");
    } catch (err: any) {
      const providerInfo = providers.find((p) => p.provider === provider);
      if (providerInfo && !providerInfo.isConfigured) {
        setNotice(
          isAr
            ? `تسجيل الدخول عبر ${providerInfo.displayName} غير مُعدّ بعد. يمكن للإدارة إضافة مفاتيح OAuth من لوحة الإدارة -> الربط والبوابات.`
            : `${providerInfo.displayName} Sign-In needs OAuth Client ID & Secret in Admin Portal -> Integrations.`
        );
      } else {
        setNotice(getApiErrorMessage(err, isAr ? "تعذر الاتصال بمزود الهوية." : "OAuth sign-in unavailable."));
      }
    } finally {
      setLoadingProvider(null);
    }
  };

  const googleMeta = providers.find((p) => p.provider === "google");
  const githubMeta = providers.find((p) => p.provider === "github");

  return (
    <div className="mt-6 space-y-3">
      <div className="relative flex items-center justify-center">
        <div className="absolute inset-x-0 h-px bg-white/10" />
        <span className="relative bg-neutral-950 px-3 text-xs uppercase tracking-wider text-neutral-500">
          {isAr ? "أو تابع باستخدام" : "or continue with"}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => handleContinueWith("google")}
          disabled={loadingProvider !== null}
          className="flex items-center justify-center gap-2.5 h-11 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] hover:border-white/25 text-sm font-medium text-white transition-all disabled:opacity-50"
        >
          {loadingProvider === "google" ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.5c-.24 1.26-.96 2.33-2.04 3.04l3.3 2.56c1.92-1.77 3.04-4.38 3.04-7.48 0-.7-.06-1.38-.18-2.02H12z"
              />
              <path
                fill="#34A853"
                d="M12 22c2.7 0 4.96-.9 6.62-2.44l-3.3-2.56c-.9.6-2.05.96-3.32.96-2.55 0-4.72-1.72-5.49-4.04H3.1v2.64C4.75 19.83 8.12 22 12 22z"
              />
              <path
                fill="#4A90E2"
                d="M6.51 13.92A5.95 5.95 0 0 1 6.2 12c0-.67.11-1.32.31-1.92V7.44H3.1A9.97 9.97 0 0 0 2 12c0 1.61.39 3.13 1.1 4.56l3.41-2.64z"
              />
              <path
                fill="#FBBC05"
                d="M12 6.04c1.47 0 2.79.51 3.83 1.5l2.87-2.87C16.95 3.05 14.7 2 12 2 8.12 2 4.75 4.17 3.1 7.44l3.41 2.64C7.28 7.76 9.45 6.04 12 6.04z"
              />
            </svg>
          )}
          <span>Google</span>
          {googleMeta?.enabled && (
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" title="Ready" />
          )}
        </button>

        <button
          type="button"
          onClick={() => handleContinueWith("github")}
          disabled={loadingProvider !== null}
          className="flex items-center justify-center gap-2.5 h-11 rounded-xl border border-white/12 bg-white/[0.04] hover:bg-white/[0.09] hover:border-white/25 text-sm font-medium text-white transition-all disabled:opacity-50"
        >
          {loadingProvider === "github" ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 shrink-0" aria-hidden="true">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
              />
            </svg>
          )}
          <span>GitHub</span>
          {githubMeta?.enabled && (
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" title="Ready" />
          )}
        </button>
      </div>

      {notice && (
        <div className="flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200 leading-relaxed">
          <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <span>{notice}</span>
        </div>
      )}
    </div>
  );
}
