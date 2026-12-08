"use client";

import React, { useEffect, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import {
  ProjectsService,
  type ProjectDetailsDto,
  type ProjectSubmissionDto,
  type ProjectSummaryDto
} from "@/lib/api/projects.service";
import { useI18n } from "@/lib/i18n/i18n-context";
import { DIFFICULTY_LABELS } from "@/lib/i18n/platform-labels";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Globe,
  Loader2,
  Search,
  Send,
  Sparkles,
  X
} from "lucide-react";

type DifficultyFilter = "All" | "Beginner" | "Intermediate" | "Advanced";

export default function ProjectsPage() {
  const { language } = useI18n();
  const isAr = language === "ar";

  const [projects, setProjects] = useState<ProjectSummaryDto[]>([]);
  const [submissions, setSubmissions] = useState<ProjectSubmissionDto[]>([]);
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
  const [submitMessage, setSubmitMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const [projList, mySubs] = await Promise.all([
          ProjectsService.getPublished(),
          ProjectsService.getMySubmissions().catch(() => [])
        ]);
        if (!active) return;
        setProjects(projList);
        setSubmissions(mySubs);
      } catch (err: any) {
        if (active) {
          setError(
            err?.response?.data?.message ||
              (isAr ? "تعذر تحميل قائمة المشاريع العملية." : "Could not load practical projects.")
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!details || submitting) return;
    setSubmitting(true);
    setSubmitMessage(null);
    try {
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
          ? "تم حفظ وتقديم رابط مشروعك بنجاح في ملف مهاراتك!"
          : "Project submission saved successfully to your portfolio!"
      });
    } catch (err: any) {
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.title ||
        err?.response?.data?.message ||
        (isAr
          ? "تأكد من إدخال رابط http:// أو https:// صحيح قبل الإرسال."
          : "Ensure at least one valid http:// or https:// link is provided.");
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
    <div className="space-y-8 p-4 md:p-8 max-w-7xl mx-auto" dir={isAr ? "rtl" : "ltr"}>
      {/* Header */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300 mb-2">
            <FolderGit2 className="h-3.5 w-3.5" />
            {isAr ? "تطبيق عملي وبناء معرض الأعمال" : "Practical Proof & Portfolio"}
          </div>
          <h1 className="text-3xl font-bold tracking-tight">
            {isAr ? "المشاريع الهندسية العملية" : "Practical CS Projects"}
          </h1>
          <p className="text-muted-foreground mt-1 max-w-2xl">
            {isAr
              ? "حوّل ما تعلمته في الخوارزميات وهياكل البيانات والنظم وتصميم البرمجيات إلى مشاريع قابلة للعرض على GitHub."
              : "Apply your mastery in algorithms, OS scheduling, SRS analysis, and distributed systems through concrete engineering builds."}
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-4 text-sm text-rose-300">
          {error}
        </div>
      )}

      {/* Portfolio KPIs */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Card className="border-white/10 bg-card/60">
          <CardHeader className="pb-2">
            <CardDescription>{isAr ? "إجمالي المشاريع" : "Available Blueprints"}</CardDescription>
            <CardTitle className="text-2xl font-bold">{projects.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-white/10 bg-card/60">
          <CardHeader className="pb-2">
            <CardDescription>{isAr ? "المشاريع المقدمة" : "Submitted Projects"}</CardDescription>
            <CardTitle className="text-2xl font-bold text-indigo-400">{submittedCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-white/10 bg-card/60">
          <CardHeader className="pb-2">
            <CardDescription>{isAr ? "تمت مراجعتها" : "Reviewed Builds"}</CardDescription>
            <CardTitle className="text-2xl font-bold text-emerald-400">{reviewedCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card className="border-white/10 bg-card/60">
          <CardHeader className="pb-2">
            <CardDescription>{isAr ? "ساعات التطبيق المنجزة" : "Verified Build Hours"}</CardDescription>
            <CardTitle className="text-2xl font-bold text-amber-400">
              {totalPortfolioHours} {isAr ? "س" : "h"}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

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
          const diffInfo = DIFFICULTY_LABELS[project.difficulty.toLowerCase()] || {
            en: project.difficulty,
            ar: project.difficulty
          };
          const isSubmitted = sub?.status === "Submitted" || sub?.status === "Reviewed";

          return (
            <Card
              key={project.id}
              className="border-white/10 bg-card/60 hover:border-indigo-500/40 transition-colors flex flex-col justify-between"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <Badge variant="outline" className="text-xs">
                    {isAr ? diffInfo.ar : diffInfo.en}
                  </Badge>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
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
                <CardTitle className="text-lg">{project.title}</CardTitle>
                <CardDescription className="line-clamp-3 mt-1.5">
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
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white"
                  onClick={() => openProjectWorkspace(project)}
                >
                  <Sparkles className="h-4 w-4 me-2" />
                  {isSubmitted
                    ? isAr
                      ? "عرض التفاصيل وتحديث التسليم"
                      : "Inspect & Update Submission"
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
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto border-indigo-500/30 bg-neutral-950 shadow-2xl">
            <CardHeader className="border-b border-white/10 sticky top-0 bg-neutral-950/95 backdrop-blur z-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Badge variant="outline" className="mb-2 text-xs">
                    {details?.difficulty || "..."} - {details?.estimatedHours || 0} {isAr ? "ساعات" : "hrs"}
                  </Badge>
                  <CardTitle className="text-xl">{details?.title || selectedSlug}</CardTitle>
                  <CardDescription className="mt-1">{details?.description}</CardDescription>
                </div>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => {
                    setSelectedSlug(null);
                    setDetails(null);
                  }}
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
              {detailsLoading ? (
                <div className="py-12 flex justify-center">
                  <Loader2 className="h-7 w-7 animate-spin text-indigo-400" />
                </div>
              ) : (
                <>
                  {details?.instructions && (
                    <div className="rounded-xl border border-white/10 bg-slate-900/50 p-5 text-sm leading-relaxed text-slate-200 space-y-2">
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
                    <div className="rounded-xl border border-emerald-500/30 bg-emerald-950/20 p-4 text-sm text-emerald-200">
                      <div className="font-semibold mb-1">
                        {isAr ? "ملاحظات المراجع:" : "Reviewer Feedback:"}
                      </div>
                      <p>{submissionByProjectId.get(details.id)?.feedbackNotes}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-4 border-t border-white/10 pt-5">
                    <h3 className="text-base font-semibold">
                      {isAr ? "تقديم رابط المشروع وملاحظات البناء" : "Submit Your Project Evidence"}
                    </h3>

                    <div className="space-y-2">
                      <label className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
                        <GitBranch className="h-3.5 w-3.5" />
                        {isAr ? "رابط مستودع الكود (GitHub / GitLab)" : "Git Repository URL (GitHub / GitLab)"}
                      </label>
                      <Input
                        type="url"
                        dir="ltr"
                        value={repoUrl}
                        onChange={(e) => setRepoUrl(e.target.value)}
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
                        onChange={(e) => setLiveUrl(e.target.value)}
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
                        className="w-full rounded-lg bg-neutral-900 border border-white/10 p-3 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500"
                      />
                    </div>

                    {submitMessage && (
                      <div
                        className={
                          submitMessage.type === "ok"
                            ? "rounded-lg border border-emerald-500/30 bg-emerald-950/25 p-3 text-xs text-emerald-300"
                            : "rounded-lg border border-rose-500/30 bg-rose-950/25 p-3 text-xs text-rose-300"
                        }
                      >
                        {submitMessage.text}
                      </div>
                    )}

                    <div className="flex flex-wrap items-center justify-end gap-3">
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
                      <Button type="submit" disabled={submitting} className="bg-indigo-600 hover:bg-indigo-700 text-white">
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
      )}
    </div>
  );
}
