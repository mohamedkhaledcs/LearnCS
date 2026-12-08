"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { apiClient } from "@/lib/api/client";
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
import { Progress } from "@/components/ui/progress";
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
  AlertCircle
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
        // Restore to requested unlocked session, or last visited session/section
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
              const secIdx = res.data.sessions[si].sections.findIndex(
                (s) => s.id === res.data.lastSectionId
              );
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
        err?.message ||
          err?.problemDetails?.message ||
          err?.response?.data?.message ||
          (isAr ? "تعذر تحميل محتوى الوحدة التعليمية." : "Could not load learning unit details.")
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
          apiClient
            .post(`/api/curriculum/units/${unit.id}/visit`, { sectionId: targetSec.id })
            .catch(() => {});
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
        apiClient
          .post(`/api/curriculum/units/${unit.id}/visit`, { sectionId: targetSec.id })
          .catch(() => {});
      }
    },
    [unit, user]
  );

  const handleCompleteSection = async (
    sectionId: string,
    answers?: Record<string, string>
  ) => {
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

  const allSections = hasSessions
    ? unit.sessions.flatMap((s) => s.sections)
    : unit.sections;
  const totalSections = allSections.length;
  const completedSections = allSections.filter((s) => s.isCompleted).length;
  const secProgress = totalSections > 0 ? Math.round((completedSections / totalSections) * 100) : 0;

  const completedRequiredCount = allSections.filter((s) => s.isRequired && s.isCompleted).length;
  const totalRequiredCount = allSections.filter((s) => s.isRequired).length;
  const allRequiredSectionsComplete =
    totalRequiredCount > 0 && completedRequiredCount === totalRequiredCount;

  // For session-based units, check if all sessions are completed + passed their assessments
  const allSessionsPassed = hasSessions && unit.sessions.every(
    (s) => s.isCompleted && (!s.requiresAssessment || s.assessmentPassed)
  );

  return (
    <div className="space-y-8 p-6 md:p-8 max-w-6xl mx-auto" dir={isAr ? "rtl" : "ltr"}>
      {/* Breadcrumb & Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button asChild variant="ghost" size="sm" className="px-0 text-muted-foreground hover:text-foreground">
            <Link href="/roadmap">
              <ArrowLeft className="h-4 w-4 me-1.5 rtl:rotate-180" />
              {isAr ? "العودة إلى خريطة التعلم" : "Back to Roadmap"}
            </Link>
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            {unit.concept && (
              <Badge variant="outline" className="text-xs">
                {unit.concept.domain}
              </Badge>
            )}
            <Badge variant="secondary" className="text-xs">
              {isAr ? diffLabel.ar : diffLabel.en}
            </Badge>
            <Badge variant="outline" className="text-xs gap-1">
              <Clock className="h-3 w-3" />
              {unit.estimatedMinutes} {isAr ? "د" : "min"}
            </Badge>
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

        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {pickLocalized(unit.title, lang)}
          </h1>
          <p className="text-muted-foreground mt-2 max-w-3xl">
            {pickLocalized(unit.description, lang)}
          </p>
        </div>

        {/* Subscription Gate */}
        {unit.isSubscriptionLocked && (
          <div className="rounded-xl border border-indigo-500/40 bg-indigo-950/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
                  : "You can inspect objectives below or request an upgrade from the Plans page."}
              </p>
            </div>
            <Button asChild size="sm" className="bg-indigo-600 hover:bg-indigo-700 text-white shrink-0">
              <Link href="/plans">{isAr ? "ترقية الاشتراك" : "View Plans"}</Link>
            </Button>
          </div>
        )}

        {/* Shared Across Paths Callout */}
        {unit.appearsInPaths.length > 1 && (
          <div className="rounded-xl border border-cyan-500/30 bg-cyan-950/15 p-4 flex flex-col gap-2">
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

        {/* Prerequisite Gate */}
        {!unit.isUnlocked && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-950/20 p-4 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
              <Lock className="h-4 w-4" />
              {isAr ? "المتطلبات السابقة لهذه الوحدة غير مكتملة بعد:" : "Required Prerequisites Not Yet Completed:"}
            </div>
            <div className="flex flex-wrap gap-2">
              {unit.missingPrerequisites.map((pid) => (
                <Button key={pid} asChild size="sm" variant="outline" className="border-amber-500/30">
                  <Link href={`/roadmap/unit/${pid}`}>{pid}</Link>
                </Button>
              ))}
            </div>
          </div>
        )}

        {lockedNotice && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-950/20 p-4 flex items-center gap-3 text-sm text-amber-200">
            <Lock className="h-4 w-4 text-amber-400 shrink-0" />
            <span>{lockedNotice}</span>
          </div>
        )}

        {/* Learning Objectives + Progress */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2 border-white/10 bg-card/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-indigo-400">
                {isAr ? "أهداف التعلم" : "Learning Objectives"}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1.5 text-sm text-muted-foreground list-disc list-inside">
                {objectiveItems.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card className="border-white/10 bg-card/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider text-emerald-400">
                {isAr ? "تقدم الدرس" : "Lesson Progress"}
              </CardTitle>
              <CardDescription>
                {completedSections} / {totalSections}{" "}
                {isAr ? "أقسام مكتملة" : "sections complete"}
                {hasSessions && (
                  <span className="block mt-0.5">
                    {unit.sessions.filter((s) => s.isCompleted).length} / {unit.sessions.length}{" "}
                    {isAr ? "جلسات مكتملة" : "sessions done"}
                  </span>
                )}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Progress value={secProgress} className="h-2.5" />
              {unit.masteryScore > 0 && (
                <p className="text-xs text-muted-foreground">
                  {isAr ? `أعلى درجة اختبار: ${Math.round(unit.masteryScore)}%` : `Best Mastery Score: ${Math.round(unit.masteryScore)}%`}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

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
        /* ==================== FLAT SECTION VIEW (legacy) ==================== */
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
          <Card className="border-white/10 bg-card/40">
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
                  className="block rounded-lg border border-white/10 px-3.5 py-2.5 text-sm hover:border-indigo-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-foreground">{ref.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  </div>
                  {(ref.source || ref.category || ref.type) && (
                    <div className="mt-1 flex flex-wrap items-center gap-1.5">
                      {ref.source && (
                        <Badge variant="outline" className="text-[10px] px-1.5 py-0">{ref.source}</Badge>
                      )}
                      {(ref.category || ref.type) && (
                        <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{ref.category || ref.type}</Badge>
                      )}
                    </div>
                  )}
                  {ref.description && (
                    <p className="mt-1.5 text-xs text-muted-foreground">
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
          <Card className="border-white/10 bg-card/40">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                {isAr ? "سجل محاولات الاختبار الأخيرة" : "Recent Quiz Attempts"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {unit.recentQuizAttempts.map((att) => (
                <div
                  key={att.id}
                  className="flex items-center justify-between rounded-lg border border-white/10 px-3 py-2 text-xs"
                >
                  <span>
                    {att.score} / {att.maxScore} ({Math.round(att.percentage)}%)
                  </span>
                  <Badge variant={att.passed ? "success" : "destructive"} className="text-[10px]">
                    {att.passed ? (isAr ? "ناجح" : "Passed") : (isAr ? "لم يجتز" : "Failed")}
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
   SESSION-BASED VIEW: Sections grouped inside collapsible sessions
   with sequential unlock, session knowledge check, and unit quiz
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
  const [expandedSessions, setExpandedSessions] = useState<Set<number>>(
    () => new Set([activeSessionIdx])
  );

  useEffect(() => {
    setExpandedSessions((prev) => {
      if (prev.has(activeSessionIdx)) return prev;
      return new Set([...prev, activeSessionIdx]);
    });
  }, [activeSessionIdx]);

  const toggleSession = (idx: number) => {
    setExpandedSessions((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const activeSession = unit.sessions[activeSessionIdx];
  const activeSection = activeSession?.sections[activeSecIdx] ?? null;

  return (
    <div className="space-y-6">
      {/* Session Accordion */}
      {unit.sessions.map((session, sessIdx) => {
        const isExpanded = expandedSessions.has(sessIdx);
        const sessCompleted = session.sections.filter((s) => s.isCompleted).length;
        const sessTotal = session.sections.length;
        const sessRequiredComplete = session.sections
          .filter((s) => s.isRequired)
          .every((s) => s.isCompleted);

        return (
          <div key={session.id} className="rounded-xl border border-white/10 overflow-hidden">
            {/* Session Header */}
            <button
              type="button"
              onClick={() => {
                toggleSession(sessIdx);
                if (!isExpanded && session.isUnlocked) {
                  selectSection(sessIdx, 0);
                }
              }}
              className={`w-full flex items-center justify-between gap-3 px-5 py-4 text-start transition-colors ${
                session.isUnlocked
                  ? "bg-card/60 hover:bg-card/80"
                  : "bg-card/30 opacity-75"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                {!session.isUnlocked ? (
                  <Lock className="h-5 w-5 text-amber-400 shrink-0" />
                ) : session.isCompleted && (!session.requiresAssessment || session.assessmentPassed) ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                ) : (
                  <span className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center text-xs font-bold text-indigo-300 shrink-0">
                    {sessIdx + 1}
                  </span>
                )}
                <div className="min-w-0">
                  <h3 className="text-base font-semibold truncate">
                    {pickLocalized(session.title, lang)}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                    {pickLocalized(session.description, lang)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!session.isUnlocked && (
                  <Badge variant="outline" className="text-[10px] border-amber-500/40 text-amber-300">
                    {isAr ? "مقفلة" : "Locked"}
                  </Badge>
                )}
                {session.isUnlocked && (
                  <Badge variant="outline" className="text-[10px]">
                    {sessCompleted}/{sessTotal}
                  </Badge>
                )}
                {session.assessmentPassed && (
                  <Badge variant="success" className="text-[10px] gap-0.5">
                    <CheckCircle2 className="h-3 w-3" />
                    {isAr ? "اجتاز" : "Passed"}
                  </Badge>
                )}
                <Badge variant="outline" className="text-[10px] gap-1">
                  <Clock className="h-3 w-3" />
                  {session.estimatedMinutes}{isAr ? "د" : "m"}
                </Badge>
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
            </button>

            {/* Session Body */}
            {isExpanded && (
              <div className="border-t border-white/10">
                {!session.isUnlocked ? (
                  <div className="p-5 text-center space-y-2">
                    <Lock className="h-8 w-8 text-amber-400 mx-auto" />
                    <p className="text-sm text-amber-200 font-medium">
                      {isAr
                        ? "أكمل الجلسة السابقة واجتز اختبار المعرفة لفتح هذه الجلسة."
                        : "Complete the previous session and pass its knowledge check to unlock this one."}
                    </p>
                  </div>
                ) : (
                  <div className="p-4 space-y-4">
                    {/* Session Objectives */}
                    {((isAr ? session.objectives.ar : session.objectives.en) || []).length > 0 && (
                      <div className="rounded-lg border border-white/5 bg-card/30 p-3">
                        <p className="text-xs font-semibold text-indigo-400 mb-1.5">
                          {isAr ? "أهداف الجلسة" : "Session Objectives"}
                        </p>
                        <ul className="space-y-1 text-xs text-muted-foreground list-disc list-inside">
                          {(isAr ? session.objectives.ar : session.objectives.en).map((o, i) => (
                            <li key={i}>{o}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Section Navigation Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {session.sections.map((sec, secIdx) => {
                        const isActive = sessIdx === activeSessionIdx && secIdx === activeSecIdx;
                        const typeMeta = SECTION_TYPE_LABELS[sec.type] || { en: sec.type, ar: sec.type };
                        return (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => selectSection(sessIdx, secIdx)}
                            className={`flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                              isActive
                                ? "border-indigo-500 bg-indigo-500/15 text-foreground"
                                : sec.isCompleted
                                ? "border-emerald-500/30 bg-emerald-950/15 text-emerald-300"
                                : "border-white/10 bg-card/40 text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            {sec.isCompleted ? (
                              <CheckCircle2 className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <span className="w-3.5 h-3.5 rounded-full bg-white/10 flex items-center justify-center text-[9px]">
                                {secIdx + 1}
                              </span>
                            )}
                            <span>{pickLocalized(sec.title, lang) || (isAr ? typeMeta.ar : typeMeta.en)}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Active Section Content */}
                    {activeSession?.id === session.id && activeSection && (
                      <SectionContentCard
                        section={activeSection}
                        sectionIndex={activeSecIdx}
                        totalSections={session.sections.length}
                        unit={unit}
                        isAr={isAr}
                        lang={lang}
                        markingSection={markingSection}
                        handleCompleteSection={handleCompleteSection}
                        onPrev={activeSecIdx > 0 ? () => selectSection(sessIdx, activeSecIdx - 1) : undefined}
                        onNext={activeSecIdx < session.sections.length - 1 ? () => selectSection(sessIdx, activeSecIdx + 1) : undefined}
                      />
                    )}

                    {/* Session Knowledge Check */}
                    {session.requiresAssessment && (
                      <SessionKnowledgeCheck
                        sessionId={session.id}
                        pathId={pathId}
                        lang={lang}
                        requiresAssessment={session.requiresAssessment}
                        assessmentQuestionCount={session.assessmentQuestionCount}
                        passPercentage={session.passPercentage}
                        mappedQuestionsCount={session.mappedQuestionsCount ?? 0}
                        isCompleted={session.isCompleted}
                        assessmentPassed={session.assessmentPassed}
                        sectionsComplete={sessRequiredComplete}
                        canPreview={canPreview}
                        onAssessmentCompleted={async (res) => {
                          await fetchUnit();
                          if (res.passed && res.unlockedNextSessionId) {
                            const nextIdx = sessIdx + 1;
                            if (nextIdx < unit.sessions.length) {
                              setExpandedSessions((prev) => new Set([...prev, nextIdx]));
                            }
                          }
                        }}
                      />
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        );
      })}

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
      {/* Section Navigation Pills */}
      <div className="flex flex-wrap gap-2">
        {unit.sections.map((sec, idx) => {
          const isActive = idx === activeIdx;
          const typeMeta = SECTION_TYPE_LABELS[sec.type] || { en: sec.type, ar: sec.type };
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => selectSection(idx)}
              className={`flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                isActive
                  ? "border-indigo-500 bg-indigo-500/15 text-foreground"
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

      {/* Active Section Content Card */}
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

      {/* Unit Mastery Final Assessment */}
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
   SHARED: Section Content Card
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
  onNext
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
}) {
  return (
    <Card className="border-white/10 bg-card/70">
      <CardHeader className="border-b border-white/5 pb-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs gap-1">
              {section.type === "code" ? (
                <Code2 className="h-3.5 w-3.5 text-cyan-400" />
              ) : section.type === "interactive" ? (
                <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              ) : (
                <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
              )}
              {pickLocalized(
                SECTION_TYPE_LABELS[section.type] || section.type,
                lang
              )}
            </Badge>
            {section.isCompleted && (
              <Badge variant="success" className="gap-1 text-xs">
                <CheckCircle2 className="h-3 w-3" />
                {isAr ? "مكتمل" : "Completed"}
              </Badge>
            )}
          </div>

          <span className="text-xs text-muted-foreground">
            {isAr
              ? `القسم ${sectionIndex + 1} من ${totalSections}`
              : `Section ${sectionIndex + 1} of ${totalSections}`}
          </span>
        </div>
        <CardTitle className="text-2xl mt-2">
          {pickLocalized(section.title, lang)}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-6 space-y-6">
        {/* Rich Markdown Prose */}
        {pickLocalized(section.content, lang) && (
          <div className="space-y-3 text-sm md:text-base leading-relaxed text-slate-200">
            <ReactMarkdown
              components={{
                h2: ({ children }) => (
                  <h2 className="text-lg font-bold text-white mt-4 mb-2">{children}</h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-base font-semibold text-indigo-300 mt-3 mb-1.5">{children}</h3>
                ),
                p: ({ children }) => <p className="leading-relaxed text-slate-200">{children}</p>,
                ul: ({ children }) => (
                  <ul className="list-disc list-inside space-y-1.5 text-slate-200 ps-2">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside space-y-1.5 text-slate-200 ps-2">{children}</ol>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold text-white">{children}</strong>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="border-s-2 border-indigo-500 ps-3 italic text-slate-300">
                    {children}
                  </blockquote>
                ),
                pre: ({ children }) => (
                  <pre
                    dir="ltr"
                    className="rounded-lg bg-slate-950 border border-white/10 p-3.5 text-xs md:text-sm text-cyan-200 overflow-x-auto font-mono text-left leading-relaxed whitespace-pre"
                  >
                    {children}
                  </pre>
                ),
                code: ({ className, children }) => {
                  const isBlock = Boolean(className) || String(children).includes("\n");
                  if (isBlock) {
                    return <code dir="ltr" className="font-mono text-xs md:text-sm text-cyan-200">{children}</code>;
                  }
                  return (
                    <code
                      dir="ltr"
                      className="inline-block rounded bg-slate-900 border border-white/10 px-1.5 py-0.5 font-mono text-xs text-cyan-300"
                    >
                      {children}
                    </code>
                  );
                }
              }}
            >
              {pickLocalized(section.content, lang)}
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
            explanation={
              section.codeExplanation ? pickLocalized(section.codeExplanation, lang) : null
            }
            isAr={isAr}
          />
        )}

        {/* Interactive Lab */}
        {section.type === "interactive" && (
          <div className="rounded-xl border border-indigo-500/25 bg-slate-950/60 p-4">
            <InteractiveRegistry
              unitId={unit.id}
              moduleId={section.interactiveModuleId || unit.interactiveModuleIds?.[0]}
            />
          </div>
        )}

        {/* Inline Checkpoint Questions OR Direct Mark Complete */}
        {unit.isSubscriptionLocked ? (
          <div className="pt-2 flex justify-end">
            <Button asChild variant="outline" className="border-indigo-500/40 text-indigo-300">
              <Link href="/plans">
                <Lock className="h-4 w-4 me-2" />
                {isAr ? "قم بالترقية لإكمال هذا القسم" : "Upgrade Plan to Complete"}
              </Link>
            </Button>
          </div>
        ) : section.inlineQuestions && section.inlineQuestions.length > 0 ? (
          <SectionQuestions
            key={section.id}
            sectionId={section.id}
            questions={section.inlineQuestions}
            lang={lang}
            alreadyPassed={section.checkpointPassed}
            onVerifyAnswers={handleCompleteSection}
          />
        ) : (
          <div className="pt-2 flex justify-end">
            <Button
              disabled={markingSection === section.id || section.isCompleted}
              variant={section.isCompleted ? "outline" : "default"}
              className={!section.isCompleted ? "bg-emerald-600 hover:bg-emerald-700 text-white" : ""}
              onClick={() => handleCompleteSection(section.id)}
            >
              {markingSection === section.id ? (
                <Loader2 className="h-4 w-4 me-2 animate-spin" />
              ) : (
                <CheckCircle2 className="h-4 w-4 me-2" />
              )}
              {section.isCompleted
                ? (isAr ? "تم إكمال هذا القسم" : "Section Marked Complete")
                : (isAr ? "تحديد القسم كمكتمل" : "Mark Section Complete")}
            </Button>
          </div>
        )}

        {/* Section Prev / Next Footer */}
        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <Button
            variant="outline"
            disabled={!onPrev}
            onClick={onPrev}
          >
            <ArrowLeft className="h-4 w-4 me-1.5 rtl:rotate-180" />
            {isAr ? "القسم السابق" : "Previous Section"}
          </Button>

          <Button
            variant="outline"
            disabled={!onNext}
            onClick={onNext}
          >
            {isAr ? "القسم التالي" : "Next Section"}
            <ArrowRight className="h-4 w-4 ms-1.5 rtl:rotate-180" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
