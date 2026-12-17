"use client";

import React, { useEffect, useMemo, useState } from "react";
import { getApiErrorMessage } from "@/lib/api/client";
import { pickLocalized } from "@/lib/i18n/platform-labels";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  Loader2,
  RotateCcw,
  RefreshCw,
  Sparkles,
  Layers
} from "lucide-react";

export interface SectionQuestionPublic {
  id: string;
  question: { en: string; ar: string };
  codeSnippet?: string | null;
  codeLanguage?: string | null;
  options: { id: string; text: { en: string; ar: string } }[];
}

export interface SectionQuestionFeedback {
  questionId: string;
  selectedOptionId?: string | null;
  correctOptionId?: string | null;
  isCorrect: boolean;
  explanation?: { en?: string; ar?: string } | null;
}

interface SectionQuestionsProps {
  sectionId: string;
  questions: SectionQuestionPublic[];
  checkpointPool?: SectionQuestionPublic[];
  lang: "en" | "ar";
  alreadyPassed?: boolean;
  onVerifyAnswers: (
    sectionId: string,
    answers: Record<string, string>
  ) => Promise<{
    completed: boolean;
    checkpointPassed: boolean;
    scorePercentage?: number;
    feedback?: SectionQuestionFeedback[];
    message?: string;
  }>;
}

export function SectionQuestions({
  sectionId,
  questions,
  checkpointPool = [],
  lang,
  alreadyPassed = false,
  onVerifyAnswers
}: SectionQuestionsProps) {
  const isAr = lang === "ar";
  const mergedPool = useMemo(() => {
    const map = new Map<string, SectionQuestionPublic>();
    for (const q of [...questions, ...checkpointPool]) {
      if (q && q.id && !map.has(q.id)) {
        map.set(q.id, q);
      }
    }
    return Array.from(map.values());
  }, [questions, checkpointPool]);

  const [activeQuestions, setActiveQuestions] = useState<SectionQuestionPublic[]>(() =>
    questions.length > 0 ? questions : mergedPool.slice(0, 1)
  );
  const [usedIds, setUsedIds] = useState<string[]>(() =>
    (questions.length > 0 ? questions : mergedPool.slice(0, 1)).map((q) => q.id)
  );
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedbackMap, setFeedbackMap] = useState<Record<string, SectionQuestionFeedback>>({});
  const [passed, setPassed] = useState(alreadyPassed);
  const [serverMsg, setServerMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const initial = questions.length > 0 ? questions : mergedPool.slice(0, 1);
    setActiveQuestions(initial);
    setUsedIds(initial.map((q) => q.id));
    setSelected({});
    setFeedbackMap({});
    setServerMsg(null);
    setError(null);
    setPassed(alreadyPassed);
  }, [sectionId, alreadyPassed, questions, mergedPool]);

  if (!activeQuestions || activeQuestions.length === 0) return null;

  const allSelected = activeQuestions.every((q) => Boolean(selected[q.id]));
  const hasWrongFeedback = Object.values(feedbackMap).some((fb) => !fb.isCorrect);
  const canSwapQuestion = mergedPool.length > activeQuestions.length && !passed;

  const handleSwapQuestion = () => {
    if (mergedPool.length <= 1 || submitting) return;
    const currentSet = new Set(activeQuestions.map((q) => q.id));
    const unseen = mergedPool.filter((q) => !usedIds.includes(q.id) && !currentSet.has(q.id));
    const candidates = unseen.length > 0 ? unseen : mergedPool.filter((q) => !currentSet.has(q.id));
    if (candidates.length === 0) return;

    const picked = candidates[Math.floor(Math.random() * candidates.length)];
    const nextUsed = unseen.length > 0 ? [...usedIds, picked.id] : [picked.id];
    setActiveQuestions([picked]);
    setUsedIds(nextUsed);
    setSelected({});
    setFeedbackMap({});
    setServerMsg(null);
    setError(null);
  };

  const handleSubmit = async () => {
    if (!allSelected || submitting) return;
    setSubmitting(true);
    setError(null);
    setServerMsg(null);
    try {
      const payload: Record<string, string> = {};
      for (const q of activeQuestions) {
        if (selected[q.id]) payload[q.id] = selected[q.id];
      }
      const res = await onVerifyAnswers(sectionId, payload);
      const map: Record<string, SectionQuestionFeedback> = {};
      for (const f of res.feedback || []) {
        map[f.questionId] = f;
      }
      setFeedbackMap(map);
      setPassed(Boolean(res.checkpointPassed));
      if (res.message) setServerMsg(res.message);
    } catch (err: any) {
      setError(
        getApiErrorMessage(
          err,
          isAr ? "حدث خطأ أثناء التحقق من الإجابات." : "Could not verify checkpoint answers."
        )
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSelected({});
    setFeedbackMap({});
    setServerMsg(null);
    setError(null);
  };

  const containerTone = passed
    ? "border-2 border-emerald-500/50 bg-emerald-950/15 shadow-lg shadow-emerald-950/20"
    : hasWrongFeedback
      ? "border-2 border-rose-500/55 bg-rose-950/15 shadow-lg shadow-rose-950/20"
      : "border-2 border-indigo-500/40 bg-slate-950/85 shadow-lg shadow-indigo-950/20";

  return (
    <div className={`mt-6 rounded-2xl p-5 sm:p-6 space-y-5 transition-all duration-300 ${containerTone}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span
            className={`h-8 w-8 rounded-lg border flex items-center justify-center shrink-0 ${
              passed
                ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                : hasWrongFeedback
                  ? "border-rose-400/40 bg-rose-500/15 text-rose-300"
                  : "border-indigo-400/40 bg-indigo-500/15 text-indigo-300"
            }`}
          >
            <HelpCircle className="h-4 w-4" />
          </span>
          <div>
            <p className="font-bold text-sm text-white">
              {isAr ? "تحقق الفهم لفتح الخطوة التالية" : "Topic Checkpoint (Required for Next Step)"}
            </p>
            <p className="text-[11px] text-slate-400">
              {passed
                ? isAr
                  ? "أحسنت! تم اجتياز التحقق وفتح زر الخطوة التالية."
                  : "Solved cleanly! Next Step is now unlocked below."
                : isAr
                  ? "أجب بشكل صحيح للمتابعة، أو بدّل لسؤال آخر على نفس الشرح."
                  : "Answer correctly to unlock Next Step, or refresh for another question on this topic."}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mergedPool.length > 1 && (
            <Badge variant="outline" className="gap-1 border-cyan-400/35 bg-cyan-500/10 text-cyan-200 text-[11px]">
              <Layers className="h-3 w-3" />
              {isAr ? `بنك الدرس: ${mergedPool.length} أسئلة` : `${mergedPool.length} Qs Topic Pool`}
            </Badge>
          )}
          {canSwapQuestion && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={submitting}
              onClick={handleSwapQuestion}
              className="h-7 px-2.5 text-xs border-cyan-400/40 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20 hover:border-cyan-400"
            >
              <RefreshCw className="h-3 w-3 me-1.5" />
              {isAr ? "تحديث السؤال" : "Refresh Question"}
            </Button>
          )}
          {passed && (
            <Badge variant="success" className="gap-1 px-2.5 py-0.5">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {isAr ? "تم الاجتياز" : "Checkpoint Passed"}
            </Badge>
          )}
        </div>
      </div>

      <div className="space-y-5">
        {activeQuestions.map((q, qIdx) => {
          const fb = feedbackMap[q.id];
          return (
            <div key={q.id} className="space-y-3.5">
              <p className="text-sm sm:text-[15px] font-semibold text-white leading-relaxed">
                {activeQuestions.length > 1 ? `${qIdx + 1}. ` : ""}
                {pickLocalized(q.question, lang)}
              </p>

              {q.codeSnippet && (
                <pre
                  dir="ltr"
                  className="rounded-xl bg-black/75 border border-white/15 p-3.5 text-xs font-mono text-cyan-200 overflow-x-auto text-left leading-relaxed whitespace-pre"
                >
                  <code>{q.codeSnippet}</code>
                </pre>
              )}

              <div className="grid grid-cols-1 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isChosen = selected[q.id] === opt.id;
                  const isRightOption = Boolean(fb?.isCorrect && (fb.correctOptionId === opt.id || isChosen));
                  const isWrongChosen = Boolean(fb && !fb.isCorrect && isChosen);
                  const letter = String.fromCharCode(65 + optIdx);

                  let styleClass =
                    "border-2 border-white/12 bg-white/[0.03] text-slate-200 hover:border-indigo-400/60 hover:bg-indigo-500/10";
                  let badgeClass = "border-white/20 bg-white/5 text-slate-300";

                  if (isRightOption) {
                    styleClass = "border-2 border-emerald-400 bg-emerald-500/15 text-emerald-50 shadow-sm";
                    badgeClass = "border-emerald-400 bg-emerald-500 text-slate-950 font-bold";
                  } else if (isWrongChosen) {
                    styleClass = "border-2 border-rose-400 bg-rose-500/15 text-rose-50";
                    badgeClass = "border-rose-400 bg-rose-500 text-white font-bold";
                  } else if (isChosen) {
                    styleClass = "border-2 border-indigo-400 bg-indigo-500/20 text-white shadow-sm";
                    badgeClass = "border-indigo-400 bg-indigo-500 text-white font-bold";
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={submitting || passed}
                      onClick={() => {
                        setSelected((prev) => ({ ...prev, [q.id]: opt.id }));
                        if (fb && !fb.isCorrect) {
                          setFeedbackMap({});
                          setServerMsg(null);
                        }
                      }}
                      className={`w-full rounded-xl px-4 py-3 text-sm text-start transition-all flex items-center justify-between gap-3 ${styleClass}`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`mt-0.5 h-6 w-6 rounded-md border text-xs flex items-center justify-center shrink-0 transition-colors ${badgeClass}`}
                        >
                          {letter}
                        </span>
                        <span className="leading-relaxed">{pickLocalized(opt.text, lang)}</span>
                      </div>
                      {isRightOption && <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />}
                      {isWrongChosen && <XCircle className="h-4 w-4 text-rose-300 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {fb?.explanation && (pickLocalized(fb.explanation, lang) || "").trim().length > 0 && (
                <div
                  className={`rounded-xl border-2 p-3.5 text-xs sm:text-sm leading-relaxed ${
                    fb.isCorrect
                      ? "border-emerald-500/45 bg-emerald-950/30 text-emerald-100"
                      : "border-amber-500/45 bg-amber-950/25 text-amber-100"
                  }`}
                >
                  <span className="font-bold me-1.5 inline-flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5" />
                    {fb.isCorrect
                      ? isAr
                        ? "إجابة دقيقة:"
                        : "Why this is right:"
                      : isAr
                        ? "تلميح للتصحيح:"
                        : "Helpful Hint:"}
                  </span>
                  {pickLocalized(fb.explanation, lang)}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {error && <p className="text-xs font-medium text-rose-300">{error}</p>}
      {serverMsg && !passed && (
        <p className="text-xs font-medium text-amber-300">{serverMsg}</p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        {!passed && (
          <Button
            size="sm"
            disabled={!allSelected || submitting}
            onClick={handleSubmit}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold border border-indigo-400/30 shadow-md"
          >
            {submitting && <Loader2 className="h-3.5 w-3.5 me-2 animate-spin" />}
            {isAr ? "تحقق من الإجابة وأكمل القسم" : "Check Answer & Unlock Next"}
          </Button>
        )}

        {hasWrongFeedback && !passed && (
          <>
            <Button
              size="sm"
              variant="outline"
              onClick={handleReset}
              className="border-white/20 hover:bg-white/10"
            >
              <RotateCcw className="h-3.5 w-3.5 me-1.5" />
              {isAr ? "حاول مجدداً" : "Try Same Question"}
            </Button>

            {canSwapQuestion && (
              <Button
                size="sm"
                variant="outline"
                onClick={handleSwapQuestion}
                className="border-cyan-400/50 bg-cyan-500/15 text-cyan-100 hover:bg-cyan-500/25"
              >
                <RefreshCw className="h-3.5 w-3.5 me-1.5" />
                {isAr ? "سؤال جديد على نفس الشرح" : "Refresh New Topic Question"}
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
