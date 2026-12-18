"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { RevisionService, type RevisionQueueResponseDto } from "@/lib/api/revision.service";
import { ProjectsService, type ProjectSubmissionDto } from "@/lib/api/projects.service";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/i18n-context";
import { pickLocalized, CATEGORY_LABELS } from "@/lib/i18n/platform-labels";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Flame,
  Trophy,
  BookOpen,
  Clock,
  ArrowRight,
  Compass,
  Layers,
  Target,
  Crown,
  Loader2,
  Brain,
  FolderGit2,
  ChevronRight,
  Check
} from "lucide-react";
import { AiMentorLogo } from "@/components/ai/ai-mentor-logo";

interface PathSummaryItem {
  id: string;
  title: { en: string; ar: string };
  category: string;
  totalUnits: number;
  completedUnits: number;
  progressPercent: number;
  nextUnitId?: string | null;
}

interface RecentActivityItem {
  id: string;
  type: string;
  note?: string | null;
  xpAmount: number;
  createdAt: string;
}

interface DiagnosticSnapshot {
  sessionId?: string;
  overallScore?: number;
  maxScore?: number;
  percentage?: number;
  recommendedLevel?: string;
  strongDomains?: string[];
  weakDomains?: string[];
  recommendedPaths?: Array<{
    pathId: string;
    title: { en: string; ar: string };
    reason: { en: string; ar: string };
    startUnitId: string;
    priority: number;
  }>;
}

interface DashboardResponse {
  totalXp: number;
  level: string;
  currentStreak: number;
  longestStreak: number;
  completedUnitsCount: number;
  totalUnitsCount: number;
  completedUnitIds: string[];
  totalStudySeconds: number;
  assessmentsCompleted: number;
  averageAssessmentScore: number;
  unlockedAchievementsCount: number;
  totalAchievementsCount: number;
  recentActivity: RecentActivityItem[];
  pathSummaries: PathSummaryItem[];
  latestDiagnostic?: DiagnosticSnapshot | null;
  diagnosticEvaluatedAt?: string | null;
}

interface MySubscriptionSummary {
  planId: string;
  planName: string;
  status: string;
  billingInterval: string;
  paymentStatus: string;
}

function MiniProgressRing({
  percent,
  size = 34,
  stroke = 3,
  done = false
}: {
  percent: number;
  size?: number;
  stroke?: number;
  done?: boolean;
}) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(100, percent));
  const offset = circ - (clamped / 100) * circ;

  return (
    <div
      className="relative flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={done ? "#34d399" : "#818cf8"}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          className="transition-all duration-500 ease-out"
        />
      </svg>
      {done ? (
        <Check className="absolute h-3.5 w-3.5 text-emerald-400" />
      ) : (
        <span className="absolute text-[9px] font-semibold text-zinc-300 tabular-nums">
          {Math.round(clamped)}
        </span>
      )}
    </div>
  );
}

function formatStudyDuration(totalSeconds: number, isAr: boolean): string {
  const mins = Math.max(0, Math.round(totalSeconds / 60));
  if (mins < 60) return isAr ? `${mins} د` : `${mins}m`;
  const hrs = Math.floor(mins / 60);
  const rem = mins % 60;
  if (rem === 0) return isAr ? `${hrs} س` : `${hrs}h`;
  return isAr ? `${hrs} س ${rem} د` : `${hrs}h ${rem}m`;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { language: lang } = useI18n();
  const isAr = lang === "ar";

  const [data, setData] = useState<DashboardResponse | null>(null);
  const [subscription, setSubscription] = useState<MySubscriptionSummary | null>(null);
  const [revisionQueue, setRevisionQueue] = useState<RevisionQueueResponseDto | null>(null);
  const [submissions, setSubmissions] = useState<ProjectSubmissionDto[]>([]);
  const [pathTab, setPathTab] = useState<"active" | "all" | "done">("active");
  const [showAllTracks, setShowAllTracks] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [dashRes, subRes, revRes, projRes] = await Promise.all([
          apiClient.get<DashboardResponse>("/api/progress/dashboard"),
          apiClient.get<MySubscriptionSummary>("/api/subscriptions/my").catch(() => null),
          RevisionService.getQueue().catch(() => null),
          ProjectsService.getMySubmissions().catch(() => [])
        ]);
        if (!active) return;
        setData(dashRes.data);
        if (subRes?.data) setSubscription(subRes.data);
        if (revRes) setRevisionQueue(revRes);
        setSubmissions(projRes || []);
      } catch (err: any) {
        if (active) {
          setError(
            getApiErrorMessage(
              err,
              isAr ? "تعذر تحميل بيانات لوحة المتابعة." : "Could not load dashboard metrics."
            )
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [isAr]);

  const pathSummaries = data?.pathSummaries || [];

  const nextRecommendation = useMemo(() => {
    const started = pathSummaries.find((p) => p.completedUnits > 0 && p.completedUnits < p.totalUnits && p.nextUnitId);
    if (started) return started;
    return pathSummaries.find((p) => p.nextUnitId) || pathSummaries[0] || null;
  }, [pathSummaries]);

  const filteredTracks = useMemo(() => {
    if (pathTab === "done") {
      return pathSummaries.filter((p) => p.totalUnits > 0 && p.completedUnits >= p.totalUnits);
    }
    if (pathTab === "active") {
      const inProgress = pathSummaries.filter((p) => p.completedUnits > 0 && p.completedUnits < p.totalUnits);
      return inProgress.length > 0 ? inProgress : pathSummaries.slice(0, 6);
    }
    return pathSummaries;
  }, [pathSummaries, pathTab]);

  const visibleTracks = showAllTracks ? filteredTracks : filteredTracks.slice(0, 6);

  const overallProgress =
    data && data.totalUnitsCount > 0 ? Math.round((data.completedUnitsCount / data.totalUnitsCount) * 100) : 0;
  const submittedProjectsCount = submissions.filter(
    (s) => s.status === "Submitted" || s.status === "Reviewed"
  ).length;
  const dueCount = revisionQueue?.dueCount ?? 0;

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-zinc-400" />
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-14" dir={isAr ? "rtl" : "ltr"}>
      {/* Clean Workspace Header */}
      <header className="flex flex-col gap-4 pb-6 border-b border-white/[0.07] sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-1.5 font-medium text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
              {data?.level || "Beginner"}
            </span>
            {subscription && (
              <>
                <span className="text-zinc-600">•</span>
                <span className="inline-flex items-center gap-1 text-zinc-300">
                  <Crown className="h-3 w-3 text-amber-400" />
                  {subscription.planName}
                  {subscription.status === "PendingApproval" && (
                    <span className="text-amber-300">
                      {isAr ? " (بانتظار التفعيل)" : " (Pending)"}
                    </span>
                  )}
                </span>
              </>
            )}
            <span className="text-zinc-600">•</span>
            <span className="tabular-nums">
              {submittedProjectsCount} {isAr ? "مشاريع مرسلة" : "projects shipped"}
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {isAr
              ? `أهلاً بعودتك، ${user?.displayName || user?.username || "متعلم"}`
              : `Welcome back, ${user?.displayName || user?.username || "Learner"}`}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="h-9 rounded-xl border-white/10 bg-white/[0.03] text-zinc-200 hover:bg-white/[0.08] hover:text-white"
          >
            <Link href="/assessment">
              <Target className="h-3.5 w-3.5 me-1.5 text-zinc-400" />
              {isAr ? "اختبار المستوى" : "Skill Check"}
            </Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="h-9 rounded-xl bg-white text-zinc-950 hover:bg-zinc-200 font-semibold px-4"
          >
            <Link href={nextRecommendation?.nextUnitId ? `/roadmap/unit/${nextRecommendation.nextUnitId}` : "/roadmap"}>
              {isAr ? "استكمل التعلم" : "Continue Learning"}
              <ArrowRight className="h-3.5 w-3.5 ms-1.5 rtl:rotate-180" />
            </Link>
          </Button>
        </div>
      </header>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Unified Telemetry Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-zinc-900/45">
        <div className="p-4 sm:p-5 space-y-2">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>{isAr ? "تقدم المنهج" : "Curriculum"}</span>
            <BookOpen className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white tabular-nums">{overallProgress}%</span>
            <span className="text-xs text-zinc-400 tabular-nums">
              {data?.completedUnitsCount ?? 0}/{data?.totalUnitsCount ?? 0} {isAr ? "وحدة" : "units"}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>{isAr ? "نقاط الخبرة" : "Experience"}</span>
            <Layers className="h-3.5 w-3.5 text-indigo-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">
            {(data?.totalXp ?? 0).toLocaleString()} <span className="text-sm font-medium text-zinc-400">XP</span>
          </div>
          <p className="text-xs text-zinc-500">
            {isAr ? `الرتبة: ${data?.level || "Beginner"}` : `Rank: ${data?.level || "Beginner"}`}
          </p>
        </div>

        <div className="p-4 sm:p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>{isAr ? "الاستمرارية" : "Study Streak"}</span>
            <Flame className="h-3.5 w-3.5 text-orange-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">
            {data?.currentStreak ?? 0}{" "}
            <span className="text-sm font-medium text-zinc-400">{isAr ? "يوم" : "days"}</span>
          </div>
          <p className="text-xs text-zinc-500 tabular-nums">
            {isAr ? `الأطول: ${data?.longestStreak ?? 0} يوم` : `Best: ${data?.longestStreak ?? 0} days`}
          </p>
        </div>

        <div className="p-4 sm:p-5 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-zinc-400">
            <span>{isAr ? "الأوسمة والتقييم" : "Badges & Mastery"}</span>
            <Trophy className="h-3.5 w-3.5 text-amber-400" />
          </div>
          <div className="text-2xl font-bold text-white tabular-nums">
            {data?.unlockedAchievementsCount ?? 0}
            <span className="text-sm font-medium text-zinc-500">/{data?.totalAchievementsCount ?? 0}</span>
          </div>
          <p className="text-xs text-zinc-500 tabular-nums">
            {Math.round(data?.averageAssessmentScore ?? 0)}% {isAr ? "متوسط" : "avg"} •{" "}
            {formatStudyDuration(data?.totalStudySeconds ?? 0, isAr)}
          </p>
        </div>
      </section>

      {/* Active Focus + Recall & Shortcuts Split */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Up Next + Optional Diagnostic Baseline */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          {nextRecommendation && (
            <div className="flex-1 rounded-2xl border border-white/[0.08] bg-zinc-900/55 p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300">
                    <Compass className="h-3.5 w-3.5" />
                    {isAr ? "المحطة التالية لك" : "Up Next in Your Plan"}
                  </div>
                  <h2 className="text-lg sm:text-xl font-bold text-white">
                    {pickLocalized(nextRecommendation.title, lang)}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-400 tabular-nums">
                    {isAr
                      ? `أنجزت ${nextRecommendation.completedUnits} من ${nextRecommendation.totalUnits} وحدة في هذا المسار`
                      : `${nextRecommendation.completedUnits} of ${nextRecommendation.totalUnits} units completed in this track`}
                  </p>
                </div>

                <MiniProgressRing
                  percent={nextRecommendation.progressPercent}
                  size={52}
                  stroke={4}
                  done={nextRecommendation.progressPercent >= 100}
                />
              </div>

              <div className="space-y-3">
                <div className="h-1.5 w-full rounded-full bg-white/[0.06] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-400 transition-all duration-500"
                    style={{ width: `${Math.min(100, Math.max(0, nextRecommendation.progressPercent))}%` }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <Link
                    href={`/roadmap?path=${nextRecommendation.id}`}
                    className="text-xs font-medium text-zinc-400 hover:text-white transition-colors"
                  >
                    {isAr ? "استعراض تفاصيل المسار" : "Inspect full track"}
                  </Link>

                  <Button
                    asChild
                    size="sm"
                    className="rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-4"
                  >
                    <Link
                      href={
                        nextRecommendation.nextUnitId
                          ? `/roadmap/unit/${nextRecommendation.nextUnitId}`
                          : `/roadmap?path=${nextRecommendation.id}`
                      }
                    >
                      {nextRecommendation.nextUnitId
                        ? isAr
                          ? "ابدأ الوحدة الآن"
                          : "Resume Unit"
                        : isAr
                          ? "فتح المسار"
                          : "Open Track"}
                      <ArrowRight className="h-3.5 w-3.5 ms-1.5 rtl:rotate-180" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          )}

          {data?.latestDiagnostic && (
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {isAr ? "توصية التقييم التشخيصي" : "Diagnostic Fit"}
                  </span>
                  <span className="text-zinc-500 tabular-nums">
                    {data.latestDiagnostic.percentage ?? 0}%
                  </span>
                </div>

                {data.latestDiagnostic.recommendedPaths?.[0] && (
                  <p className="text-sm font-semibold text-white truncate">
                    {pickLocalized(data.latestDiagnostic.recommendedPaths[0].title, lang)}
                  </p>
                )}

                <div className="flex flex-wrap gap-1.5">
                  {(data.latestDiagnostic.strongDomains || []).slice(0, 2).map((d) => (
                    <Badge
                      key={`s-${d}`}
                      variant="outline"
                      className="text-[11px] font-normal border-emerald-500/25 bg-emerald-500/5 text-emerald-300"
                      dir="ltr"
                    >
                      {d}
                    </Badge>
                  ))}
                  {(data.latestDiagnostic.weakDomains || []).slice(0, 2).map((d) => (
                    <Badge
                      key={`w-${d}`}
                      variant="outline"
                      className="text-[11px] font-normal border-white/10 bg-white/[0.03] text-zinc-300"
                      dir="ltr"
                    >
                      {isAr ? "تركيز: " : "Focus: "}
                      {d}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Button
                  asChild
                  size="sm"
                  variant="ghost"
                  className="text-xs text-zinc-400 hover:text-white"
                >
                  <Link href="/assessment">{isAr ? "إعادة" : "Retake"}</Link>
                </Button>
                {data.latestDiagnostic.recommendedPaths?.[0] && (
                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="rounded-xl border-white/15 bg-white/[0.04] hover:bg-white/[0.08] text-white"
                  >
                    <Link
                      href={`/roadmap/unit/${data.latestDiagnostic.recommendedPaths[0].startUnitId}?path=${data.latestDiagnostic.recommendedPaths[0].pathId}`}
                    >
                      {isAr ? "ابدأ" : "Start"}
                      <ArrowRight className="h-3.5 w-3.5 ms-1 rtl:rotate-180" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right: Daily Recall + Quick Workspace Grid */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/55 p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
                  <Brain className="h-3.5 w-3.5" />
                  {isAr ? "تنشيط الذاكرة" : "Daily Recall"}
                </div>
                <h3 className="text-base font-semibold text-white">
                  {dueCount > 0
                    ? isAr
                      ? `${dueCount} مفاهيم جاهزة للمراجعة`
                      : `${dueCount} concepts ready to review`
                    : isAr
                      ? "جولة 5 أسئلة سريعة (+20 XP)"
                      : "5-Question Recall Drill (+20 XP)"}
                </h3>
              </div>

              <Button
                asChild
                size="sm"
                variant="outline"
                className="rounded-xl border-amber-500/30 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20 shrink-0"
              >
                <Link href="/revision">
                  {isAr ? "ابدأ" : "Practice"}
                  <ArrowRight className="h-3.5 w-3.5 ms-1 rtl:rotate-180" />
                </Link>
              </Button>
            </div>

            {revisionQueue?.dueConcepts?.[0] ? (
              <div className="rounded-xl border border-white/[0.06] bg-zinc-950/60 px-3.5 py-2.5 flex items-center justify-between gap-3">
                <span className="text-xs text-zinc-300 truncate">
                  {revisionQueue.dueConcepts[0].title}
                </span>
                <span className="text-xs font-semibold text-amber-300 tabular-nums shrink-0">
                  {Math.round(revisionQueue.dueConcepts[0].masteryScore)}%
                </span>
              </div>
            ) : (
              <p className="text-xs text-zinc-400 leading-relaxed">
                {isAr
                  ? "مراجعة يومية سريعة تثبت المفاهيم وتحافظ على سلسلة أيامك."
                  : "Quick active recall keeps earlier topics fresh and maintains your streak."}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            <Link
              href="/projects"
              className="group rounded-xl border border-white/[0.08] bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-white/20 p-3 transition-all flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between">
                <FolderGit2 className="h-4 w-4 text-indigo-400" />
                <span className="text-[11px] font-medium text-zinc-400 tabular-nums">
                  {submittedProjectsCount}
                </span>
              </div>
              <span className="text-xs font-medium text-zinc-200 group-hover:text-white">
                {isAr ? "المشاريع" : "Projects"}
              </span>
            </Link>

            <Link
              href="/achievements"
              className="group rounded-xl border border-white/[0.08] bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-white/20 p-3 transition-all flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between">
                <Trophy className="h-4 w-4 text-amber-400" />
                <span className="text-[11px] font-medium text-zinc-400 tabular-nums">
                  {data?.unlockedAchievementsCount ?? 0}
                </span>
              </div>
              <span className="text-xs font-medium text-zinc-200 group-hover:text-white">
                {isAr ? "الإنجازات" : "Badges"}
              </span>
            </Link>

            <Link
              href="/ai"
              className="group rounded-xl border border-white/[0.08] bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-white/20 p-3 transition-all flex flex-col gap-1.5"
            >
              <AiMentorLogo className="h-4 w-4" />
              <span className="text-xs font-medium text-zinc-200 group-hover:text-white">
                {isAr ? "المرشد الذكي" : "AI Mentor"}
              </span>
            </Link>

            <Link
              href="/career"
              className="group rounded-xl border border-white/[0.08] bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-white/20 p-3 transition-all flex flex-col gap-1.5"
            >
              <Compass className="h-4 w-4 text-emerald-400" />
              <span className="text-xs font-medium text-zinc-200 group-hover:text-white">
                {isAr ? "الكارير" : "Career Fit"}
              </span>
            </Link>

            <Link
              href="/roadmap"
              className="group rounded-xl border border-white/[0.08] bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-white/20 p-3 transition-all flex flex-col gap-1.5"
            >
              <Layers className="h-4 w-4 text-violet-400" />
              <span className="text-xs font-medium text-zinc-200 group-hover:text-white">
                {isAr ? "خريطة التعلم" : "Roadmap"}
              </span>
            </Link>

            <Link
              href="/plans"
              className="group rounded-xl border border-white/[0.08] bg-zinc-900/40 hover:bg-zinc-900/80 hover:border-white/20 p-3 transition-all flex flex-col gap-1.5"
            >
              <Crown className="h-4 w-4 text-zinc-300" />
              <span className="text-xs font-medium text-zinc-200 group-hover:text-white">
                {isAr ? "الخطط" : "Plans"}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Tracks List + Recent Activity Feed */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Compact Interactive Track Rows */}
        <div className="lg:col-span-8 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-semibold text-white">
              {isAr ? "المسارات التعليمية" : "Learning Tracks"}
            </h2>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg border border-white/[0.08] bg-zinc-900/60 p-0.5 text-xs">
                {(
                  [
                    { id: "active", en: "Focus", ar: "النشطة" },
                    { id: "all", en: `All (${pathSummaries.length})`, ar: `الكل (${pathSummaries.length})` },
                    { id: "done", en: "Completed", ar: "المكتملة" }
                  ] as const
                ).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setPathTab(t.id);
                      setShowAllTracks(false);
                    }}
                    className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                      pathTab === t.id
                        ? "bg-white/[0.1] text-white"
                        : "text-zinc-400 hover:text-zinc-200"
                    }`}
                  >
                    {isAr ? t.ar : t.en}
                  </button>
                ))}
              </div>

              <Link
                href="/roadmap"
                className="text-xs font-medium text-zinc-400 hover:text-white transition-colors px-1.5"
              >
                {isAr ? "الخريطة" : "Roadmap"}
              </Link>
            </div>
          </div>

          {visibleTracks.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/40 p-6 text-sm text-zinc-400">
              {isAr
                ? "لا توجد مسارات مكتملة في هذا التبويب بعد."
                : "No tracks in this view yet. Switch to All to browse every path."}
            </div>
          ) : (
            <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/45 divide-y divide-white/[0.06] overflow-hidden">
              {visibleTracks.map((p) => {
                const cat = CATEGORY_LABELS[p.category] || { en: p.category, ar: p.category };
                const done = p.progressPercent >= 100;
                const href = p.nextUnitId ? `/roadmap/unit/${p.nextUnitId}` : `/roadmap?path=${p.id}`;
                return (
                  <Link
                    key={p.id}
                    href={href}
                    className="group flex items-center justify-between gap-4 px-4 sm:px-5 py-3.5 hover:bg-white/[0.03] transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <MiniProgressRing percent={p.progressPercent} done={done} />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-zinc-100 group-hover:text-white truncate">
                          {pickLocalized(p.title, lang)}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-zinc-500 mt-0.5">
                          <span>{isAr ? cat.ar : cat.en}</span>
                          <span>•</span>
                          <span className="tabular-nums">
                            {p.completedUnits}/{p.totalUnits} {isAr ? "وحدة" : "units"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <div className="hidden sm:block w-24 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${
                            done ? "bg-emerald-400" : "bg-indigo-400"
                          }`}
                          style={{ width: `${Math.min(100, Math.max(0, p.progressPercent))}%` }}
                        />
                      </div>
                      <ChevronRight className="h-4 w-4 text-zinc-600 group-hover:text-zinc-200 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
                    </div>
                  </Link>
                );
              })}

              {filteredTracks.length > 6 && (
                <button
                  type="button"
                  onClick={() => setShowAllTracks((v) => !v)}
                  className="w-full py-2.5 text-xs font-medium text-zinc-400 hover:text-white hover:bg-white/[0.02] transition-colors text-center"
                >
                  {showAllTracks
                    ? isAr
                      ? "عرض عدد أقل"
                      : "Show fewer tracks"
                    : isAr
                      ? `عرض كل المسارات (${filteredTracks.length})`
                      : `Show all ${filteredTracks.length} tracks`}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Clean Activity Timeline */}
        <div className="lg:col-span-4 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white flex items-center gap-2">
              <Clock className="h-4 w-4 text-zinc-400" />
              {isAr ? "آخر النشاط" : "Recent Activity"}
            </h2>
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-zinc-900/45 p-4 sm:p-5">
            {!data?.recentActivity || data.recentActivity.length === 0 ? (
              <div className="space-y-3 py-2">
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {isAr
                    ? "لم تسجّل نشاطاً بعد. افتح أول وحدة تعليمية لتبدأ بناء سجل تقدمك."
                    : "No activity recorded yet. Start your first unit to begin tracking progress."}
                </p>
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="rounded-xl border-white/10 bg-white/[0.03] text-xs"
                >
                  <Link href="/roadmap">{isAr ? "تصفح المسارات" : "Browse Roadmap"}</Link>
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {data.recentActivity.slice(0, 6).map((act, i) => (
                  <div key={act.id} className="relative flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="relative mt-1.5 flex flex-col items-center shrink-0">
                        <span className="h-2 w-2 rounded-full bg-emerald-400" />
                        {i < Math.min(data.recentActivity.length, 6) - 1 && (
                          <span className="mt-1 h-6 w-px bg-white/10" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-medium text-zinc-200 leading-snug line-clamp-2">
                          {act.note || act.type}
                        </p>
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                          {new Date(act.createdAt).toLocaleDateString(isAr ? "ar-EG" : "en-US", {
                            month: "short",
                            day: "numeric"
                          })}
                        </p>
                      </div>
                    </div>

                    {act.xpAmount > 0 && (
                      <span className="text-[11px] font-mono font-medium text-emerald-400 shrink-0 tabular-nums">
                        +{act.xpAmount} XP
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
