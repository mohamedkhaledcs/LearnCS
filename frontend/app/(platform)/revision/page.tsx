"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  RevisionService,
  type RevisionQueueResponseDto,
  type SubmitRevisionResponseDto
} from "@/lib/api/revision.service";
import { useI18n } from "@/lib/i18n/i18n-context";
import { pickLocalized } from "@/lib/i18n/platform-labels";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Clock,
  Flame,
  Loader2,
  RefreshCw,
  Sparkles,
  XCircle
} from "lucide-react";

export default function RevisionPage() {
  const { language } = useI18n();
  const isAr = language === "ar";
  const lang = isAr ? "ar" : "en";

  const [queue, setQueue] = useState<RevisionQueueResponseDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<SubmitRevisionResponseDto | null>(null);

  const loadQueue = useCallback(async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    setAnswers({});
    try {
      const data = await RevisionService.getQueue();
      setQueue(data);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          (isAr ? "تعذر تحميل قائمة المراجعة المتباعدة." : "Could not load spaced repetition queue.")
      );
    } finally {
      setLoading(false);
    }
  }, [isAr]);

  useEffect(() => {
    loadQueue();
  }, [loadQueue]);

  const handleSubmit = async () => {
    if (!queue || submitting) return;
    const payload = queue.questions
      .filter((q) => Boolean(answers[q.id]))
      .map((q) => ({ questionId: q.id, selectedOptionKey: answers[q.id] }));

    if (payload.length === 0) return;

    setSubmitting(true);
    try {
      const res = await RevisionService.submitAnswers(payload);
      setResult(res);
    } catch (err: any) {
      setError(err?.response?.data?.message || (isAr ? "حدث خطأ أثناء تصحيح المراجعة." : "Failed to submit revision."));
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8 p-4 md:p-8 max-w-6xl mx-auto" dir={isAr ? "rtl" : "ltr"}>
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300 mb-2">
            <Brain className="h-3.5 w-3.5" />
            {isAr ? "التكرار المتباعد وتثبيت المفاهيم" : "Spaced Repetition & Recall Engine"}
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            {isAr ? "المراجعة الذكية اليومية" : "Daily Smart Revision"}
          </h1>
          <p className="text-muted-foreground mt-1 max-w-2xl">
            {isAr
              ? "نرتب لك المفاهيم التي تحتاج تقوية أو مضى وقت على مراجعتها للحفاظ على إتقانك بمرور الوقت."
              : "Target concepts with decaying confidence or scores below 75% using active-recall prompts drawn from your curriculum."}
          </p>
        </div>
        <Button variant="outline" onClick={loadQueue} className="shrink-0">
          <RefreshCw className="h-4 w-4 me-2" />
          {isAr ? "توليد جولة جديدة" : "Refresh Recall Set"}
        </Button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Concept Mastery Decay Cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold flex items-center gap-2">
            <Clock className="h-5 w-5 text-amber-400" />
            {isAr ? "خريطة تثبيت المفاهيم" : "Concept Retention Status"}
          </h2>
          <Badge variant="outline" className="text-xs">
            {isAr ? `مفاهيم بحاجة مراجعة: ${queue?.dueCount || 0}` : `Due for Review: ${queue?.dueCount || 0}`}
          </Badge>
        </div>

        {(!queue?.dueConcepts || queue.dueConcepts.length === 0) ? (
          <Card className="border-white/10 bg-card/50">
            <CardContent className="p-5 text-sm text-muted-foreground">
              {isAr
                ? "لم يتم تسجيل تقييمات مفاهيم بعد. ابدأ بأي وحدة أو اختبر معلوماتك بالأسئلة التمهيدية أدناه!"
                : "No tracked concept mastery evaluations yet. Complete unit quizzes or try the warm-up recall deck below!"}
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {queue.dueConcepts.map((c) => (
              <Card
                key={c.conceptId}
                className={
                  c.isDue
                    ? "border-amber-500/30 bg-amber-950/10"
                    : "border-white/10 bg-card/50"
                }
              >
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[11px]">
                      {c.domain}
                    </Badge>
                    <Badge variant={c.isDue ? "warning" : "success"} className="text-[11px]">
                      {Math.round(c.masteryScore)}%
                    </Badge>
                  </div>
                  <CardTitle className="text-sm mt-2">{c.title}</CardTitle>
                  <CardDescription className="text-xs">
                    {c.isDue
                      ? isAr
                        ? `بحاجة لمراجعة (منذ ${c.daysSinceReview} يوم)`
                        : `Due for recall (${c.daysSinceReview}d ago)`
                      : isAr
                        ? "مستقر حالياً"
                        : "Retention healthy"}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  <Progress value={c.masteryScore} className="h-1.5" />
                  {c.suggestedUnitId && (
                    <Link
                      href={`/roadmap/unit/${c.suggestedUnitId}`}
                      className="inline-flex items-center text-xs text-indigo-400 hover:underline"
                    >
                      {isAr ? "فتح الوحدة للمراجعة" : "Open Suggested Unit"}
                      <ArrowRight className="h-3.5 w-3.5 ms-1 rtl:rotate-180" />
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Active Recall 5-Question Deck */}
      {queue && queue.questions.length > 0 && (
        <Card className="border-indigo-500/30 bg-neutral-950/80">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-indigo-400" />
                  {isAr ? "تحدي الاسترجاع النشط (5 أسئلة)" : "Active-Recall Drill (5 Questions)"}
                </CardTitle>
                <CardDescription>
                  {isAr
                    ? "أجب لتنشيط ذاكرتك وكسب +20 XP يومياً وتحديث درجة إتقان المفاهيم."
                    : "Answer to strengthen long-term retention and earn +20 daily revision XP."}
                </CardDescription>
              </div>
              {queue.reviewedTodayCount > 0 && (
                <Badge variant="success" className="gap-1">
                  <Flame className="h-3.5 w-3.5" />
                  {isAr ? "أتممت مراجعة اليوم" : "Daily Bonus Earned"}
                </Badge>
              )}
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {result && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-emerald-300">
                    {isAr
                      ? `النتيجة: ${result.score} / ${result.maxScore} (${result.percentage}%)`
                      : `Recall Score: ${result.score} / ${result.maxScore} (${result.percentage}%)`}
                  </h3>
                  <p className="text-xs text-emerald-200/80 mt-1">
                    {result.xpAwarded > 0
                      ? isAr
                        ? `تمت إضافة +${result.xpAwarded} XP إلى رصيدك! سلسلة أيامك: ${result.streakDays}`
                        : `Awarded +${result.xpAwarded} XP! Active streak: ${result.streakDays} days.`
                      : isAr
                        ? `تم تحديث سجل المراجعة بنجاح. سلسلة أيامك: ${result.streakDays}`
                        : `Revision recorded cleanly. Active streak: ${result.streakDays} days.`}
                  </p>
                </div>
                <Button onClick={loadQueue} variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 me-1.5" />
                  {isAr ? "جولة أخرى" : "Next Recall Round"}
                </Button>
              </div>
            )}

            {queue.questions.map((q, idx) => {
              const fb = result?.feedback.find((f) => f.questionId === q.id);
              return (
                <div key={q.id} className="rounded-xl border border-white/10 bg-slate-900/50 p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-indigo-400">
                      {isAr ? `سؤال ${idx + 1}` : `Question ${idx + 1}`} - {q.domain} / {q.subtopic}
                    </span>
                    <Badge variant="outline" className="text-[11px]">
                      {q.difficulty}
                    </Badge>
                  </div>

                  <p className="text-sm md:text-base font-medium text-white">
                    {pickLocalized(q.question, lang)}
                  </p>

                  {q.codeSnippet && (
                    <pre
                      dir="ltr"
                      className="rounded-lg bg-slate-950 border border-white/10 p-3 text-xs text-cyan-200 overflow-x-auto font-mono"
                    >
                      {q.codeSnippet}
                    </pre>
                  )}

                  <div className="space-y-2">
                    {q.options.map((opt) => {
                      const selected = answers[q.id] === opt.key;
                      const isCorrectChoice = fb && fb.correctOptionKey === opt.key;
                      const isWrongSelected = fb && selected && !fb.isCorrect;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          disabled={Boolean(result)}
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.key }))}
                          className={`w-full text-start rounded-lg border px-4 py-3 text-sm transition-colors flex items-center justify-between gap-3 ${
                            isCorrectChoice
                              ? "border-emerald-500/60 bg-emerald-950/30 text-emerald-200"
                              : isWrongSelected
                                ? "border-rose-500/60 bg-rose-950/30 text-rose-200"
                                : selected
                                  ? "border-indigo-500 bg-indigo-500/15 text-white"
                                  : "border-white/10 bg-neutral-950/60 text-neutral-300 hover:border-white/25"
                          }`}
                        >
                          <span>{pickLocalized(opt.text, lang)}</span>
                          {isCorrectChoice && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
                          {isWrongSelected && <XCircle className="h-4 w-4 text-rose-400 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>

                  {fb && (
                    <div className="rounded-lg border border-white/10 bg-black/40 p-3 text-xs text-slate-300">
                      <span className="font-semibold text-indigo-300">
                        {isAr ? "الشرح: " : "Explanation: "}
                      </span>
                      {pickLocalized(fb.explanation, lang)}
                    </div>
                  )}
                </div>
              );
            })}

            {!result && (
              <div className="flex justify-end">
                <Button
                  disabled={submitting || Object.keys(answers).length === 0}
                  onClick={handleSubmit}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-6"
                >
                  {submitting && <Loader2 className="h-4 w-4 me-2 animate-spin" />}
                  {isAr ? "تصحيح المراجعة وتثبيت النقاط" : "Submit Recall Check"}
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
