"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/i18n-context";
import {
  DIFFICULTY_LABELS,
  SECTION_TYPE_LABELS,
  pickLocalized
} from "@/lib/i18n/platform-labels";
import { InteractiveRegistry } from "@/components/curriculum/interactive-registry";
import { InteractiveCodePlayground } from "@/components/curriculum/interactive-code-playground";
import {
  SectionQuestions,
  type SectionQuestionFeedback,
  type SectionQuestionPublic
} from "@/components/curriculum/section-questions";
import { UnitQuiz } from "@/components/curriculum/unit-quiz";
import { SessionKnowledgeCheck } from "@/components/curriculum/session-knowledge-check";
import { UnitAiTutor } from "@/components/curriculum/unit-ai-tutor";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Code2,
  ExternalLink,
  Layers,
  Lock,
  Share2,
  Sparkles,
  Loader2,
  AlertCircle,
  AlertTriangle,
  FlaskConical,
  Lightbulb,
  ListChecks
} from "lucide-react";

/* ---------- DTO Interfaces ---------- */

interface UnitSectionDto {
  id: string;
  sessionId?: string | null;
  type: string;
  title: { en: string; ar: string };
  content: { en: string; ar: string };
  displayOrder: number;
  isRequired: boolean;
  isLocked?: boolean;
  codeSnippet?: string | null;
  codeLanguage?: string | null;
  codeExplanation?: { en: string; ar: string } | null;
  expectedOutput?: string | null;
  interactiveModuleId?: string | null;
  inlineQuestions: SectionQuestionPublic[];
  checkpointPool?: SectionQuestionPublic[];
  isCompleted: boolean;
  checkpointPassed: boolean;
}

interface SessionDto {
  id: string;
  unitId: string;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  objectives: { en: string[]; ar: string[] };
  displayOrder: number;
  estimatedMinutes: number;
  requiresAssessment: boolean;
  assessmentQuestionCount: number;
  passPercentage: number;
  mappedQuestionsCount: number;
  externalReferences?: any[];
  isUnlocked: boolean;
  isCompleted: boolean;
  assessmentPassed: boolean;
  bestScorePercentage: number;
  attemptsCount: number;
  lastSectionId?: string | null;
  sections: UnitSectionDto[];
}

interface AppearsInPathDto {
  pathId: string;
  title: { en: string; ar: string };
  moduleId: string;
  moduleTitle: { en: string; ar: string };
}

interface UnitDetailsDto {
  id: string;
  conceptId: string;
  concept?: {
    id: string;
    title: { en: string; ar: string };
    description: { en: string; ar: string };
    domain: string;
  } | null;
  title: { en: string; ar: string };
  description: { en: string; ar: string };
  difficulty: string;
  estimatedMinutes: number;
  version: number;
  isFreeTier: boolean;
  hasSubscriptionAccess?: boolean;
  isSubscriptionLocked?: boolean;
  isSequentialLocked?: boolean;
  requiredPreviousUnitId?: string | null;
  sequentialBlockCode?: string | null;
  currentPlanId?: string;
  quizPassPercentage: number;
  quizQuestionCount: number;
  hasQuizPool: boolean;
  mappedQuestionsCount: number;
  tags: string[];
  interactiveModuleIds: string[];
  externalReferences?: {
    title?: string;
    url?: string;
    type?: string;
    source?: string;
    category?: string;
    language?: string;
    description?: { en?: string; ar?: string } | string;
  }[];
  objectives: { en: string[]; ar: string[] };
  appearsInPaths: AppearsInPathDto[];
  isCompleted: boolean;
  status: string;
  masteryScore: number;
  lastSectionId?: string | null;
  isUnlocked: boolean;
  missingPrerequisites: string[];
  sessions: SessionDto[];
  sections: UnitSectionDto[];
  recentQuizAttempts: {
    id: string;
    score: number;
    maxScore: number;
    percentage: number;
    passed: boolean;
    completedAt: string;
  }[];
}

function UnitProgressRing({ percent }: { percent: number }) {
  const size = 84;
  const stroke = 6.5;
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circ - (clamped / 100) * circ;

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={clamped >= 100 ? "#10b981" : "#818cf8"}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute text-base font-black text-white tabular-nums">{Math.round(clamped)}%</span>
    </div>
  );
}

/* ---------- Main Page Component ---------- */

export default function UnitLearningPage() {
  const params = useParams();
  const searchParams = useSearchParams();
  const unitId = String(params?.unitId || "");
  const pathId = searchParams?.get("path") || undefined;
  const requestedSessionId = searchParams?.get("session") || undefined;

  const { user } = useAuth();
  const { language: lang } = useI18n();
  const isAr = lang === "ar";

  const [unit, setUnit] = useState<UnitDetailsDto | null>(null);
  const [activeSessionIdx, setActiveSessionIdx] = useState(0);
  const [activeSecIdx, setActiveSecIdx] = useState(0);
  const [loading, setLoading] = useState(true);
  const [markingSection, setMarkingSection] = useState<string | null>(null);
  const [lockedNotice, setLockedNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const restoredRef = useRef<string | null>(null);

  const canPreview = Boolean(
    user?.roles?.some((r) => ["SuperAdmin", "Admin", "ContentManager"].includes(r))
  );

  const hasSessions = Boolean(unit && unit.sessions && unit.sessions.length > 0);

  const fetchUnit = useCallback(async () => {
    if (!unitId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await apiClient.get<UnitDetailsDto>(`/api/curriculum/units/${unitId}`);
      setUnit(res.data);
      if (restoredRef.current !== res.data.id) {
        restoredRef.current = res.data.id;
        setLockedNotice(null);
        if (res.data.sessions && res.data.sessions.length > 0) {
          let foundSessIdx = 0;
          let foundSecIdx = 0;

          if (requestedSessionId) {
            const reqIdx = res.data.sessions.findIndex(
              (s) => s.id.toLowerCase() === requestedSessionId.trim().toLowerCase()
            );
            if (reqIdx >= 0) {
              if (res.data.sessions[reqIdx].isUnlocked) {
                foundSessIdx = reqIdx;
              } else {
                setLockedNotice(
                  isAr
                    ? "هذه الجلسة مقفلة حالياً: يجب إتمام الجلسة السابقة واجتياز اختبارها أولاً."
                    : "Requested session is locked: complete the previous session and pass its knowledge check first."
                );
              }
            }
          } else if (res.data.lastSectionId) {
            for (let si = 0; si < res.data.sessions.length; si++) {
              if (!res.data.sessions[si].isUnlocked) continue;
              const secIdx = res.data.sessions[si].sections.findIndex((s) => s.id === res.data.lastSectionId);
              if (secIdx >= 0) {
                foundSessIdx = si;
                foundSecIdx = secIdx;
                break;
              }
            }
          }
          setActiveSessionIdx(foundSessIdx);
          setActiveSecIdx(foundSecIdx);
        } else if (res.data.lastSectionId && res.data.sections.length > 0) {
          const idx = res.data.sections.findIndex((s) => s.id === res.data.lastSectionId);
          setActiveSecIdx(idx >= 0 ? idx : 0);
        }
      }
    } catch (err: any) {
      setError(
        getApiErrorMessage(err, isAr ? "تعذر تحميل محتوى الوحدة التعليمية." : "Could not load learning unit details.")
      );
    } finally {
      setLoading(false);
    }
  }, [unitId, requestedSessionId, isAr]);

  useEffect(() => {
    fetchUnit();
  }, [fetchUnit]);

  const selectSection = useCallback(
    (sessIdx: number, secIdx: number) => {
      if (!unit) return;
      setActiveSessionIdx(sessIdx);
      setActiveSecIdx(secIdx);
      const sessions = unit.sessions;
      if (sessions && sessions[sessIdx]) {
        const targetSec = sessions[sessIdx].sections[secIdx];
        if (user && targetSec?.id) {
          apiClient.post(`/api/curriculum/units/${unit.id}/visit`, { sectionId: targetSec.id }).catch(() => {});
        }
      }
    },
    [unit, user]
  );

  const selectFlatSection = useCallback(
    (secIdx: number) => {
      if (!unit || unit.sections.length === 0) return;
      const clamped = Math.max(0, Math.min(unit.sections.length - 1, secIdx));
      setActiveSecIdx(clamped);
      const targetSec = unit.sections[clamped];
      if (user && targetSec?.id) {
        apiClient.post(`/api/curriculum/units/${unit.id}/visit`, { sectionId: targetSec.id }).catch(() => {});
      }
    },
    [unit, user]
  );

  const handleCompleteSection = async (sectionId: string, answers?: Record<string, string>) => {
    setMarkingSection(sectionId);
    try {
      const res = await apiClient.post<{
        sectionId: string;
        unitId: string;
        completed: boolean;
        checkpointPassed: boolean;
        scorePercentage?: number;
        message?: string;
        feedback?: SectionQuestionFeedback[];
      }>(`/api/curriculum/sections/${sectionId}/complete`, {
        answers: answers || null,
        timeSpentSeconds: 90
      });

      setUnit((prev) => {
        if (!prev) return prev;
        const updateSections = (sections: UnitSectionDto[]) =>
          sections.map((s) =>
            s.id === sectionId
              ? { ...s, isCompleted: res.data.completed, checkpointPassed: res.data.checkpointPassed }
              : s
          );
        return {
          ...prev,
          sections: updateSections(prev.sections),
          sessions: prev.sessions.map((sess) => ({
            ...sess,
            sections: updateSections(sess.sections)
          }))
        };
      });
      return res.data;
    } finally {
      setMarkingSection(null);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (error || !unit) {
    return (
      <div className="p-8 max-w-3xl mx-auto space-y-4" dir={isAr ? "rtl" : "ltr"}>
        <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-5 text-sm text-destructive flex items-center gap-3">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error || (isAr ? "الوحدة غير موجودة." : "Learning unit not found.")}</span>
        </div>
        <Button asChild variant="outline">
          <Link href="/roadmap">{isAr ? "العودة لخريطة التعلم" : "Back to Roadmap"}</Link>
        </Button>
      </div>
    );
  }

  const diffLabel = DIFFICULTY_LABELS[unit.difficulty] || { en: unit.difficulty, ar: unit.difficulty };
  const objectiveItems = isAr ? unit.objectives.ar : unit.objectives.en;

  const allSections = hasSessions ? unit.sessions.flatMap((s) => s.sections) : unit.sections;
  const totalSections = allSections.length;
  const completedSections = allSections.filter((s) => s.isCompleted).length;
  const secProgress = totalSections > 0 ? Math.round((completedSections / totalSections) * 100) : 0;

  const completedRequiredCount = allSections.filter((s) => s.isRequired && s.isCompleted).length;
  const totalRequiredCount = allSections.filter((s) => s.isRequired).length;
  const allRequiredSectionsComplete = totalRequiredCount > 0 && completedRequiredCount === totalRequiredCount;

  const allSessionsPassed =
    hasSessions && unit.sessions.every((s) => s.isCompleted && (!s.requiresAssessment || s.assessmentPassed));

  return (
    <div className="space-y-8 max-w-7xl mx-auto" dir={isAr ? "rtl" : "ltr"}>
      {/* Clean Architectural Unit Header */}
      <div className="rounded-2xl border border-white/10 bg-zinc-950/90 p-6 md:p-7 shadow-xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button asChild variant="ghost" size="sm" className="px-2 text-zinc-300 hover:text-white hover:bg-white/[0.06]">
            <Link href={pathId ? `/roadmap?path=${pathId}` : "/roadmap"}>
              <ArrowLeft className="h-4 w-4 me-1.5 rtl:rotate-180" />
              {isAr ? "العودة إلى خريطة التعلم" : "Back to Roadmap"}
            </Link>
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            {unit.concept && (
              <Badge variant="outline" className="text-xs bg-white/[0.03] border-white/10 text-zinc-300">
                {unit.concept.domain}
              </Badge>
            )}
            <Badge variant="secondary" className="text-xs">
              {isAr ? diffLabel.ar : diffLabel.en}
            </Badge>
            <Badge variant="outline" className="text-xs gap-1 bg-white/[0.03] border-white/10">
              <Clock className="h-3 w-3 text-cyan-300" />
              {unit.estimatedMinutes} {isAr ? "د" : "min"}
            </Badge>
            {hasSessions && (
              <Badge variant="outline" className="text-xs bg-indigo-500/10 border-indigo-400/30 text-indigo-300">
                {unit.sessions.length} {isAr ? "جلسات" : "Sessions"}
              </Badge>
            )}
            {canPreview && !unit.isFreeTier && (
              <Badge variant="outline" className="text-xs border-indigo-500/40 text-indigo-300">
                {isAr ? "معاينة إدارية" : "Admin Review Access"}
              </Badge>
            )}
            {unit.isCompleted && (
              <Badge variant="success" className="gap-1">
                <CheckCircle2 className="h-3 w-3" />
                {isAr ? "مكتملة ومتقنة" : "Mastered"}
              </Badge>
            )}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              {pickLocalized(unit.title, lang)}
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              {pickLocalized(unit.description, lang)}
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-zinc-900/60 p-4 shrink-0 self-start lg:self-center">
            <UnitProgressRing percent={secProgress} />
            <div className="space-y-0.5 text-xs">
              <p className="uppercase tracking-wider text-zinc-400 font-semibold">
                {isAr ? "تقدّم الوحدة" : "Unit Progress"}
              </p>
              <p className="text-sm font-bold text-white tabular-nums">
                {completedSections} / {totalSections} {isAr ? "فصول" : "chapters"}
              </p>
              {hasSessions && (
                <p className="text-zinc-400 tabular-nums">
                  {unit.sessions.filter((s) => s.isCompleted).length} / {unit.sessions.length}{" "}
                  {isAr ? "جلسات مكتملة" : "sessions complete"}
                </p>
              )}
              {unit.masteryScore > 0 && (
                <p className="text-emerald-400 font-semibold">
                  {isAr ? `أعلى درجة: ${Math.round(unit.masteryScore)}%` : `Best Mastery: ${Math.round(unit.masteryScore)}%`}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Unit Objectives Banner */}
        {objectiveItems.length > 0 && (
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300 mb-2 flex items-center gap-1.5">
              <ListChecks className="h-3.5 w-3.5" />
              {isAr ? "ستخرج من هذه الوحدة متقناً لـ:" : "What You Will Master in This Unit"}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {objectiveItems.map((obj, i) => (
                <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200">
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Subscription Gate */}
      {unit.isSubscriptionLocked && (
        <div className="rounded-2xl border border-indigo-500/40 bg-indigo-950/25 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm font-semibold text-indigo-200">
              <Lock className="h-4 w-4 text-indigo-400" />
              {isAr
                ? "هذه الوحدة تتطلب اشتراكاً مدفوعاً مفعلاً لإكمال التمارين والاختبار."
                : "Premium Unit: Active paid subscription required to complete checkpoints and take the quiz."}
            </div>
            <p className="text-xs text-muted-foreground">
              {isAr
                ? "يمكنك معاينة أهداف الوحدة وطلب الترقية من صفحة الباقات."
                : "You can inspect objectives above or request an upgrade from the Plans page."}
            </p>
          </div>
          <Button asChild size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white shrink-0">
            <Link href="/plans">{isAr ? "ترقية الاشتراك" : "View Plans"}</Link>
          </Button>
        </div>
      )}

      {/* Shared Across Paths Callout */}
      {unit.appearsInPaths.length > 1 && (
        <div className="rounded-2xl border border-cyan-500/30 bg-cyan-950/15 p-4 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-cyan-300">
            <Share2 className="h-4 w-4" />
            {isAr
              ? "وحدة معيارية مشتركة: إتمامها هنا يُحسب تلقائياً في المسارات التالية:"
              : "Canonical Shared Unit: Progress here automatically counts across all these tracks:"}
          </div>
          <div className="flex flex-wrap gap-2">
            {unit.appearsInPaths.map((ap) => (
              <Badge key={ap.pathId} variant="outline" className="border-cyan-500/30 text-cyan-200 text-xs">
                {pickLocalized(ap.title, lang)}
              </Badge>
            ))}
          </div>
        </div>
      )}

      {/* Sequential Progression / Prerequisite Gate */}
      {!unit.isUnlocked && (
        <div className="rounded-2xl border border-amber-500/40 bg-amber-950/20 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <Lock className="h-4 w-4" />
              {unit.isSequentialLocked
                ? isAr
                  ? "افتح هذه الوحدة بإتمام الوحدة السابقة أولاً (تدرج الخطة المجانية):"
                  : "Sequential Progression: Complete the previous unit to unlock this unit:"
                : isAr
                  ? "المتطلبات السابقة لهذه الوحدة غير مكتملة بعد:"
                  : "Required Prerequisites Not Yet Completed:"}
            </div>
            <div className="flex flex-wrap gap-2">
              {unit.requiredPreviousUnitId && (
                <Button asChild size="sm" variant="outline" className="border-amber-500/35 text-amber-200">
                  <Link href={`/roadmap/unit/${unit.requiredPreviousUnitId}${pathId ? `?path=${pathId}` : ""}`}>
                    {isAr ? `الانتقال للوحدة المطلوبة (${unit.requiredPreviousUnitId})` : `Go to Required Unit (${unit.requiredPreviousUnitId})`}
                  </Link>
                </Button>
              )}
              {unit.missingPrerequisites.map((pid) => (
                <Button key={pid} asChild size="sm" variant="outline" className="border-amber-500/30">
                  <Link href={`/roadmap/unit/${pid}`}>{pid}</Link>
                </Button>
              ))}
            </div>
          </div>
          {unit.isSequentialLocked && (
            <Button asChild size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white shrink-0">
              <Link href="/plans">
                {isAr ? "أو فعّل Fast-Track للفتح المباشر" : "Or Unlock Fast-Track Plans"}
              </Link>
            </Button>
          )}
        </div>
      )}

      {lockedNotice && (
        <div className="rounded-xl border border-amber-500/40 bg-amber-950/20 p-4 flex items-center gap-3 text-sm text-amber-200">
          <Lock className="h-4 w-4 text-amber-400 shrink-0" />
          <span>{lockedNotice}</span>
        </div>
      )}

      {/* ==================== SESSION-BASED VIEW ==================== */}
      {hasSessions ? (
        <SessionBasedView
          unit={unit}
          activeSessionIdx={activeSessionIdx}
          activeSecIdx={activeSecIdx}
          selectSection={selectSection}
          handleCompleteSection={handleCompleteSection}
          markingSection={markingSection}
          pathId={pathId}
          lang={lang}
          isAr={isAr}
          canPreview={canPreview}
          fetchUnit={fetchUnit}
          allSessionsPassed={allSessionsPassed}
          allRequiredSectionsComplete={allRequiredSectionsComplete}
        />
      ) : (
        <FlatSectionView
          unit={unit}
          activeIdx={activeSecIdx}
          selectSection={selectFlatSection}
          handleCompleteSection={handleCompleteSection}
          markingSection={markingSection}
          lang={lang}
          isAr={isAr}
          allRequiredSectionsComplete={allRequiredSectionsComplete}
          pathId={pathId}
          canPreview={canPreview}
          fetchUnit={fetchUnit}
        />
      )}

      {/* Context-Aware Unit AI Tutor Companion */}
      {!unit.isSubscriptionLocked && unit.isUnlocked && (
        <UnitAiTutor
          unitId={unit.id}
          unitTitle={pickLocalized(unit.title, lang)}
          sessionId={hasSessions ? unit.sessions[activeSessionIdx]?.id : undefined}
          sessionTitle={
            hasSessions && unit.sessions[activeSessionIdx]
              ? pickLocalized(unit.sessions[activeSessionIdx].title, lang)
              : undefined
          }
          sessionObjectives={
            hasSessions && unit.sessions[activeSessionIdx]
              ? isAr
                ? unit.sessions[activeSessionIdx].objectives.ar
                : unit.sessions[activeSessionIdx].objectives.en
              : objectiveItems
          }
          isAr={isAr}
        />
      )}

      {/* External References & Recent Attempts */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {unit.externalReferences && unit.externalReferences.length > 0 && (
          <Card className="border-white/10 bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-400" />
                {isAr ? "مصادر إضافية موصى بها" : "External Study References"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {unit.externalReferences.map((ref, idx) => (
                <a
                  key={idx}
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 text-sm hover:border-indigo-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-foreground">{ref.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  </div>
                  {(ref.source || ref.category || ref.type) && (
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {ref.source && <span className="text-[11px] text-indigo-300">{ref.source}</span>}
                      {ref.type && (
                        <Badge variant="outline" className="text-[10px] py-0 px-1.5 border-white/10 text-neutral-300">
                          {ref.type}
                        </Badge>
                      )}
                      {ref.language && (
                        <Badge variant="outline" className="text-[10px] py-0 px-1.5 border-cyan-500/30 text-cyan-300">
                          {ref.language.toUpperCase()}
                        </Badge>
                      )}
                    </div>
                  )}
                  {ref.description && (
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                      {typeof ref.description === "string"
                        ? ref.description
                        : pickLocalized(
                            { en: ref.description.en || "", ar: ref.description.ar || ref.description.en || "" },
                            lang
                          )}
                    </p>
                  )}
                </a>
              ))}
            </CardContent>
          </Card>
        )}

        {unit.recentQuizAttempts.length > 0 && (
          <Card className="border-white/10 bg-card/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                {isAr ? "سجل محاولات الاختبار الأخيرة" : "Recent Quiz Attempts"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {unit.recentQuizAttempts.map((att) => (
                <div
                  key={att.id}
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium tabular-nums">
                    {att.score} / {att.maxScore} ({Math.round(att.percentage)}%)
                  </span>
                  <Badge variant={att.passed ? "success" : "destructive"} className="text-[10px]">
                    {att.passed ? (isAr ? "ناجح" : "Passed") : isAr ? "لم يجتز" : "Failed"}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

/* ===================================================================
   SESSION-BASED VIEW: Clean Focused Studio (Homepage-Inspired Calm)
   =================================================================== */

function SessionBasedView({
  unit,
  activeSessionIdx,
  activeSecIdx,
  selectSection,
  handleCompleteSection,
  markingSection,
  pathId,
  lang,
  isAr,
  canPreview,
  fetchUnit,
  allSessionsPassed,
  allRequiredSectionsComplete
}: {
  unit: UnitDetailsDto;
  activeSessionIdx: number;
  activeSecIdx: number;
  selectSection: (sessIdx: number, secIdx: number) => void;
  handleCompleteSection: (sectionId: string, answers?: Record<string, string>) => Promise<any>;
  markingSection: string | null;
  pathId?: string;
  lang: "en" | "ar";
  isAr: boolean;
  canPreview: boolean;
  fetchUnit: () => Promise<void>;
  allSessionsPassed: boolean;
  allRequiredSectionsComplete: boolean;
}) {
  const safeSessIdx = Math.max(0, Math.min(unit.sessions.length - 1, activeSessionIdx));
  const currentSession = unit.sessions[safeSessIdx];
  const currentSections = currentSession?.sections || [];
  const safeSecIdx = Math.max(0, Math.min(currentSections.length - 1, activeSecIdx));
  const activeSection = currentSections[safeSecIdx] ?? null;

  if (!currentSession) return null;

  const sessCompleted = currentSections.filter((s) => s.isCompleted).length;
  const sessTotal = currentSections.length;
  const sessPct = sessTotal > 0 ? Math.round((sessCompleted / sessTotal) * 100) : 0;
  const sessRequiredComplete = currentSections.filter((s) => s.isRequired).every((s) => s.isCompleted);
  const sessDone = currentSession.isCompleted && (!currentSession.requiresAssessment || currentSession.assessmentPassed);
  const sessObjectives = (isAr ? currentSession.objectives?.ar : currentSession.objectives?.en) || [];
  const sessRefs = currentSession.externalReferences || [];

  const firstUnlockedIncompleteIdx = unit.sessions.findIndex(
    (s) => s.isUnlocked && !(s.isCompleted && (!s.requiresAssessment || s.assessmentPassed))
  );

  return (
    <div className="space-y-6">
      {/* 1. Horizontal Track of Session Stepper Cards (Zero Stacked Clutter) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {unit.sessions.map((ss, idx) => {
          const isCurr = idx === safeSessIdx;
          const isDone = ss.isCompleted && (!ss.requiresAssessment || ss.assessmentPassed);
          const sDoneCount = ss.sections.filter((s) => s.isCompleted).length;
          const sTotalCount = ss.sections.length;
          const sPct = sTotalCount > 0 ? Math.round((sDoneCount / sTotalCount) * 100) : 0;

          return (
            <button
              key={ss.id}
              type="button"
              onClick={() => selectSection(idx, 0)}
              className={`group relative overflow-hidden rounded-2xl border p-4 text-start transition-all duration-200 flex flex-col justify-between gap-3 ${
                isCurr
                  ? "border-indigo-400/60 bg-zinc-900/95 shadow-lg shadow-indigo-950/20"
                  : isDone
                    ? "border-emerald-500/30 bg-zinc-950/85 hover:border-emerald-400/50"
                    : ss.isUnlocked
                      ? "border-white/10 bg-zinc-950/80 hover:border-white/25 hover:bg-zinc-900/60"
                      : "border-white/5 bg-zinc-950/50 opacity-75 hover:opacity-95"
              }`}
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  {!ss.isUnlocked ? (
                    <span className="h-7 w-7 rounded-lg bg-zinc-900 border border-amber-500/30 flex items-center justify-center shrink-0">
                      <Lock className="h-3.5 w-3.5 text-amber-400" />
                    </span>
                  ) : isDone ? (
                    <span className="h-7 w-7 rounded-lg bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    </span>
                  ) : (
                    <span
                      className={`h-7 w-7 rounded-lg border flex items-center justify-center text-xs font-bold shrink-0 ${
                        isCurr
                          ? "bg-indigo-600 border-indigo-400 text-white"
                          : "bg-white/[0.04] border-white/10 text-zinc-300"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  )}
                  <div className="min-w-0">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                      {isAr ? `الجلسة ${idx + 1}` : `Session ${String(idx + 1).padStart(2, "0")}`}
                    </div>
                    <h3 className={`text-sm font-bold leading-snug line-clamp-2 ${isCurr ? "text-white" : "text-zinc-200"}`}>
                      {pickLocalized(ss.title, lang)}
                    </h3>
                  </div>
                </div>

                {isCurr && (
                  <span className="h-2 w-2 rounded-full bg-indigo-400 shrink-0 mt-1.5" />
                )}
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-[11px] text-zinc-400 tabular-nums">
                  <span>
                    {sDoneCount}/{sTotalCount} {isAr ? "فصول" : "chapters"} • {ss.estimatedMinutes}{isAr ? "د" : "m"}
                  </span>
                  <span
                    className={
                      isDone
                        ? "text-emerald-400 font-medium"
                        : !ss.isUnlocked
                          ? "text-amber-300"
                          : isCurr
                            ? "text-indigo-300 font-medium"
                            : "text-zinc-400"
                    }
                  >
                    {isDone
                      ? (isAr ? "مكتملة" : "Passed")
                      : !ss.isUnlocked
                        ? (isAr ? "مقفلة" : "Locked")
                        : isCurr
                          ? (isAr ? "نشطة" : "Studying")
                          : (isAr ? "متاحة" : "Open")}
                  </span>
                </div>
                <div className="h-1 w-full rounded-full bg-white/[0.06] overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isDone ? "bg-emerald-400" : "bg-indigo-500"
                    }`}
                    style={{ width: `${sPct}%` }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* 2. Active Session Studio Container */}
      <div className="rounded-2xl border border-white/10 bg-zinc-950/90 overflow-hidden shadow-xl">
        {/* Session Header Overview Bar */}
        <div className="border-b border-white/[0.08] bg-white/[0.02] px-5 py-4 sm:px-6 sm:py-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="text-[11px] font-mono border-indigo-400/35 bg-indigo-500/10 text-indigo-300">
                  {isAr ? `الجلسة ${safeSessIdx + 1} من ${unit.sessions.length}` : `Session ${safeSessIdx + 1} of ${unit.sessions.length}`}
                </Badge>
                <Badge variant="outline" className="text-[11px] gap-1 border-white/10 bg-white/[0.03]">
                  <Clock className="h-3 w-3 text-cyan-300" />
                  {currentSession.estimatedMinutes} {isAr ? "د" : "min"}
                </Badge>
                {currentSession.requiresAssessment && (
                  <Badge variant={sessDone ? "success" : "outline"} className="text-[11px] border-white/10">
                    {sessDone
                      ? (isAr ? "اجتزت اختبار الجلسة" : "Knowledge Check Passed")
                      : isAr
                        ? `اختبار: ${currentSession.assessmentQuestionCount} أسئلة (${currentSession.passPercentage}%)`
                        : `Check: ${currentSession.assessmentQuestionCount} Qs (${currentSession.passPercentage}% pass)`}
                  </Badge>
                )}
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white leading-snug">
                {pickLocalized(currentSession.title, lang)}
              </h2>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {pickLocalized(currentSession.description, lang)}
              </p>
            </div>

            {currentSession.isUnlocked && currentSession.requiresAssessment && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => document.getElementById("session-knowledge-check")?.scrollIntoView({ behavior: "smooth" })}
                className="shrink-0 border-cyan-500/35 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20"
              >
                <ListChecks className="h-4 w-4 me-1.5" />
                {isAr ? "الانتقال لاختبار الجلسة" : "Jump to Session Check"}
              </Button>
            )}
          </div>
        </div>

        {/* Locked Session View vs Active Workspace */}
        {!currentSession.isUnlocked ? (
          <div className="p-10 text-center space-y-4">
            <div className="mx-auto h-14 w-14 rounded-2xl border border-amber-500/30 bg-amber-500/10 flex items-center justify-center">
              <Lock className="h-6 w-6 text-amber-400" />
            </div>
            <div className="space-y-1.5 max-w-md mx-auto">
              <h3 className="text-lg font-bold text-white">
                {isAr ? "هذه الجلسة مقفلة حالياً" : "Session Locked Until Previous Mastery"}
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed">
                {isAr
                  ? "أنهِ فصول الجلسة السابقة واجتز اختبار المعرفة الخاص بها لفتح هذا الجزء تلقائياً."
                  : "Finish all required chapters in the previous session and pass its knowledge check to unlock this session."}
              </p>
            </div>
            {firstUnlockedIncompleteIdx >= 0 && firstUnlockedIncompleteIdx !== safeSessIdx && (
              <Button
                type="button"
                onClick={() => selectSection(firstUnlockedIncompleteIdx, 0)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white"
              >
                {isAr
                  ? `الانتقال إلى الجلسة المتاحة (${firstUnlockedIncompleteIdx + 1})`
                  : `Go to Active Session ${firstUnlockedIncompleteIdx + 1}`}
                <ArrowRight className="h-4 w-4 ms-1.5 rtl:rotate-180" />
              </Button>
            )}
          </div>
        ) : (
          <div className="p-4 sm:p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Sticky Rail: Chapters, Objectives & Session References */}
              <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-6">
                <div className="rounded-2xl border border-white/10 bg-zinc-900/60 p-4 space-y-3">
                  <div className="space-y-2 pb-2.5 border-b border-white/[0.08]">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-wider text-indigo-300">
                        {isAr ? "فصول هذه الجلسة" : "Session Syllabus"}
                      </span>
                      <span className="text-xs font-mono text-zinc-300 tabular-nums">
                        {sessCompleted}/{sessTotal} ({sessPct}%)
                      </span>
                    </div>
                    <div className="h-1.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-indigo-500 rounded-full transition-all duration-300"
                        style={{ width: `${sessPct}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {currentSections.map((sec, secIdx) => {
                      const isActive = secIdx === safeSecIdx;
                      const typeMeta = SECTION_TYPE_LABELS[sec.type] || { en: sec.type, ar: sec.type };
                      return (
                        <button
                          key={sec.id}
                          type="button"
                          onClick={() => selectSection(safeSessIdx, secIdx)}
                          className={`w-full flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-start text-xs transition-all ${
                            isActive
                              ? "border-indigo-400/50 bg-indigo-600/15 text-white border-s-2"
                              : sec.isCompleted
                                ? "border-emerald-500/20 bg-emerald-950/10 text-emerald-200 hover:border-emerald-500/35"
                                : "border-white/[0.06] bg-white/[0.02] text-zinc-300 hover:bg-white/[0.05] hover:border-white/15"
                          }`}
                        >
                          {sec.isCompleted ? (
                            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                          ) : (
                            <span
                              className={`h-5 w-5 rounded-md flex items-center justify-center text-[10px] font-bold shrink-0 ${
                                isActive ? "bg-indigo-500 text-white" : "bg-white/10 text-zinc-300"
                              }`}
                            >
                              {String(secIdx + 1).padStart(2, "0")}
                            </span>
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="font-semibold leading-snug line-clamp-2">
                              {pickLocalized(sec.title, lang) || (isAr ? typeMeta.ar : typeMeta.en)}
                            </div>
                            <div className="text-[10px] text-zinc-400 mt-0.5">
                              {isAr ? typeMeta.ar : typeMeta.en}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {sessObjectives.length > 0 && (
                  <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-4 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
                      <Sparkles className="h-3.5 w-3.5" />
                      {isAr ? "أهداف الجلسة" : "What This Session Covers"}
                    </p>
                    <ul className="space-y-1.5 text-xs text-zinc-300 leading-relaxed">
                      {sessObjectives.map((o, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {sessRefs.length > 0 && (
                  <div className="rounded-2xl border border-white/10 bg-zinc-900/40 p-4 space-y-2.5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-indigo-300 flex items-center gap-1.5">
                      <BookOpen className="h-3.5 w-3.5" />
                      {isAr ? "مراجع الجلسة الموصى بها" : "Session Reading References"}
                    </p>
                    <div className="space-y-2">
                      {sessRefs.map((ref: any, i: number) => (
                        <a
                          key={i}
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block rounded-xl border border-white/[0.07] bg-black/30 px-3 py-2 text-xs hover:border-indigo-400/40 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 text-zinc-200 font-medium">
                            <span className="truncate">{ref.title}</span>
                            <ExternalLink className="h-3 w-3 text-zinc-400 shrink-0" />
                          </div>
                          {ref.source && (
                            <span className="text-[10px] text-indigo-300 mt-0.5 block">{ref.source}</span>
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Active Lesson Content Canvas */}
              <div className="lg:col-span-8">
                {activeSection && (
                  <SectionContentCard
                    section={activeSection}
                    sectionIndex={safeSecIdx}
                    totalSections={currentSections.length}
                    unit={unit}
                    isAr={isAr}
                    lang={lang}
                    markingSection={markingSection}
                    handleCompleteSection={handleCompleteSection}
                    onPrev={safeSecIdx > 0 ? () => selectSection(safeSessIdx, safeSecIdx - 1) : undefined}
                    onNext={
                      safeSecIdx < currentSections.length - 1
                        ? () => selectSection(safeSessIdx, safeSecIdx + 1)
                        : undefined
                    }
                    onFinishSessionChapters={
                      currentSession.requiresAssessment
                        ? () =>
                            document
                              .getElementById("session-knowledge-check")
                              ?.scrollIntoView({ behavior: "smooth" })
                        : undefined
                    }
                  />
                )}
              </div>
            </div>

            {/* Context-Aware Session AI Tutor */}
            {!unit.isSubscriptionLocked && (
              <UnitAiTutor
                unitId={unit.id}
                unitTitle={pickLocalized(unit.title, lang)}
                sessionId={currentSession.id}
                sessionTitle={pickLocalized(currentSession.title, lang)}
                sessionObjectives={sessObjectives}
                isAr={isAr}
              />
            )}

            {/* Session Knowledge Check Dock */}
            {currentSession.requiresAssessment && (
              <SessionKnowledgeCheck
                sessionId={currentSession.id}
                pathId={pathId}
                lang={lang}
                requiresAssessment={currentSession.requiresAssessment}
                assessmentQuestionCount={currentSession.assessmentQuestionCount}
                passPercentage={currentSession.passPercentage}
                mappedQuestionsCount={currentSession.mappedQuestionsCount ?? 0}
                isCompleted={currentSession.isCompleted}
                assessmentPassed={currentSession.assessmentPassed}
                sectionsComplete={sessRequiredComplete}
                canPreview={canPreview}
                onAssessmentCompleted={async (res) => {
                  await fetchUnit();
                  if (res.passed && res.unlockedNextSessionId) {
                    const nextIdx = safeSessIdx + 1;
                    if (nextIdx < unit.sessions.length) {
                      selectSection(nextIdx, 0);
                    }
                  }
                }}
              />
            )}
          </div>
        )}
      </div>

      {/* Unit Mastery Final Assessment */}
      {!unit.isSubscriptionLocked && (
        <UnitQuiz
          unitId={unit.id}
          pathId={pathId}
          lang={lang}
          passPercentage={unit.quizPassPercentage}
          questionCount={unit.quizQuestionCount}
          canPreview={canPreview}
          sectionsComplete={allSessionsPassed || allRequiredSectionsComplete}
          onQuizCompleted={() => fetchUnit()}
        />
      )}
    </div>
  );
}

/* ===================================================================
   FLAT SECTION VIEW: Legacy view for units without sessions
   =================================================================== */

function FlatSectionView({
  unit,
  activeIdx,
  selectSection,
  handleCompleteSection,
  markingSection,
  lang,
  isAr,
  allRequiredSectionsComplete,
  pathId,
  canPreview,
  fetchUnit
}: {
  unit: UnitDetailsDto;
  activeIdx: number;
  selectSection: (idx: number) => void;
  handleCompleteSection: (sectionId: string, answers?: Record<string, string>) => Promise<any>;
  markingSection: string | null;
  lang: "en" | "ar";
  isAr: boolean;
  allRequiredSectionsComplete: boolean;
  pathId?: string;
  canPreview: boolean;
  fetchUnit: () => Promise<void>;
}) {
  const activeSection = unit.sections[activeIdx] || unit.sections[0];

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {unit.sections.map((sec, idx) => {
          const isActive = idx === activeIdx;
          const typeMeta = SECTION_TYPE_LABELS[sec.type] || { en: sec.type, ar: sec.type };
          return (
            <button
              key={`${sec.id}-${idx}`}
              type="button"
              onClick={() => selectSection(idx)}
              className={`flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? "border-indigo-500 bg-indigo-500/20 text-white"
                  : sec.isCompleted
                    ? "border-emerald-500/30 bg-emerald-950/15 text-emerald-300"
                    : "border-white/10 bg-card/40 text-muted-foreground hover:text-foreground"
              }`}
            >
              {sec.isCompleted ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
              ) : (
                <span className="w-4 h-4 rounded-full bg-white/10 flex items-center justify-center text-[10px]">
                  {idx + 1}
                </span>
              )}
              <span>{pickLocalized(sec.title, lang) || (isAr ? typeMeta.ar : typeMeta.en)}</span>
            </button>
          );
        })}
      </div>

      {activeSection && (
        <SectionContentCard
          section={activeSection}
          sectionIndex={activeIdx}
          totalSections={unit.sections.length}
          unit={unit}
          isAr={isAr}
          lang={lang}
          markingSection={markingSection}
          handleCompleteSection={handleCompleteSection}
          onPrev={activeIdx > 0 ? () => selectSection(activeIdx - 1) : undefined}
          onNext={activeIdx < unit.sections.length - 1 ? () => selectSection(activeIdx + 1) : undefined}
        />
      )}

      {!unit.isSubscriptionLocked && (
        <UnitQuiz
          unitId={unit.id}
          pathId={pathId}
          lang={lang}
          passPercentage={unit.quizPassPercentage}
          questionCount={unit.quizQuestionCount}
          canPreview={canPreview}
          sectionsComplete={allRequiredSectionsComplete}
          onQuizCompleted={() => fetchUnit()}
        />
      )}
    </>
  );
}

/* ===================================================================
   SHARED: Editorial Section Content Card
   =================================================================== */

function SectionContentCard({
  section,
  sectionIndex,
  totalSections,
  unit,
  isAr,
  lang,
  markingSection,
  handleCompleteSection,
  onPrev,
  onNext,
  onFinishSessionChapters
}: {
  section: UnitSectionDto;
  sectionIndex: number;
  totalSections: number;
  unit: UnitDetailsDto;
  isAr: boolean;
  lang: "en" | "ar";
  markingSection: string | null;
  handleCompleteSection: (sectionId: string, answers?: Record<string, string>) => Promise<any>;
  onPrev?: () => void;
  onNext?: () => void;
  onFinishSessionChapters?: () => void;
}) {
  const isPitfall = section.type === "pitfalls";
  const isSummary = section.type === "summary";
  const isExample = section.type === "example";
  const isInteractive = section.type === "interactive";

  const localizedMarkdown = pickLocalized(section.content, lang);
  const wordCount = localizedMarkdown ? localizedMarkdown.trim().split(/\s+/).filter(Boolean).length : 0;
  const estMinutes = Math.max(1, Math.round(wordCount / 160));
  const stepPct = totalSections > 0 ? Math.round(((sectionIndex + 1) / totalSections) * 100) : 100;

  const hairlineBar = isPitfall
    ? "bg-amber-400"
    : isSummary
      ? "bg-emerald-400"
      : isExample
        ? "bg-cyan-400"
        : isInteractive
          ? "bg-indigo-400"
          : "bg-indigo-500";

  const cardSurface = "border-white/10 bg-zinc-950/95";

  const markAndAdvance = async () => {
    if (!section.isCompleted) {
      await handleCompleteSection(section.id);
    }
    if (onNext) onNext();
    else if (onFinishSessionChapters) onFinishSessionChapters();
  };

  const activeCheckpointQuestions =
    section.inlineQuestions && section.inlineQuestions.length > 0
      ? section.inlineQuestions
      : section.checkpointPool && section.checkpointPool.length > 0
        ? [section.checkpointPool[0]]
        : [];
  const hasCheckpointQuiz = !unit.isSubscriptionLocked && activeCheckpointQuestions.length > 0;
  const nextStepBlockedByCheckpoint = hasCheckpointQuiz && !section.checkpointPassed;

  return (
    <Card className={`relative border ${cardSurface} shadow-lg rounded-2xl overflow-hidden transition-colors duration-200`}>
      <CardHeader className="relative border-b border-white/[0.08] pb-4 bg-white/[0.015]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className="text-xs gap-1.5 border-white/10 bg-zinc-900">
              {section.type === "code" ? (
                <Code2 className="h-3.5 w-3.5 text-cyan-400" />
              ) : section.type === "interactive" ? (
                <FlaskConical className="h-3.5 w-3.5 text-indigo-400" />
              ) : isPitfall ? (
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
              ) : isExample ? (
                <Lightbulb className="h-3.5 w-3.5 text-cyan-300" />
              ) : (
                <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
              )}
              {pickLocalized(SECTION_TYPE_LABELS[section.type] || section.type, lang)}
            </Badge>

            {wordCount > 25 && (
              <span className="inline-flex items-center gap-1 text-[11px] text-zinc-400 bg-white/[0.03] border border-white/10 rounded-full px-2.5 py-0.5 tabular-nums">
                <Clock className="h-3 w-3 text-cyan-300" />
                {isAr ? `~${estMinutes} د قراءة` : `~${estMinutes} min read`}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-zinc-400 tabular-nums font-mono">
              {isAr ? `الفصل ${sectionIndex + 1} / ${totalSections}` : `Chapter ${sectionIndex + 1} / ${totalSections}`}
            </span>
            {section.isCompleted && (
              <Badge variant="success" className="text-[11px] gap-1">
                <CheckCircle2 className="h-3 w-3" />
                {isAr ? "مكتمل" : "Done"}
              </Badge>
            )}
          </div>
        </div>
        <CardTitle className="text-xl sm:text-2xl font-bold text-white mt-2.5 leading-snug">
          {pickLocalized(section.title, lang)}
        </CardTitle>
        <div className="mt-3 h-0.5 w-full bg-white/[0.06] rounded-full overflow-hidden">
          <div
            className={`h-full ${hairlineBar} transition-all duration-300 rounded-full`}
            style={{ width: `${stepPct}%` }}
          />
        </div>
      </CardHeader>

      <CardContent className="p-5 sm:p-7 space-y-6">
        {/* Rich Editorial Markdown Prose */}
        {localizedMarkdown && (
          <div className="space-y-3.5 text-sm sm:text-[15.5px] leading-relaxed text-slate-200 max-w-[78ch]">
            <ReactMarkdown
              components={{
                h2: ({ children }) => (
                  <h2 className="text-lg sm:text-xl font-bold text-white mt-6 mb-2 border-b border-white/10 pb-2">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-base sm:text-lg font-semibold text-indigo-300 mt-5 mb-2 flex items-center gap-2">
                    <Sparkles className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                    <span>{children}</span>
                  </h3>
                ),
                h4: ({ children }) => (
                  <h4 className="text-sm sm:text-base font-semibold text-cyan-200 mt-3.5 mb-1">
                    {children}
                  </h4>
                ),
                p: ({ children }) => <p className="leading-7 text-slate-200">{children}</p>,
                ul: ({ children }) => (
                  <ul className="list-disc space-y-2 text-slate-200 ps-5 marker:text-indigo-400">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal space-y-2 text-slate-200 ps-5 marker:text-cyan-400 marker:font-semibold">{children}</ol>
                ),
                li: ({ children }) => <li className="leading-7 ps-1">{children}</li>,
                hr: () => <hr className="my-5 border-white/10" />,
                table: ({ children }) => (
                  <div className="my-4 overflow-x-auto rounded-xl border border-white/10 bg-black/35">
                    <table className="w-full text-start text-xs sm:text-sm border-collapse">{children}</table>
                  </div>
                ),
                thead: ({ children }) => <thead className="bg-white/[0.06] text-white">{children}</thead>,
                th: ({ children }) => (
                  <th className="border-b border-white/10 px-3.5 py-2.5 text-start font-semibold">{children}</th>
                ),
                td: ({ children }) => (
                  <td className="border-b border-white/5 px-3.5 py-2 text-slate-200">{children}</td>
                ),
                strong: ({ children }) => <strong className="font-semibold text-white">{children}</strong>,
                blockquote: ({ children }) => (
                  <blockquote className="rounded-xl border-s-4 border-indigo-500 bg-indigo-500/10 px-4 py-3 text-slate-200">
                    {children}
                  </blockquote>
                ),
                pre: ({ children }) => (
                  <pre
                    dir="ltr"
                    className="rounded-xl bg-black/75 border border-white/15 p-4 text-xs sm:text-sm text-cyan-200 overflow-x-auto font-mono text-left leading-relaxed whitespace-pre shadow-inner"
                  >
                    {children}
                  </pre>
                ),
                code: ({ className, children }) => {
                  const isBlock = Boolean(className) || String(children).includes("\n");
                  if (isBlock) {
                    return <code dir="ltr" className="font-mono text-xs sm:text-sm text-cyan-200">{children}</code>;
                  }
                  return (
                    <code
                      dir="ltr"
                      className="inline-block rounded-md bg-slate-900 border border-white/15 px-1.5 py-0.5 font-mono text-xs text-cyan-300"
                    >
                      {children}
                    </code>
                  );
                }
              }}
            >
              {localizedMarkdown}
            </ReactMarkdown>
          </div>
        )}

        {/* Interactive Code Playground */}
        {(section.codeSnippet || section.type === "code") && (
          <InteractiveCodePlayground
            key={section.id}
            sectionId={section.id}
            initialCode={section.codeSnippet}
            language={section.codeLanguage}
            expectedOutput={section.expectedOutput}
            explanation={section.codeExplanation ? pickLocalized(section.codeExplanation, lang) : null}
            isAr={isAr}
          />
        )}

        {/* Interactive Lab */}
        {section.type === "interactive" && (
          <div className="rounded-2xl border border-indigo-500/30 bg-black/50 p-4 shadow-inner">
            <InteractiveRegistry
              unitId={unit.id}
              moduleId={section.interactiveModuleId || unit.interactiveModuleIds?.[0]}
            />
          </div>
        )}

        {/* Checkpoint Questions OR Complete CTA */}
        {unit.isSubscriptionLocked ? (
          <div className="pt-2 flex justify-end">
            <Button asChild variant="outline" className="border-indigo-500/40 text-indigo-300">
              <Link href="/plans">
                <Lock className="h-4 w-4 me-2" />
                {isAr ? "قم بالترقية لإكمال هذا القسم" : "Upgrade Plan to Complete"}
              </Link>
            </Button>
          </div>
        ) : hasCheckpointQuiz ? (
          <SectionQuestions
            key={section.id}
            sectionId={section.id}
            questions={activeCheckpointQuestions}
            checkpointPool={section.checkpointPool || []}
            lang={lang}
            alreadyPassed={section.checkpointPassed}
            onVerifyAnswers={handleCompleteSection}
          />
        ) : (
          <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
            <Button
              disabled={markingSection === section.id || (section.isCompleted && !onNext)}
              variant={section.isCompleted ? "outline" : "default"}
              className={
                !section.isCompleted
                  ? "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-lg shadow-emerald-950/40"
                  : ""
              }
              onClick={markAndAdvance}
            >
              {markingSection === section.id ? (
                <Loader2 className="h-4 w-4 me-2 animate-spin" />
              ) : (
                <CheckCircle2 className="h-4 w-4 me-2" />
              )}
              {section.isCompleted
                ? onNext
                  ? isAr
                    ? "تم الإكمال - التالي"
                    : "Completed - Next Step"
                  : isAr
                    ? "تم إكمال هذا القسم"
                    : "Section Marked Complete"
                : onNext
                  ? isAr
                    ? "إكمال والانتقال للتالي"
                    : "Mark Complete & Continue"
                  : isAr
                    ? "تحديد القسم كمكتمل"
                    : "Mark Section Complete"}
            </Button>
          </div>
        )}

        {/* Section Prev / Next Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <Button variant="outline" disabled={!onPrev} onClick={onPrev} className="border-white/15 hover:bg-white/10">
            <ArrowLeft className="h-4 w-4 me-1.5 rtl:rotate-180" />
            {isAr ? "القسم السابق" : "Previous Step"}
          </Button>

          <div className="flex items-center gap-2.5 ms-auto">
            {nextStepBlockedByCheckpoint && (onNext || onFinishSessionChapters) && (
              <span className="text-[11px] font-medium text-amber-300 flex items-center gap-1 bg-amber-500/10 border border-amber-500/30 rounded-full px-2.5 py-1">
                <Lock className="h-3 w-3 shrink-0" />
                {isAr ? "حل السؤال أعلاه لفتح التالي" : "Solve checkpoint above to continue"}
              </span>
            )}
            {onNext ? (
              <Button
                variant={!nextStepBlockedByCheckpoint && section.checkpointPassed ? "default" : "outline"}
                disabled={nextStepBlockedByCheckpoint}
                onClick={onNext}
                className={
                  nextStepBlockedByCheckpoint
                    ? "border-white/10 opacity-45 cursor-not-allowed"
                    : section.checkpointPassed
                      ? "bg-emerald-600 hover:bg-emerald-500 text-white border border-emerald-400/30 shadow-md"
                      : "border-white/15 hover:bg-white/10"
                }
              >
                {nextStepBlockedByCheckpoint && <Lock className="h-3.5 w-3.5 me-1.5" />}
                {isAr ? "الفصل التالي" : "Next Chapter"}
                <ArrowRight className="h-4 w-4 ms-1.5 rtl:rotate-180" />
              </Button>
            ) : onFinishSessionChapters ? (
              <Button
                variant={section.isCompleted ? "default" : "outline"}
                disabled={nextStepBlockedByCheckpoint}
                onClick={onFinishSessionChapters}
                className={
                  nextStepBlockedByCheckpoint
                    ? "border-white/10 opacity-45 cursor-not-allowed"
                    : "bg-cyan-600 hover:bg-cyan-500 text-white"
                }
              >
                {isAr ? "الانتقال لاختبار الجلسة" : "Proceed to Session Check"}
                <ArrowRight className="h-4 w-4 ms-1.5 rtl:rotate-180" />
              </Button>
            ) : null}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
