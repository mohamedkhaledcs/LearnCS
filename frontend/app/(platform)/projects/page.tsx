"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import {
  ProjectsService,
  type ProjectDetailsDto,
  type ProjectLinkValidationResultDto,
  type ProjectSubmissionDto,
  type ProjectSummaryDto
} from "@/lib/api/projects.service";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useI18n } from "@/lib/i18n/i18n-context";
import { DIFFICULTY_LABELS } from "@/lib/i18n/platform-labels";
import { AiMentorLogo } from "@/components/ai/ai-mentor-logo";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Globe,
  Loader2,
  Lock,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  X
} from "lucide-react";

type DifficultyFilter = "All" | "Beginner" | "Intermediate" | "Advanced";

interface QuotaProjectTierDto {
  entitlements: {
    planId: string;
    planName: string;
    allowIntermediateProjects: boolean;
    allowAdvancedProjects: boolean;
  };
}

export default function ProjectsPage() {
  const { language } = useI18n();
  const isAr = language === "ar";

  const [projects, setProjects] = useState<ProjectSummaryDto[]>([]);
  const [submissions, setSubmissions] = useState<ProjectSubmissionDto[]>([]);
  const [quota, setQuota] = useState<QuotaProjectTierDto | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [difficultyFilter, setDifficultyFilter] = useState<DifficultyFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [details, setDetails] = useState<ProjectDetailsDto | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  const [repoUrl, setRepoUrl] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [validatingAi, setValidatingAi] = useState(false);
  const [aiValidation, setAiValidation] = useState<ProjectLinkValidationResultDto | null>(null);
  const [submitMessage, setSubmitMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const closeProjectWorkspace = React.useCallback(() => {
    setSelectedSlug(null);
    setDetails(null);
    setAiValidation(null);
    setSubmitMessage(null);
  }, []);

  useEffect(() => {
    if (!selectedSlug) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProjectWorkspace();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedSlug, closeProjectWorkspace]);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [projList, mySubs, qRes] = await Promise.all([
          ProjectsService.getPublished(),
          ProjectsService.getMySubmissions().catch(() => []),
          apiClient.get<QuotaProjectTierDto>("/api/subscriptions/quotas").catch(() => null)
        ]);
        if (!active) return;
        setProjects(projList);
        setSubmissions(mySubs);
        if (qRes?.data) setQuota(qRes.data);
      } catch (err: any) {
        if (active) {
          setError(
            getApiErrorMessage(
              err,
              isAr ? "تعذر تحميل قائمة المشاريع العملية." : "Could not load practical projects."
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

  const submissionByProjectId = useMemo(() => {
    const map = new Map<string, ProjectSubmissionDto>();
    for (const s of submissions) {
      map.set(s.projectId, s);
    }
    return map;
  }, [submissions]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      if (difficultyFilter !== "All" && p.difficulty.toLowerCase() !== difficultyFilter.toLowerCase()) {
        return false;
      }
      if (q) {
        const text = `${p.title} ${p.description || ""} ${p.slug}`.toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [projects, difficultyFilter, searchQuery]);

  const openProjectWorkspace = async (project: ProjectSummaryDto) => {
    setSelectedSlug(project.slug);
    setDetailsLoading(true);
    setSubmitMessage(null);
    setAiValidation(null);
    const existingSub = submissionByProjectId.get(project.id);
    setRepoUrl(existingSub?.repositoryUrl || "");
    setLiveUrl(existingSub?.liveUrl || "");
    setNotes(existingSub?.notes || "");
    try {
      const full = await ProjectsService.getBySlug(project.slug);
      setDetails(full);
    } catch {
      setDetails({
        ...project,
        instructions: project.description || "",
        requiredConceptIds: []
      });
    } finally {
      setDetailsLoading(false);
    }
  };

  const handleValidateWithAi = async (): Promise<ProjectLinkValidationResultDto | null> => {
    if (!details || validatingAi) return null;
    if (!repoUrl.trim() && !liveUrl.trim()) {
      setSubmitMessage({
        type: "err",
        text: isAr
          ? "أدخل رابط المستودع أو المعاينة الحية أولاً لفحصه بالذكاء الاصطناعي."
          : "Please enter a repository or live URL before verifying with AI."
      });
      return null;
    }
    setValidatingAi(true);
    setSubmitMessage(null);
    try {
      const result = await ProjectsService.validateLink(details.id, {
        repositoryUrl: repoUrl.trim() || undefined,
        liveUrl: liveUrl.trim() || undefined,
        notes: notes.trim() || undefined
      });
      setAiValidation(result);
      return result;
    } catch (err: any) {
      const msg = getApiErrorMessage(
        err,
        isAr ? "تعذر إتمام الفحص الذكي للرابط حالياً." : "Could not complete AI verification right now."
      );
      setSubmitMessage({ type: "err", text: msg });
      return null;
    } finally {
      setValidatingAi(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details || submitting) return;
    setSubmitting(true);
    setSubmitMessage(null);
    try {
      const check = await handleValidateWithAi();
      if (
        check &&
        (check.verdict === "mismatch" ||
          check.verdict === "invalid_url" ||
          (check.verdict === "unreachable" && check.explanationEn.toLowerCase().includes("404")))
      ) {
        setSubmitMessage({
          type: "err",
          text: isAr ? check.explanationAr : check.explanationEn
        });
        return;
      }

      const updated = await ProjectsService.submitProject(details.id, {
        repositoryUrl: repoUrl.trim() || undefined,
        liveUrl: liveUrl.trim() || undefined,
        notes: notes.trim() || undefined
      });
      setSubmissions((prev) => {
        const rest = prev.filter((s) => s.projectId !== details.id);
        return [updated, ...rest];
      });
      setSubmitMessage({
        type: "ok",
        text: isAr
          ? "تم التحقق من الرابط وحفظ مشروعك بنجاح في ملف مهاراتك!"
          : "Link checked and project submission saved successfully to your portfolio!"
      });
    } catch (err: any) {
      const msg = getApiErrorMessage(
        err,
        isAr
          ? "تأكد من إدخال رابط مشروع صحيح ومطابق للمتطلبات قبل الإرسال."
          : "Ensure the submitted URL matches the target project requirements."
      );
      setSubmitMessage({ type: "err", text: msg });
    } finally {
      setSubmitting(false);
    }
  };

  const submittedCount = submissions.filter((s) => s.status === "Submitted" || s.status === "Reviewed").length;
  const reviewedCount = submissions.filter((s) => s.status === "Reviewed").length;
  const totalPortfolioHours = projects
    .filter((p) => {
      const st = submissionByProjectId.get(p.id)?.status;
      return st === "Submitted" || st === "Reviewed";
    })
    .reduce((acc, p) => acc + p.estimatedHours, 0);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-7 pb-14" dir={isAr ? "rtl" : "ltr"}>
      {/* Clean Workspace Header */}
      <header className="flex flex-col gap-3 pb-6 border-b border-white/[0.07]">
        <div className="inline-flex items-center gap-1.5 text-xs font-medium text-indigo-300">
          <FolderGit2 className="h-3.5 w-3.5" />
          {isAr ? "تطبيق عملي وبناء معرض الأعمال" : "Practical Proof & Portfolio"}
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
          {isAr ? "المشاريع الهندسية العملية" : "Practical CS Projects"}
        </h1>
        <p className="text-sm text-zinc-400 max-w-2xl">
          {isAr
            ? "حوّل ما تعلمته في الخوارزميات وهياكل البيانات والنظم وتصميم البرمجيات إلى مشاريع قابلة للعرض على GitHub."
            : "Apply your mastery in algorithms, OS scheduling, SRS analysis, and distributed systems through concrete engineering builds."}
        </p>
      </header>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 px-4 py-3 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Unified Portfolio KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-white/[0.07] rounded-2xl border border-white/[0.08] bg-zinc-900/45">
        <div className="p-4 sm:p-5">
          <p className="text-xs text-zinc-400">{isAr ? "إجمالي المشاريع" : "Available Blueprints"}</p>
          <p className="text-2xl font-bold text-white tabular-nums mt-1">{projects.length}</p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-zinc-400">{isAr ? "المشاريع المقدمة" : "Submitted Projects"}</p>
          <p className="text-2xl font-bold text-indigo-300 tabular-nums mt-1">{submittedCount}</p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-zinc-400">{isAr ? "تمت مراجعتها" : "Reviewed Builds"}</p>
          <p className="text-2xl font-bold text-emerald-400 tabular-nums mt-1">{reviewedCount}</p>
        </div>
        <div className="p-4 sm:p-5">
          <p className="text-xs text-zinc-400">{isAr ? "ساعات التطبيق المنجزة" : "Verified Build Hours"}</p>
          <p className="text-2xl font-bold text-amber-300 tabular-nums mt-1">
            {totalPortfolioHours} {isAr ? "س" : "h"}
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["All", "Beginner", "Intermediate", "Advanced"] as const).map((lvl) => {
            const label =
              lvl === "All"
                ? isAr
                  ? "الكل"
                  : "All Levels"
                : DIFFICULTY_LABELS[lvl.toLowerCase()]
                  ? isAr
                    ? DIFFICULTY_LABELS[lvl.toLowerCase()].ar
                    : DIFFICULTY_LABELS[lvl.toLowerCase()].en
                  : lvl;
            return (
              <Button
                key={lvl}
                size="sm"
                variant={difficultyFilter === lvl ? "default" : "outline"}
                onClick={() => setDifficultyFilter(lvl)}
                className={difficultyFilter === lvl ? "bg-indigo-600 text-white" : ""}
              >
                {label}
              </Button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="h-4 w-4 text-muted-foreground absolute start-3 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAr ? "ابحث عن مشروع..." : "Search projects..."}
            className="ps-9 bg-neutral-900/70 border-white/10"
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => {
          const sub = submissionByProjectId.get(project.id);
          const diffKey = project.difficulty.toLowerCase();
          const diffInfo = DIFFICULTY_LABELS[diffKey] || {
            en: project.difficulty,
            ar: project.difficulty
          };
          const isSubmitted = sub?.status === "Submitted" || sub?.status === "Reviewed";
          const requiredTierLabel =
            diffKey === "advanced" ? "Ready / High" : diffKey === "intermediate" ? "Mini+" : "Free+";
          const isTierLocked =
            quota?.entitlements
              ? (diffKey === "intermediate" && !quota.entitlements.allowIntermediateProjects) ||
                (diffKey === "advanced" && !quota.entitlements.allowAdvancedProjects)
              : false;

          return (
            <Card
              key={project.id}
              className="group rounded-2xl border-white/10 bg-zinc-950/85 hover:border-indigo-500/40 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <Badge variant="outline" className="text-xs bg-white/[0.04] border-white/15">
                      {isAr ? diffInfo.ar : diffInfo.en}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-[10px] ${
                        isTierLocked
                          ? "border-amber-500/40 text-amber-300"
                          : "border-white/10 text-zinc-400"
                      }`}
                    >
                      {isTierLocked && <Lock className="h-2.5 w-2.5 me-1" />}
                      {requiredTierLabel}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-cyan-400" />
                      {project.estimatedHours} {isAr ? "س" : "h"}
                    </span>
                    {isSubmitted && (
                      <Badge variant="success" className="text-[11px] gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        {sub?.status}
                      </Badge>
                    )}
                  </div>
                </div>
                <CardTitle className="text-lg text-white group-hover:text-indigo-200 transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="line-clamp-3 mt-1.5 text-zinc-400">
                  {project.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0 space-y-3">
                {sub?.repositoryUrl && (
                  <a
                    href={sub.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs text-cyan-300 hover:underline break-all"
                  >
                    <GitBranch className="h-3.5 w-3.5 shrink-0" />
                    {sub.repositoryUrl}
                  </a>
                )}

                <Button
                  className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                  onClick={() => openProjectWorkspace(project)}
                >
                  <Sparkles className="h-4 w-4 me-2" />
                  {isSubmitted
                    ? isAr
                      ? "عرض التفاصيل وتحديث التسليم"
                      : "Inspect & Update Submission"
                    : isTierLocked
                      ? isAr
                        ? "عرض المتطلبات (يتطلب الترقية للتسليم)"
                        : "Inspect Specs (Upgrade to Submit)"
                      : isAr
                        ? "فتح المتطلبات وتسليم المشروع"
                        : "Open Specs & Submit Build"}
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Selected Project Workspace Drawer */}
      {selectedSlug && (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md overflow-y-auto overscroll-contain touch-pan-y p-3 sm:p-6 animate-in fade-in duration-150"
          onClick={closeProjectWorkspace}
        >
          <div className="min-h-full flex items-center justify-center">
            <Card
              data-lenis-prevent
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="w-full max-w-3xl max-h-[88dvh] flex flex-col overflow-hidden rounded-3xl border border-indigo-400/30 bg-neutral-950/95 shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            >
              <CardHeader className="shrink-0 border-b border-white/10 bg-neutral-950/95 backdrop-blur-xl px-5 py-4 sm:px-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <Badge variant="outline" className="mb-2 text-xs bg-indigo-500/10 border-indigo-400/25 text-indigo-300">
                      {details?.difficulty || "..."} - {details?.estimatedHours || 0} {isAr ? "ساعات" : "hrs"}
                    </Badge>
                    <CardTitle className="text-xl text-white leading-snug">{details?.title || selectedSlug}</CardTitle>
                    <CardDescription className="mt-1 text-neutral-300">{details?.description}</CardDescription>
                  </div>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    className="rounded-xl shrink-0 hover:bg-white/10 text-neutral-400 hover:text-white"
                    onClick={closeProjectWorkspace}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent
                data-lenis-prevent
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain touch-pan-y p-5 sm:p-6 pb-8 space-y-6 [scrollbar-width:thin] [scrollbar-color:rgba(129,140,248,0.45)_transparent]"
              >
                {detailsLoading ? (
                  <div className="py-12 flex justify-center">
                    <Loader2 className="h-7 w-7 animate-spin text-indigo-400" />
                  </div>
                ) : (
                  <>
                    {details?.instructions && (
                      <div className="rounded-2xl border border-white/10 bg-slate-900/55 p-5 text-sm leading-relaxed text-slate-200 space-y-2">
                        <ReactMarkdown
                          components={{
                            h3: ({ children }) => (
                              <h3 className="text-base font-bold text-indigo-300 mt-3 mb-1">{children}</h3>
                            ),
                            ol: ({ children }) => (
                              <ol className="list-decimal list-inside space-y-1.5 text-slate-200">{children}</ol>
                            ),
                            ul: ({ children }) => (
                              <ul className="list-disc list-inside space-y-1.5 text-slate-200">{children}</ul>
                            ),
                            code: ({ children }) => (
                              <code dir="ltr" className="rounded bg-slate-950 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                                {children}
                              </code>
                            )
                          }}
                        >
                          {details.instructions}
                        </ReactMarkdown>
                      </div>
                    )}

                    {details && submissionByProjectId.get(details.id)?.feedbackNotes && (
                      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-sm text-emerald-200">
                        <div className="font-semibold mb-1">
                          {isAr ? "ملاحظات المراجع:" : "Reviewer Feedback:"}
                        </div>
                        <p>{submissionByProjectId.get(details.id)?.feedbackNotes}</p>
                      </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4 border-t border-white/10 pt-5">
                      {details &&
                        quota?.entitlements &&
                        ((details.difficulty.toLowerCase() === "intermediate" && !quota.entitlements.allowIntermediateProjects) ||
                          (details.difficulty.toLowerCase() === "advanced" && !quota.entitlements.allowAdvancedProjects)) && (
                          <div className="rounded-xl border border-amber-500/40 bg-amber-950/20 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-200">
                            <div className="flex items-center gap-2">
                              <Lock className="h-4 w-4 shrink-0 text-amber-400" />
                              <span>
                                {details.difficulty.toLowerCase() === "advanced"
                                  ? isAr
                                    ? "تسليم مشاريع المستوى المتقدم يتطلب اشتراك Ready أو High."
                                    : "Submitting Advanced builds requires Ready or High plan."
                                  : isAr
                                    ? "تسليم مشاريع المستوى المتوسط يتطلب اشتراك Mini أو أعلى."
                                    : "Submitting Intermediate builds requires Mini, Ready, or High plan."}
                              </span>
                            </div>
                            <Button asChild size="sm" className="bg-indigo-600 text-white shrink-0">
                              <Link href="/plans">{isAr ? "ترقية الخطة" : "Upgrade Plan"}</Link>
                            </Button>
                          </div>
                        )}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base font-semibold text-white">
                          {isAr ? "تقديم رابط المشروع والتحقق الذكي" : "Submit & AI-Verify Project Evidence"}
                        </h3>
                        <span className="inline-flex items-center gap-1.5 text-[11px] text-cyan-300 bg-cyan-500/10 border border-cyan-500/25 px-2.5 py-1 rounded-full">
                          <AiMentorLogo className="h-3.5 w-3.5" />
                          {isAr ? "يفحص الـ AI تطابق المستودع تلقائياً" : "AI verifies repository alignment"}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                          <GitBranch className="h-3.5 w-3.5" />
                          {isAr ? "رابط مستودع الكود (GitHub / GitLab)" : "Git Repository URL (GitHub / GitLab)"}
                        </label>
                        <Input
                          type="url"
                          dir="ltr"
                          value={repoUrl}
                          onChange={(e) => {
                            setRepoUrl(e.target.value);
                            setAiValidation(null);
                          }}
                          placeholder="https://github.com/username/project-repo"
                          className="bg-neutral-900 border-white/10"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                          <Globe className="h-3.5 w-3.5" />
                          {isAr ? "رابط المعاينة الحية (اختياري)" : "Live Demo URL (Optional)"}
                        </label>
                        <Input
                          type="url"
                          dir="ltr"
                          value={liveUrl}
                          onChange={(e) => {
                            setLiveUrl(e.target.value);
                            setAiValidation(null);
                          }}
                          placeholder="https://your-demo.vercel.app"
                          className="bg-neutral-900 border-white/10"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-medium text-muted-foreground">
                          {isAr ? "ملاحظات المعمارية والتحديات اللي حليتها" : "Architecture Notes & Key Trade-offs Solved"}
                        </label>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          maxLength={2000}
                          placeholder={
                            isAr
                              ? "اشرح بإيجاز التصميم الذي اعتمدته أو أصعب Bug واجهتك..."
                              : "Summarize the design choices, benchmarks, or toughest edge cases you solved..."
                          }
                          className="w-full rounded-xl bg-neutral-900 border border-white/10 p-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
                        />
                      </div>

                      {/* AI Repository Check Result Card */}
                      {aiValidation && (
                        <div
                          className={`rounded-2xl border p-4 space-y-2.5 text-xs ${
                            aiValidation.verdict === "verified"
                              ? "border-emerald-500/40 bg-emerald-950/20 text-emerald-200"
                              : aiValidation.verdict === "partial"
                                ? "border-amber-500/40 bg-amber-950/20 text-amber-200"
                                : "border-rose-500/45 bg-rose-950/25 text-rose-200"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2 font-bold text-sm">
                              {aiValidation.verdict === "verified" ? (
                                <ShieldCheck className="h-4 w-4 text-emerald-400 shrink-0" />
                              ) : (
                                <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />
                              )}
                              <span>
                                {aiValidation.verdict === "verified"
                                  ? isAr
                                    ? "تم التحقق: المستودع مطابق للمشروع المطلوب"
                                    : "AI Verified: Repository Matches Blueprint"
                                  : aiValidation.verdict === "partial"
                                    ? isAr
                                      ? "تطابق جزئي أو مستودع غير مقروء كلياً"
                                      : "Partial Alignment / Unreachable Preview"
                                    : aiValidation.verdict === "unreachable"
                                      ? isAr
                                        ? "المستودع غير موجود أو خاص (404)"
                                        : "Repository Unreachable or Private (404)"
                                      : isAr
                                        ? "تنبيه: الرابط لا يطابق المشروع المطلوب"
                                        : "Mismatch: Link Does Not Match Required Project"}
                              </span>
                            </div>

                            <div className="flex items-center gap-1.5">
                              {aiValidation.detectedLanguage && (
                                <Badge variant="outline" className="text-[10px] border-white/15 bg-black/30">
                                  {aiValidation.detectedLanguage}
                                </Badge>
                              )}
                              <Badge variant="outline" className="text-[10px] font-mono border-white/20 bg-black/40">
                                {aiValidation.matchScore}% {isAr ? "تطابق" : "match"}
                              </Badge>
                            </div>
                          </div>

                          <p className="leading-relaxed text-xs opacity-95">
                            {isAr ? aiValidation.explanationAr : aiValidation.explanationEn}
                          </p>

                          {aiValidation.matchedSignals.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              <span className="text-[11px] opacity-80">
                                {isAr ? "الإشارات المطابقة:" : "Matched signals:"}
                              </span>
                              {aiValidation.matchedSignals.map((sig) => (
                                <span
                                  key={sig}
                                  className="px-2 py-0.5 rounded-md bg-white/10 font-mono text-[10px]"
                                  dir="ltr"
                                >
                                  {sig}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {submitMessage && (
                        <div
                          className={
                            submitMessage.type === "ok"
                              ? "rounded-xl border border-emerald-500/35 bg-emerald-950/25 p-3.5 text-xs text-emerald-300"
                              : "rounded-xl border border-rose-500/35 bg-rose-950/25 p-3.5 text-xs text-rose-300"
                          }
                        >
                          {submitMessage.text}
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
                        {details && submissionByProjectId.get(details.id)?.repositoryUrl && (
                          <Button asChild variant="outline" size="sm">
                            <a
                              href={submissionByProjectId.get(details.id)!.repositoryUrl!}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              <ExternalLink className="h-3.5 w-3.5 me-1.5" />
                              {isAr ? "فتح المستودع" : "Open Repo"}
                            </a>
                          </Button>
                        )}
                        <Button
                          type="button"
                          variant="outline"
                          disabled={validatingAi || submitting}
                          onClick={handleValidateWithAi}
                          className="border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/10"
                        >
                          {validatingAi ? (
                            <Loader2 className="h-4 w-4 me-2 animate-spin" />
                          ) : (
                            <AiMentorLogo className="h-4 w-4 me-2" />
                          )}
                          {isAr ? "فحص الرابط بالـ AI" : "Verify Link with AI"}
                        </Button>
                        <Button
                          type="submit"
                          disabled={submitting || validatingAi}
                          className="bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-cyan-600 text-white"
                        >
                          {submitting ? (
                            <Loader2 className="h-4 w-4 me-2 animate-spin" />
                          ) : (
                            <Send className="h-4 w-4 me-2" />
                          )}
                          {isAr ? "حفظ وإرسال المشروع" : "Save & Submit Project"}
                        </Button>
                      </div>
                    </form>
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}
