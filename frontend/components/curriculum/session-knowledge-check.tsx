"use client";

import React, { useEffect, useState } from "react";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { pickLocalized } from "@/lib/i18n/platform-labels";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckCircle2,
  XCircle,
  Loader2,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  AlertTriangle,
  ClipboardCheck
} from "lucide-react";

interface PublicQuizOption {
  key: string;
  text: { en: string; ar: string };
}

interface PublicQuizQuestion {
  id: string;
  domain: string;
  topic: string;
  subtopic: string;
  difficulty: string;
  questionType: string;
  codeSnippet?: string | null;
  codeLanguage?: string | null;
  question: { en: string; ar: string };
  options: PublicQuizOption[];
}

interface StartSessionAssessmentResponse {
  attemptId: string;
  sessionId: string;
  unitId: string;
  passThreshold: number;
  isPreview: boolean;
  questions: PublicQuizQuestion[];
}

interface SessionFeedbackItem {
  questionId: string;
  selectedOptionKey?: string | null;
  correctOptionKey: string;
  isCorrect: boolean;
  explanation?: { en?: string; ar?: string } | null;
  hint?: { en?: string; ar?: string } | null;
}

interface SubmitSessionAssessmentResponse {
  attemptId: string;
  sessionId: string;
  unitId: string;
  score: number;
  maxScore: number;
  percentage: number;
  passThreshold: number;
  passed: boolean;
  newlyPassed: boolean;
  unlockedNextSessionId?: string | null;
  xpAwarded: number;
  feedback: SessionFeedbackItem[];
}

interface SessionKnowledgeCheckProps {
  sessionId: string;
  pathId?: string;
  lang: "en" | "ar";
  requiresAssessment: boolean;
  assessmentQuestionCount: number;
  passPercentage: number;
  mappedQuestionsCount: number;
  isCompleted: boolean;
  assessmentPassed: boolean;
  sectionsComplete: boolean;
  canPreview?: boolean;
  onAssessmentCompleted?: (result: SubmitSessionAssessmentResponse) => void;
}

export function SessionKnowledgeCheck({
  sessionId,
  pathId,
  lang,
  requiresAssessment,
  assessmentQuestionCount,
  passPercentage,
  mappedQuestionsCount,
  isCompleted,
  assessmentPassed,
  sectionsComplete,
  canPreview = false,
  onAssessmentCompleted
}: SessionKnowledgeCheckProps) {
  const isAr = lang === "ar";
  const [attempt, setAttempt] = useState<StartSessionAssessmentResponse | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [result, setResult] = useState<SubmitSessionAssessmentResponse | null>(null);
  const [startedAt, setStartedAt] = useState<number>(Date.now());
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setAttempt(null);
    setAnswers({});
    setResult(null);
    setError(null);
  }, [sessionId]);

  if (!requiresAssessment || mappedQuestionsCount === 0) {
    return null;
  }

  if (assessmentPassed && !attempt) {
    return (
      <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/15 p-4 flex items-center gap-3">
        <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
        <div>
          <p className="text-sm font-semibold text-emerald-200">
            {isAr ? "تم اجتياز اختبار المعرفة لهذه الجلسة بنجاح" : "Session Knowledge Check Passed"}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {isAr ? "الجلسة التالية مفتوحة الآن." : "The next session is now unlocked."}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="ms-auto text-xs"
          onClick={() => startAssessment(false)}
        >
          <RotateCcw className="h-3.5 w-3.5 me-1.5" />
          {isAr ? "إعادة المحاولة" : "Retake"}
        </Button>
      </div>
    );
  }

  const startAssessment = async (previewMode = false) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setAnswers({});
    try {
      const res = await apiClient.post<StartSessionAssessmentResponse>(
        `/api/curriculum/sessions/${sessionId}/assessment/start`,
        { pathId: pathId || null, previewMode }
      );
      setAttempt(res.data);
      setStartedAt(Date.now());
    } catch (err: any) {
      const code = err?.code || err?.problemDetails?.code || err?.response?.data?.code;
      const msg = err?.message || err?.problemDetails?.message || err?.response?.data?.message;
      if (code === "SECTIONS_INCOMPLETE") {
        setError(
          isAr
            ? "أكمل جميع أقسام الدرس المطلوبة في هذه الجلسة أولاً."
            : "Complete all required lesson sections in this session first."
        );
      } else if (code === "NO_SESSION_QUESTIONS") {
        setError(
          isAr
            ? "لا توجد أسئلة مربوطة بهذه الجلسة حالياً."
            : "No mapped questions exist for this session yet."
        );
      } else if (code === "DAILY_ASSESSMENT_LIMIT_REACHED") {
        setError(
          isAr
            ? "وصلت للحد اليومي للاختبارات على باقتك الحالية. يمكنك المتابعة غداً أو الترقية لباقة أعلى من صفحة الخطط."
            : (msg || "Daily assessment limit reached on your current tier. Upgrade in Plans for higher limits.")
        );
      } else {
        setError(
          msg ||
            (isAr ? "تعذر بدء اختبار الجلسة." : "Could not start session knowledge check.")
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const submitAssessment = async () => {
    if (!attempt || submitting) return;
    setSubmitting(true);
    setError(null);
    const elapsedSeconds = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    try {
      const payload = {
        attemptId: attempt.attemptId,
        answers: attempt.questions.map((q) => ({
          questionId: q.id,
          selectedOptionKey: answers[q.id] || ""
        })),
        timeSpentSeconds: elapsedSeconds
      };
      const res = await apiClient.post<SubmitSessionAssessmentResponse>(
        `/api/curriculum/sessions/${sessionId}/assessment/submit`,
        payload
      );
      setResult(res.data);
      onAssessmentCompleted?.(res.data);
    } catch (err: any) {
      setError(
        getApiErrorMessage(
          err,
          isAr ? "حدث خطأ أثناء تصحيح اختبار الجلسة." : "Could not grade session assessment."
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  const feedbackByQ = new Map((result?.feedback || []).map((f) => [f.questionId, f]));
  const allAnswered =
    Boolean(attempt) && attempt!.questions.every((q) => Boolean(answers[q.id]));

  return (
    <Card id="session-knowledge-check" className="rounded-2xl border border-white/10 bg-zinc-950/90 shadow-lg scroll-mt-24">
      <CardHeader className="pb-4 border-b border-white/[0.07]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <Badge variant="outline" className="border-cyan-500/35 bg-cyan-500/10 text-cyan-300 text-xs">
                <ClipboardCheck className="h-3.5 w-3.5 me-1.5" />
                {isAr ? "اختبار معرفة الجلسة" : "Session Knowledge Check"}
              </Badge>
              <Badge variant="outline" className="text-xs border-white/10 text-zinc-300">
                {assessmentQuestionCount} {isAr ? "أسئلة" : "Q"} • {passPercentage}% {isAr ? "للنجاح" : "Pass"}
              </Badge>
              <Badge variant="outline" className="text-xs border-white/10 text-zinc-400">
                {mappedQuestionsCount} {isAr ? "في بنك الجلسة" : "in session pool"}
              </Badge>
            </div>
            <CardTitle className="text-lg sm:text-xl font-bold text-white mt-1">
              {isAr ? "تحقق من فهمك لفتح الجلسة التالية" : "Verify Mastery to Unlock the Next Session"}
            </CardTitle>
            <CardDescription className="text-zinc-400 mt-1">
              {isAr
                ? "أسئلة سحب عشوائية متجددة من بنك الجلسة دون تكرار للمحاولات الأخيرة."
                : "Fresh randomized questions drawn from this session's pool without repeating your last attempts."}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-5">
        {error && (
          <div className="flex items-start gap-2.5 rounded-lg border border-amber-500/40 bg-amber-950/20 p-3 text-sm text-amber-200">
            <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Launch Screen */}
        {!attempt && (
          <div className="flex flex-wrap items-center gap-3">
            <Button
              disabled={loading || (!sectionsComplete && !canPreview)}
              onClick={() => startAssessment(false)}
              className="bg-cyan-600 hover:bg-cyan-700 text-white"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 me-2 animate-spin" />
              ) : (
                <Play className="h-4 w-4 me-2" />
              )}
              {isAr ? "ابدأ اختبار الجلسة" : "Start Session Check"}
            </Button>

            {canPreview && (
              <Button
                variant="outline"
                disabled={loading}
                onClick={() => startAssessment(true)}
                className="border-emerald-500/40 text-emerald-300 hover:bg-emerald-950/30"
              >
                <ShieldCheck className="h-4 w-4 me-2" />
                {isAr ? "معاينة (وضع المشرف)" : "Preview (Admin)"}
              </Button>
            )}

            {!sectionsComplete && !canPreview && (
              <p className="text-xs text-muted-foreground">
                {isAr
                  ? "أكمل أقسام الجلسة المطلوبة أعلاه لفتح هذا الاختبار."
                  : "Complete every required section in this session to unlock the check."}
              </p>
            )}
          </div>
        )}

        {/* Active Assessment */}
        {attempt && (
          <div className="space-y-5">
            {result && (
              <div
                className={`rounded-xl border p-4 space-y-2 ${
                  result.passed
                    ? "border-emerald-500/40 bg-emerald-950/20"
                    : "border-destructive/40 bg-destructive/10"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {result.passed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-400" />
                  )}
                  <div>
                    <h3 className="text-base font-bold">
                      {result.passed
                        ? (isAr ? "ممتاز! تم اجتياز الجلسة" : "Session Check Passed!")
                        : (isAr ? "لم تصل لنسبة النجاح - حاول مرة أخرى" : "Not Passed Yet - Try Again")}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {isAr
                        ? `النتيجة: ${result.score} / ${result.maxScore} (${Math.round(result.percentage)}%) - المطلوب ${result.passThreshold}%`
                        : `Score: ${result.score} / ${result.maxScore} (${Math.round(result.percentage)}%) | Need ${result.passThreshold}%`}
                    </p>
                  </div>
                </div>

                {result.xpAwarded > 0 && (
                  <Badge variant="success" className="gap-1 text-xs">
                    <Sparkles className="h-3 w-3" />
                    +{result.xpAwarded} XP
                  </Badge>
                )}

                {result.passed && result.unlockedNextSessionId && (
                  <p className="text-xs text-emerald-300">
                    {isAr
                      ? "تم فتح الجلسة التالية تلقائياً."
                      : "The next session has been automatically unlocked."}
                  </p>
                )}
              </div>
            )}

            {attempt.questions.map((q, idx) => {
              const fb = feedbackByQ.get(q.id);
              return (
                <div key={q.id} className="rounded-xl border border-white/10 bg-background/40 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-cyan-400">
                      {isAr ? `السؤال ${idx + 1} من ${attempt.questions.length}` : `Question ${idx + 1} of ${attempt.questions.length}`}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="outline" className="text-[10px]">{q.topic}</Badge>
                      <Badge variant="outline" className="text-[10px]">{q.difficulty}</Badge>
                    </div>
                  </div>

                  <p className="text-sm font-medium leading-relaxed">
                    {pickLocalized(q.question, lang)}
                  </p>

                  {q.codeSnippet && (
                    <pre
                      dir="ltr"
                      className="rounded-lg bg-slate-950 border border-white/10 p-3 text-xs text-slate-200 overflow-x-auto font-mono text-left"
                    >
                      <code>{q.codeSnippet}</code>
                    </pre>
                  )}

                  <div className="grid grid-cols-1 gap-2">
                    {q.options.map((opt) => {
                      const chosen = answers[q.id] === opt.key;
                      const isCorrectOpt = fb && fb.correctOptionKey === opt.key;
                      const isWrongChosen = fb && chosen && !fb.isCorrect;

                      let cls = "border-white/10 bg-background/60 hover:border-cyan-500/40";
                      if (fb) {
                        if (isCorrectOpt) cls = "border-emerald-500/60 bg-emerald-950/30 text-emerald-100";
                        else if (isWrongChosen) cls = "border-destructive/60 bg-destructive/15 text-red-200";
                      } else if (chosen) {
                        cls = "border-cyan-500 bg-cyan-500/15 text-foreground";
                      }

                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={Boolean(result)}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                          className={`w-full rounded-lg border px-4 py-2.5 text-sm text-start transition-colors flex items-center justify-between gap-3 ${cls}`}
                        >
                          <span>{pickLocalized(opt.text, lang)}</span>
                          {fb && isCorrectOpt && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
                          {fb && isWrongChosen && <XCircle className="h-4 w-4 text-red-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {fb?.explanation && (
                    <div className="rounded-lg border border-white/10 bg-slate-900/60 p-3 text-xs text-slate-300">
                      <span className="font-semibold text-cyan-300 me-1">
                        {isAr ? "الشرح:" : "Explanation:"}
                      </span>
                      {pickLocalized(fb.explanation, lang)}
                    </div>
                  )}

                  {fb?.hint && !fb.isCorrect && (
                    <div className="rounded-lg border border-amber-500/20 bg-amber-950/15 p-3 text-xs text-amber-200">
                      <span className="font-semibold text-amber-300 me-1">
                        {isAr ? "تلميح:" : "Hint:"}
                      </span>
                      {pickLocalized(fb.hint, lang)}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              {!result ? (
                <Button
                  disabled={!allAnswered || submitting}
                  onClick={submitAssessment}
                  className="bg-cyan-600 hover:bg-cyan-700 text-white"
                >
                  {submitting && <Loader2 className="h-4 w-4 me-2 animate-spin" />}
                  {isAr ? "تسليم إجاباتي" : "Submit Answers"}
                </Button>
              ) : (
                <Button variant="outline" onClick={() => startAssessment(attempt.isPreview)}>
                  <RotateCcw className="h-4 w-4 me-2" />
                  {isAr ? "محاولة جديدة بأسئلة مختلفة" : "New Attempt with Different Questions"}
                </Button>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
