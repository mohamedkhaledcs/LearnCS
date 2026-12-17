"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  RevisionService,
  type RevisionQueueResponseDto,
  type SubmitRevisionResponseDto
} from "@/lib/api/revision.service";
import { getApiErrorMessage } from "@/lib/api/client";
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

  const isLockedForToday = Boolean(queue?.dailyLimitReached || result?.dailyLimitReached);
  const resetTimestamp = result?.nextAvailableAt || queue?.nextAvailableAt;
  const resetTimeLabel = resetTimestamp
    ? new Date(resetTimestamp).toLocaleString(isAr ? "ar-EG" : "en-US", {
        hour: "2-digit",
        minute: "2-digit",
        month: "short",
        day: "numeric",
        timeZoneName: "short"
      })
    : "00:00 UTC";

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
        getApiErrorMessage(
          err,
          isAr ? "تعذر تحميل قائمة المراجعة المتباعدة." : "Could not load spaced repetition queue."
        )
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
      setError(
        getApiErrorMessage(err, isAr ? "حدث خطأ أثناء تصحيح المراجعة." : "Failed to submit revision.")
      );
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
    <div className="space-y-8 max-w-6xl mx-auto pb-16" dir={isAr ? "rtl" : "ltr"}>
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-amber-500/25 bg-gradient-to-br from-slate-900/90 via-slate-950/95 to-amber-950/20 p-6 sm:p-8 shadow-2xl">
        <div className="pointer-events-none absolute -top-24 -end-16 h-64 w-64 rounded-full bg-amber-500/15 blur-3xl" />
        <div className="relative flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/15 px-3 py-1 text-xs font-semibold text-amber-300 mb-3">
              <Brain className="h-3.5 w-3.5" />
              {isAr ? "التكرار المتباعد وتثبيت المفاهيم" : "Spaced Repetition & Recall Engine"}
            </div>
            <h1 className="text-3xl md:text-4xl font-black tracking-tight text-white">
              {isAr ? "المراجعة الذكية اليومية" : "Daily Smart Revision"}
            </h1>
            <p className="text-slate-300/80 mt-2 max-w-2xl text-sm md:text-base">
              {isAr
                ? "نرتب لك المفاهيم التي تحتاج تقوية أو مضى وقت على مراجعتها للحفاظ على إتقانك بمرور الوقت."
                : "Target concepts with decaying confidence or scores below 75% using active-recall prompts drawn from your curriculum."}
            </p>
          </div>
          <Button
            variant="outline"
            disabled={isLockedForToday || submitting}
            onClick={loadQueue}
            className="shrink-0 border-white/15 bg-white/5 hover:bg-white/10 text-white disabled:opacity-50"
          >
            <RefreshCw className="h-4 w-4 me-2" />
            {isLockedForToday
              ? (isAr ? "تمت مراجعة اليوم" : "Completed Today (1/1)")
              : (isAr ? "توليد جولة جديدة" : "Refresh Recall Set")}
          </Button>
        </div>
      </section>

      {isLockedForToday && !result && (
        <Card className="border-emerald-500/30 bg-emerald-950/15">
          <CardContent className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 text-emerald-300 font-semibold text-sm">
                <CheckCircle2 className="h-4 w-4" />
                {isAr ? "أتممت المراجعة اليومية لهذا اليوم" : "Daily Smart Revision Completed for Today"}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
                {isAr
                  ? `لضمان منافسة عادلة في نقاط الخبرة (XP) وسلسلة الأيام، تتاح جلسة مراجعة ذكية واحدة كل يوم بتوقيت UTC. المراجعة القادمة متاحة في: ${resetTimeLabel}`
                  : `To keep XP progression and daily streaks fair, Daily Revision is limited to 1 completed round per UTC day. Your next recall deck unlocks on ${resetTimeLabel}.`}
              </p>
            </div>
            <Button asChild variant="outline" size="sm" className="shrink-0 border-emerald-500/35 text-emerald-200 hover:bg-emerald-950/40">
              <Link href="/roadmap">
                {isAr ? "واصل في خريطة التعلم" : "Continue Learning Roadmap"}
                <ArrowRight className="h-3.5 w-3.5 ms-1.5 rtl:rotate-180" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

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
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {queue.dueConcepts.map((c) => (
              <Card
                key={c.conceptId}
                className={`group relative overflow-hidden rounded-2xl backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 ${
                  c.isDue
                    ? "border-amber-500/30 bg-amber-950/15 hover:border-amber-400/50 hover:shadow-[0_12px_32px_rgba(245,158,11,0.12)]"
                    : "border-emerald-500/20 bg-slate-900/65 hover:border-emerald-400/40"
                }`}
              >
                <div
                  className={`pointer-events-none absolute -top-10 -end-10 h-28 w-28 rounded-full blur-2xl opacity-70 group-hover:opacity-100 transition-opacity ${
                    c.isDue ? "bg-amber-500/20" : "bg-emerald-500/15"
                  }`}
                />
                <CardHeader className="relative pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[11px] bg-black/25 border-white/15">
                      {c.domain}
                    </Badge>
                    <Badge variant={c.isDue ? "warning" : "success"} className="text-[11px] tabular-nums">
                      {Math.round(c.masteryScore)}%
                    </Badge>
                  </div>
                  <CardTitle className="text-sm font-bold text-white mt-2">{c.title}</CardTitle>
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
                <CardContent className="relative space-y-2.5">
                  <Progress value={c.masteryScore} className="h-1.5" />
                  {c.suggestedUnitId && (
                    <Link
                      href={`/roadmap/unit/${c.suggestedUnitId}`}
                      className="inline-flex items-center text-xs font-medium text-indigo-300 hover:text-indigo-200 hover:underline"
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
        <Card className="relative overflow-hidden rounded-3xl border-indigo-500/30 bg-slate-950/90 shadow-2xl">
          <div className="pointer-events-none absolute -top-24 -end-20 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
          <CardHeader className="relative border-b border-white/10 pb-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <CardTitle className="text-xl flex items-center gap-2 text-white">
                  <Sparkles className="h-5 w-5 text-indigo-400" />
                  {isAr ? "تحدي الاسترجاع النشط (5 أسئلة)" : "Active-Recall Drill (5 Questions)"}
                </CardTitle>
                <CardDescription className="mt-1">
                  {isAr
                    ? "أجب لتنشيط ذاكرتك وكسب +20 XP يومياً وتحديث درجة إتقان المفاهيم."
                    : "Answer to strengthen long-term retention and earn +20 daily revision XP."}
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs tabular-nums border-white/15 bg-white/5 text-slate-300">
                  {Object.keys(answers).length} / {queue.questions.length}
                </Badge>
                {queue.reviewedTodayCount > 0 && (
                  <Badge variant="success" className="gap-1">
                    <Flame className="h-3.5 w-3.5" />
                    {isAr ? "أتممت مراجعة اليوم" : "Daily Bonus Earned"}
                  </Badge>
                )}
              </div>
            </div>
          </CardHeader>

          <CardContent className="relative space-y-6 pt-6">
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
                        ? `تمت إضافة +${result.xpAwarded} XP إلى رصيدك! سلسلة أيامك: ${result.streakDays}. تفتح المراجعة القادمة: ${resetTimeLabel}`
                        : `Awarded +${result.xpAwarded} XP! Active streak: ${result.streakDays} days. Next revision unlocks: ${resetTimeLabel}`
                      : isAr
                        ? `تم تسجيل جولة اليوم بنجاح (مرة واحدة يومياً). تفتح المراجعة القادمة: ${resetTimeLabel}`
                        : `Today's revision round recorded cleanly (1/day UTC cap). Next revision unlocks: ${resetTimeLabel}`}
                  </p>
                </div>
                <Button asChild variant="outline" size="sm">
                  <Link href="/roadmap">
                    {isAr ? "العودة للمنهج" : "Back to Roadmap"}
                    <ArrowRight className="h-4 w-4 ms-1.5 rtl:rotate-180" />
                  </Link>
                </Button>
              </div>
            )}

            {queue.questions.map((q, idx) => {
              const fb = result?.feedback.find((f) => f.questionId === q.id);
              return (
                <div key={q.id} className="rounded-2xl border border-white/10 bg-slate-900/55 p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-indigo-300">
                      {isAr ? `سؤال ${idx + 1}` : `Question ${idx + 1}`} - {q.domain} / {q.subtopic}
                    </span>
                    <Badge variant="outline" className="text-[11px] bg-black/30 border-white/15">
                      {q.difficulty}
                    </Badge>
                  </div>

                  <p className="text-sm md:text-base font-semibold text-white leading-relaxed">
                    {pickLocalized(q.question, lang)}
                  </p>

                  {q.codeSnippet && (
                    <pre
                      dir="ltr"
                      className="rounded-xl bg-slate-950 border border-white/10 p-3.5 text-xs text-cyan-200 overflow-x-auto font-mono"
                    >
                      {q.codeSnippet}
                    </pre>
                  )}

                  <div className="space-y-2.5">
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
                          className={`w-full text-start rounded-xl border px-4 py-3 text-sm transition-all flex items-center justify-between gap-3 ${
                            isCorrectChoice
                              ? "border-emerald-500/60 bg-emerald-950/35 text-emerald-100 shadow-sm"
                              : isWrongSelected
                                ? "border-rose-500/60 bg-rose-950/35 text-rose-100"
                                : selected
                                  ? "border-indigo-500 bg-indigo-500/15 text-white shadow-[0_0_20px_rgba(99,102,241,0.16)]"
                                  : "border-white/10 bg-neutral-950/70 text-neutral-300 hover:border-indigo-500/35 hover:bg-neutral-900"
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`h-6 w-6 rounded-lg text-[11px] font-bold flex items-center justify-center shrink-0 border ${
                                isCorrectChoice
                                  ? "border-emerald-400 bg-emerald-500/20 text-emerald-200"
                                  : isWrongSelected
                                    ? "border-rose-400 bg-rose-500/20 text-rose-200"
                                    : selected
                                      ? "border-indigo-400 bg-indigo-500 text-white"
                                      : "border-white/15 bg-white/5 text-neutral-400"
                              }`}
                            >
                              {opt.key}
                            </span>
                            <span>{pickLocalized(opt.text, lang)}</span>
                          </div>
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
