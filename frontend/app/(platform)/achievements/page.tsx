"use client";

import React, { useEffect, useMemo, useState } from "react";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useI18n } from "@/lib/i18n/i18n-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Award,
  Calendar,
  CheckCircle2,
  Flame,
  Lock,
  Sparkles,
  Trophy,
  Loader2,
  X
} from "lucide-react";

interface AchievementItemDto {
  id: string;
  code: string;
  name: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  category: string;
  threshold: number;
  currentProgress: number;
  xpReward: number;
  unlocked: boolean;
  earnedAt?: string | null;
}

interface AchievementsSummaryDto {
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  unlockedCount: number;
  totalCount: number;
  achievements: AchievementItemDto[];
}

export default function AchievementsPage() {
  const { language: lang } = useI18n();
  const isAr = lang === "ar";

  const [data, setData] = useState<AchievementsSummaryDto | null>(null);
  const [filter, setFilter] = useState<"all" | "unlocked" | "locked">("all");
  const [selectedAch, setSelectedAch] = useState<AchievementItemDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedAch) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedAch(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedAch]);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await apiClient.get<AchievementsSummaryDto>("/api/achievements/my");
        if (active) setData(res.data);
      } catch (err: any) {
        if (active) setError(getApiErrorMessage(err, isAr ? "تعذر تحميل الإنجازات." : "Failed to load achievements."));
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [isAr]);

  const filtered = useMemo(() => {
    const items = data?.achievements || [];
    if (filter === "unlocked") return items.filter((a) => a.unlocked);
    if (filter === "locked") return items.filter((a) => !a.unlocked);
    return items;
  }, [data, filter]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-14" dir={isAr ? "rtl" : "ltr"}>
      <header className="flex flex-col gap-4 pb-6 border-b border-white/[0.07] md:flex-row md:items-end md:justify-between">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-300">
            <Trophy className="h-3.5 w-3.5" />
            {isAr ? "سجل الإنجازات والأوسمة" : "Gamification & Achievements"}
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {isAr ? "إنجازاتك ونقاط الخبرة" : "Your Achievements & Streaks"}
          </h1>
          <p className="text-sm text-zinc-400 max-w-2xl">
            {isAr
              ? "تُحتسب الأوسمة تلقائياً بناءً على إتقان الوحدات، نتائج الاختبارات، وسلسلة التعلّم اليومية."
              : "Badges unlock automatically from verified unit completions, mastery quizzes, and active study streaks."}
          </p>
        </div>

        <div className="flex items-baseline gap-2 rounded-xl border border-white/[0.08] bg-zinc-900/50 px-4 py-2.5 self-start md:self-auto shrink-0">
          <span className="text-xs text-zinc-400">{isAr ? "نسبة الفتح:" : "Unlocked:"}</span>
          <span className="text-lg font-bold text-amber-300 tabular-nums">
            {data?.totalCount ? Math.round(((data.unlockedCount ?? 0) / data.totalCount) * 100) : 0}%
          </span>
        </div>
      </header>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Top Metrics Strip */}
      <section className="grid grid-cols-1 gap-0 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-zinc-900/45">
        <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-zinc-400">{isAr ? "الأوسمة المفتوحة" : "Unlocked Badges"}</p>
            <p className="text-2xl font-bold mt-1 text-white tabular-nums">
              {data?.unlockedCount ?? 0}{" "}
              <span className="text-sm font-medium text-zinc-500">/ {data?.totalCount ?? 0}</span>
            </p>
          </div>
          <Award className="h-5 w-5 text-amber-400 shrink-0" />
        </div>

        <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-zinc-400">{isAr ? "مجموع XP" : "Total XP"}</p>
            <p className="text-2xl font-bold mt-1 text-white tabular-nums">
              {(data?.totalXp ?? 0).toLocaleString()} XP
            </p>
          </div>
          <Sparkles className="h-5 w-5 text-indigo-400 shrink-0" />
        </div>

        <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs text-zinc-400">{isAr ? "السلسلة الحالية / الأطول" : "Current / Longest Streak"}</p>
            <p className="text-2xl font-bold mt-1 text-white tabular-nums">
              {data?.currentStreak ?? 0} / {data?.longestStreak ?? 0}{" "}
              <span className="text-sm font-medium text-zinc-400">{isAr ? "يوم" : "days"}</span>
            </p>
          </div>
          <Flame className="h-5 w-5 text-orange-400 shrink-0" />
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            ["all", isAr ? "الكل" : "All"],
            ["unlocked", isAr ? "المكتسبة" : "Unlocked"],
            ["locked", isAr ? "قيد التقدم" : "In Progress"]
          ] as const
        ).map(([key, label]) => (
          <Button
            key={key}
            size="sm"
            variant={filter === key ? "default" : "outline"}
            onClick={() => setFilter(key)}
            className={filter === key ? "bg-indigo-600 text-white" : ""}
          >
            {label}
          </Button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((ach) => {
          const pct = ach.threshold > 0 ? Math.min(100, Math.round((ach.currentProgress / ach.threshold) * 100)) : 0;

          // Smooth progressive visual identity proportional to achievement completion
          const tier = ach.unlocked
            ? {
                card: "border-amber-400/50 bg-amber-950/20 hover:border-amber-300/70",
                bar: "bg-amber-400",
                accent: "text-amber-300",
                statusLabel: isAr ? "مكتمل 100%" : "Unlocked (100%)",
                badgeCls: "border-amber-400/40 bg-amber-500/15 text-amber-200"
              }
            : pct >= 70
            ? {
                card: "border-emerald-500/45 bg-emerald-950/15 hover:border-emerald-400/65",
                bar: "bg-emerald-400",
                accent: "text-emerald-300",
                statusLabel: isAr ? `اقتربت (${pct}%)` : `Almost there (${pct}%)`,
                badgeCls: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
              }
            : pct >= 35
            ? {
                card: "border-sky-500/40 bg-sky-950/15 hover:border-sky-400/60",
                bar: "bg-sky-400",
                accent: "text-sky-300",
                statusLabel: isAr ? `جاري التقدم (${pct}%)` : `In stride (${pct}%)`,
                badgeCls: "border-sky-500/35 bg-sky-500/10 text-sky-300"
              }
            : pct > 0
            ? {
                card: "border-indigo-500/30 bg-indigo-950/10 hover:border-indigo-400/50",
                bar: "bg-indigo-400",
                accent: "text-indigo-300",
                statusLabel: isAr ? `بداية التقدم (${pct}%)` : `Started (${pct}%)`,
                badgeCls: "border-indigo-500/30 bg-indigo-500/10 text-indigo-300"
              }
            : {
                card: "border-white/10 bg-zinc-950/80 hover:border-white/25",
                bar: "bg-zinc-600",
                accent: "text-zinc-400",
                statusLabel: isAr ? "لم يبدأ بعد (0%)" : "Not started yet (0%)",
                badgeCls: "border-white/15 bg-white/[0.03] text-zinc-400"
              };

          return (
            <Card
              key={ach.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedAch(ach)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedAch(ach);
                }
              }}
              className={`group relative overflow-hidden rounded-2xl border cursor-pointer transition-all duration-200 hover:-translate-y-0.5 ${tier.card}`}
            >
              <CardHeader className="relative pb-3">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className={`gap-1 ${tier.badgeCls}`}>
                    {ach.unlocked ? <CheckCircle2 className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                    {ach.category}
                  </Badge>
                  <Badge variant="secondary" className="bg-indigo-500/15 text-indigo-300">
                    +{ach.xpReward} XP
                  </Badge>
                </div>
                <CardTitle className={`text-lg mt-2 transition-colors ${ach.unlocked ? "text-amber-200" : "text-white"}`}>
                  {isAr ? ach.titleAr : ach.name}
                </CardTitle>
                <CardDescription className="line-clamp-2 text-zinc-400">
                  {isAr ? ach.descriptionAr : ach.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="relative space-y-2">
                <div className="flex justify-between text-xs text-zinc-400">
                  <span>{isAr ? "التقدم" : "Progress"}</span>
                  <span className={`tabular-nums font-medium ${tier.accent}`}>
                    {Math.min(ach.currentProgress, ach.threshold)} / {ach.threshold}
                  </span>
                </div>
                <Progress value={pct} className="h-2 bg-zinc-900" indicatorClassName={tier.bar} />
                <div className="flex items-center justify-between pt-1">
                  {ach.unlocked && ach.earnedAt ? (
                    <p className="text-[11px] text-amber-300">
                      {isAr ? "اكتُسب في: " : "Earned on "}
                      {new Date(ach.earnedAt).toLocaleDateString()}
                    </p>
                  ) : (
                    <span className={`text-[11px] font-medium ${tier.accent}`}>
                      {tier.statusLabel}
                    </span>
                  )}
                  <span className="text-[11px] text-indigo-300/80 group-hover:text-indigo-300 transition-colors">
                    {isAr ? "عرض التفاصيل" : "Details"}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Achievement Detail Modal (Scrollable + Click-Outside Dismiss) */}
      {selectedAch && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain touch-pan-y p-4 sm:p-6 animate-in fade-in duration-150"
          onClick={() => setSelectedAch(null)}
        >
          <div className="min-h-full flex items-center justify-center">
            <div
              data-lenis-prevent
              role="dialog"
              aria-modal="true"
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full max-w-md max-h-[88dvh] flex flex-col overflow-hidden rounded-3xl border shadow-[0_32px_90px_rgba(0,0,0,0.85)] bg-neutral-950/95 ${
                selectedAch.unlocked ? "border-amber-400/40" : "border-white/15"
              }`}
            >
              <div className="pointer-events-none absolute -top-20 start-1/2 -translate-x-1/2 h-44 w-44 rounded-full blur-3xl bg-amber-500/15" />

              <div className="shrink-0 flex items-center justify-between px-6 pt-5 pb-3 border-b border-white/10">
                <Badge variant={selectedAch.unlocked ? "success" : "outline"} className="gap-1.5 text-xs">
                  {selectedAch.unlocked ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                  {selectedAch.category}
                </Badge>
                <button
                  type="button"
                  onClick={() => setSelectedAch(null)}
                  className="p-1.5 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y p-6 space-y-5 text-center [scrollbar-width:thin]"
              >
                <div
                  className={`mx-auto h-20 w-20 rounded-3xl flex items-center justify-center border shadow-xl ${
                    selectedAch.unlocked
                      ? "bg-gradient-to-br from-amber-500/25 to-orange-500/15 border-amber-400/40 text-amber-300 shadow-amber-950/50"
                      : "bg-white/[0.04] border-white/10 text-neutral-400"
                  }`}
                >
                  {selectedAch.unlocked ? <Trophy className="h-10 w-10" /> : <Award className="h-10 w-10 opacity-60" />}
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-black text-white leading-snug">
                    {isAr ? selectedAch.titleAr : selectedAch.name}
                  </h2>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {isAr ? selectedAch.descriptionAr : selectedAch.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-start">
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                    <p className="text-[11px] text-neutral-400">{isAr ? "المكافأة" : "XP Reward"}</p>
                    <p className="text-lg font-black text-indigo-300 mt-0.5">+{selectedAch.xpReward} XP</p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3.5">
                    <p className="text-[11px] text-neutral-400">{isAr ? "الحالة" : "Status"}</p>
                    <p className={`text-sm font-bold mt-1 ${selectedAch.unlocked ? "text-emerald-400" : "text-amber-300"}`}>
                      {selectedAch.unlocked ? (isAr ? "مكتمل ومفتوح" : "Unlocked") : isAr ? "قيد الإنجاز" : "In Progress"}
                    </p>
                  </div>
                </div>

                {(() => {
                  const pct =
                    selectedAch.threshold > 0
                      ? Math.min(100, Math.round((selectedAch.currentProgress / selectedAch.threshold) * 100))
                      : 0;
                  const remaining = Math.max(0, selectedAch.threshold - selectedAch.currentProgress);
                  return (
                    <div className="rounded-2xl border border-white/10 bg-black/40 p-4 space-y-2.5 text-start">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-neutral-300 font-medium">
                          {isAr ? "تقدم المتطلب" : "Requirement Progress"}
                        </span>
                        <span className="font-mono font-bold text-white tabular-nums">
                          {Math.min(selectedAch.currentProgress, selectedAch.threshold)} / {selectedAch.threshold} ({pct}%)
                        </span>
                      </div>
                      <Progress value={pct} className="h-2.5" />
                      {selectedAch.unlocked && selectedAch.earnedAt ? (
                        <div className="flex items-center gap-1.5 text-xs text-emerald-400 pt-1">
                          <Calendar className="h-3.5 w-3.5 shrink-0" />
                          <span>
                            {isAr ? "تاريخ الحصول: " : "Unlocked on "}
                            {new Date(selectedAch.earnedAt).toLocaleDateString()}
                          </span>
                        </div>
                      ) : (
                        <p className="text-xs text-neutral-400 pt-1">
                          {isAr
                            ? `متبقي لك ${remaining} لإتمام هذا الوسام وربح +${selectedAch.xpReward} XP.`
                            : `${remaining} remaining to unlock this badge and earn +${selectedAch.xpReward} XP.`}
                        </p>
                      )}
                    </div>
                  );
                })()}

                <Button
                  type="button"
                  onClick={() => setSelectedAch(null)}
                  className="w-full rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/10"
                >
                  {isAr ? "إغلاق" : "Close"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
