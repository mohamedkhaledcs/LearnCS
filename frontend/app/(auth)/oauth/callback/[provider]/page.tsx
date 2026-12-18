"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/i18n-context";
import type { AuthResponse } from "@/types/auth";
import { AlertTriangle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

function OAuthCallbackContent() {
  const params = useParams<{ provider?: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const { completeOAuthLogin } = useAuth();
  const { language } = useI18n();
  const isAr = language === "ar";

  const [status, setStatus] = useState<"processing" | "success" | "error">("processing");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const startedRef = useRef(false);

  const provider = String(params?.provider || "").toLowerCase();

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const oauthError = searchParams.get("error");
    const code = searchParams.get("code");
    const state = searchParams.get("state");

    if (oauthError) {
      setStatus("error");
      setErrorMsg(
        searchParams.get("error_description") ||
          (isAr ? "تم إلغاء أو رفض تفويض تسجيل الدخول." : `Authorization denied: ${oauthError}`)
      );
      return;
    }

    if (!provider || !code || !state) {
      setStatus("error");
      setErrorMsg(
        isAr
          ? "بيانات استجابة OAuth غير مكتملة. حاول تسجيل الدخول مجدداً."
          : "Missing authorization code or state token. Please try signing in again."
      );
      return;
    }

    const redirectUri = `${window.location.origin}/oauth/callback/${provider}`;

    apiClient
      .post<{
        auth: AuthResponse;
        returnUrl: string;
        provider: string;
        isNewUser: boolean;
      }>(`/api/auth/oauth/${provider}/callback`, {
        code,
        state,
        redirectUri
      })
      .then(async (res) => {
        await completeOAuthLogin(res.data.auth);
        setStatus("success");
        const nextUrl = res.data.returnUrl && res.data.returnUrl.startsWith("/") ? res.data.returnUrl : "/dashboard";
        router.replace(nextUrl);
      })
      .catch((err) => {
        setStatus("error");
        setErrorMsg(
          getApiErrorMessage(
            err,
            isAr ? "فشل إتمام تسجيل الدخول عبر المزود الخارجي." : "Could not complete OAuth sign-in."
          )
        );
      });
  }, [completeOAuthLogin, isAr, provider, router, searchParams]);

  return (
    <div className="max-w-md mx-auto mt-16 p-8 rounded-3xl bg-neutral-900/70 border border-white/10 text-center space-y-5 shadow-2xl">
      {status === "processing" && (
        <>
          <Loader2 className="w-10 h-10 animate-spin text-indigo-400 mx-auto" />
          <div className="space-y-1.5">
            <h1 className="text-xl font-bold text-white">
              {isAr ? "جاري تأكيد حسابك..." : `Signing you in with ${provider === "github" ? "GitHub" : "Google"}...`}
            </h1>
            <p className="text-sm text-neutral-400">
              {isAr
                ? "نحصل الآن على بيانات هويتك الموثقة ونجهز جلستك بأمان."
                : "Exchanging your verified OAuth token securely with LearnCS."}
            </p>
          </div>
        </>
      )}

      {status === "success" && (
        <>
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
          <h1 className="text-xl font-bold text-white">
            {isAr ? "تم تسجيل الدخول بنجاح!" : "Signed in successfully!"}
          </h1>
          <p className="text-sm text-neutral-400">
            {isAr ? "جاري تحويلك إلى لوحة التعلم..." : "Redirecting to your workspace..."}
          </p>
        </>
      )}

      {status === "error" && (
        <>
          <AlertTriangle className="w-10 h-10 text-amber-400 mx-auto" />
          <div className="space-y-2">
            <h1 className="text-xl font-bold text-white">
              {isAr ? "تعذر إتمام تسجيل الدخول" : "Sign-in Could Not Be Completed"}
            </h1>
            <p className="text-sm text-red-300 leading-relaxed">{errorMsg}</p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Button asChild variant="outline">
              <Link href="/login">{isAr ? "العودة لتسجيل الدخول" : "Back to Login"}</Link>
            </Button>
          </div>
        </>
      )}
    </div>
  );
}

export default function OAuthCallbackPage() {
  return (
    <React.Suspense
      fallback={
        <div className="flex justify-center items-center h-[50vh]">
          <Loader2 className="w-8 h-8 animate-spin text-indigo-500" />
        </div>
      }
    >
      <OAuthCallbackContent />
    </React.Suspense>
  );
}
