"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { apiClient } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { useI18n } from "@/lib/i18n/i18n-context";
import { pickLocalized } from "@/lib/i18n/platform-labels";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Modal } from "@/components/ui/modal";
import {
  BookOpen,
  HelpCircle,
  BarChart3,
  Edit3,
  Plus,
  Trash2,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  Layers,
  GitBranch,
  ChevronDown,
  ArrowUp,
  ArrowDown
} from "lucide-react";

interface AdminSectionDto {
  id: string;
  type: string;
  titleEn: string;
  titleAr: string;
  contentEn: string;
  contentAr: string;
  displayOrder: number;
  isRequired: boolean;
  codeSnippet?: string | null;
  codeLanguage?: string | null;
  codeExplanationEn?: string | null;
  codeExplanationAr?: string | null;
  expectedOutput?: string | null;
  interactiveModuleId?: string | null;
}

interface AdminUnitDto {
  id: string;
  conceptId: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  difficulty: string;
  estimatedMinutes: number;
  isFreeTier: boolean;
  quizPassPercentage: number;
  quizQuestionCount: number;
  publishStatus?: string;
  mappedQuestionsCount?: number;
  tags?: string[];
  interactiveModuleIds?: string[];
  externalReferences?: { title?: string; url?: string; source?: string; type?: string }[];
  objectivesEn?: string[];
  objectivesAr?: string[];
  sections: AdminSectionDto[];
}

interface AdminModuleDto {
  id: string;
  pathId?: string;
  titleEn: string;
  titleAr: string;
  descriptionEn?: string;
  descriptionAr?: string;
  displayOrder: number;
  units: AdminUnitDto[];
}

interface AdminPathDto {
  id: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string;
  descriptionAr: string;
  category: string;
  displayOrder: number;
  publishStatus?: string;
  modulesCount?: number;
  unitsCount?: number;
  modules?: AdminModuleDto[];
}

interface AdminCurriculumPayload {
  paths: AdminPathDto[];
  concepts: { id: string; titleEn: string; titleAr: string; domain: string }[];
  units: AdminUnitDto[];
}

interface AdminQuestionDto {
  id: string;
  domain: string;
  topic: string;
  subtopic: string;
  difficulty: string;
  questionType?: string;
  questionEn: string;
  questionAr: string;
  explanationEn?: string | null;
  explanationAr?: string | null;
  codeSnippet?: string | null;
  codeLanguage?: string | null;
  options?: { optionKey: string; textEn: string; textAr: string; isCorrect: boolean }[];
}

interface DomainCoverageItem {
  domain: string;
  total: number;
  easy: number;
  medium: number;
  hard: number;
  subtopicsCount: number;
}

interface UnitNeedQuestionItem {
  id: string;
  titleEn: string;
  sectionsCount: number;
  mappedQuestionsCount: number;
}

interface CoverageReportDto {
  totalQuestions?: number;
  totalDomains?: number;
  totalUnits?: number;
  unitsWithQuestions?: number;
  domains?: DomainCoverageItem[];
  unitsNeedingQuestions?: UnitNeedQuestionItem[];
}

export default function AdminCurriculumPage() {
  const { user } = useAuth();
  const { language: lang } = useI18n();
  const isAr = lang === "ar";
  const isSuperAdmin = Boolean(user?.roles?.includes("SuperAdmin"));

  const [tab, setTab] = useState<"paths" | "units" | "questions" | "coverage">("units");
  const [curriculum, setCurriculum] = useState<AdminCurriculumPayload | null>(null);
  const [questions, setQuestions] = useState<AdminQuestionDto[]>([]);
  const [coverage, setCoverage] = useState<CoverageReportDto | null>(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Create Learning Path modal (with Major Unit Titles picker)
  const [createPathOpen, setCreatePathOpen] = useState(false);
  const [newPathTitleEn, setNewPathTitleEn] = useState("");
  const [newPathTitleAr, setNewPathTitleAr] = useState("");
  const [newPathCategory, setNewPathCategory] = useState("Core Computer Science");
  const [newPathDescEn, setNewPathDescEn] = useState("");
  const [newPathDescAr, setNewPathDescAr] = useState("");
  const [newPathOrder, setNewPathOrder] = useState("15");
  const [newPathUnitFilter, setNewPathUnitFilter] = useState("");
  const [newPathUnitDropdownOpen, setNewPathUnitDropdownOpen] = useState(true);
  const [selectedCreateUnitIds, setSelectedCreateUnitIds] = useState<string[]>([]);
  const [confirmDeletePath, setConfirmDeletePath] = useState<AdminPathDto | null>(null);

  // Floating Right Quick-Jump navigation active tracking & scrub value
  const [activeAnchorId, setActiveAnchorId] = useState<string>("");
  const [scrollPct, setScrollPct] = useState(0);

  // Path editor modal
  const [editPath, setEditPath] = useState<AdminPathDto | null>(null);
  const [pTitleEn, setPTitleEn] = useState("");
  const [pTitleAr, setPTitleAr] = useState("");
  const [pCategory, setPCategory] = useState("");
  const [pDescEn, setPDescEn] = useState("");
  const [pDescAr, setPDescAr] = useState("");
  const [pOrder, setPOrder] = useState("1");

  // Unit editor modal
  const [editUnit, setEditUnit] = useState<AdminUnitDto | null>(null);
  const [uTitleEn, setUTitleEn] = useState("");
  const [uTitleAr, setUTitleAr] = useState("");
  const [uDescEn, setUDescEn] = useState("");
  const [uDescAr, setUDescAr] = useState("");
  const [uDifficulty, setUDifficulty] = useState("beginner");
  const [uMinutes, setUMinutes] = useState("30");
  const [uFreeTier, setUFreeTier] = useState(true);
  const [uPassPct, setUPassPct] = useState("60");
  const [uQuizCount, setUQuizCount] = useState("5");
  const [uPublishStatus, setUPublishStatus] = useState("Published");
  const [uInteractiveMods, setUInteractiveMods] = useState("");

  // Sections manager modal
  const [secUnit, setSecUnit] = useState<AdminUnitDto | null>(null);
  const [editingSec, setEditingSec] = useState<AdminSectionDto | null>(null);
  const [sType, setSType] = useState("theory");
  const [sTitleEn, setSTitleEn] = useState("");
  const [sTitleAr, setSTitleAr] = useState("");
  const [sContentEn, setSContentEn] = useState("");
  const [sContentAr, setSContentAr] = useState("");
  const [sOrder, setSOrder] = useState("1");
  const [sCode, setSCode] = useState("");
  const [sCodeLang, setSCodeLang] = useState("javascript");
  const [sOutput, setSOutput] = useState("");
  const [sInteractiveId, setSInteractiveId] = useState("");
  const [sRequired, setSRequired] = useState(true);

  // Create / Edit Question modal
  const [qModalOpen, setQModalOpen] = useState(false);
  const [editingQId, setEditingQId] = useState<string | null>(null);
  const [qDomain, setQDomain] = useState("Algorithms");
  const [qTopic, setQTopic] = useState("Searching");
  const [qSubtopic, setQSubtopic] = useState("Binary Search");
  const [qDifficulty, setQDifficulty] = useState("medium");
  const [qType, setQType] = useState("concept");
  const [qEn, setQEn] = useState("");
  const [qAr, setQAr] = useState("");
  const [qOptA, setQOptA] = useState("");
  const [qOptB, setQOptB] = useState("");
  const [qOptC, setQOptC] = useState("");
  const [qOptD, setQOptD] = useState("");
  const [qCorrectKey, setQCorrectKey] = useState<"a" | "b" | "c" | "d">("a");
  const [qExpEn, setQExpEn] = useState("");
  const [qExpAr, setQExpAr] = useState("");
  const [qUnitId, setQUnitId] = useState("unit-binary-search-foundations");

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [cRes, qRes, covRes] = await Promise.all([
        apiClient.get<AdminCurriculumPayload>("/api/admin/curriculum"),
        apiClient.get<AdminQuestionDto[] | { items?: AdminQuestionDto[] }>("/api/admin/questions?pageSize=100"),
        apiClient.get<CoverageReportDto>("/api/admin/coverage")
      ]);
      setCurriculum(cRes.data);
      const qRaw = qRes.data;
      setQuestions(Array.isArray(qRaw) ? qRaw : qRaw?.items || []);
      setCoverage(covRes.data);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Could not load curriculum admin portal.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const openPathEditor = (p: AdminPathDto) => {
    setEditPath(p);
    setPTitleEn(p.titleEn);
    setPTitleAr(p.titleAr);
    setPCategory(p.category);
    setPDescEn(p.descriptionEn);
    setPDescAr(p.descriptionAr);
    setPOrder(String(p.displayOrder));
  };

  const handleSavePath = async () => {
    if (!editPath) return;
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      await apiClient.put(`/api/admin/curriculum/paths/${editPath.id}`, {
        id: editPath.id,
        titleEn: pTitleEn,
        titleAr: pTitleAr,
        descriptionEn: pDescEn,
        descriptionAr: pDescAr,
        category: pCategory,
        displayOrder: Number(pOrder) || 1,
        publishStatus: editPath.publishStatus || "Published"
      });
      setEditPath(null);
      setFeedback(`Path '${editPath.id}' updated cleanly.`);
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to update learning path.");
    } finally {
      setSaving(false);
    }
  };

  const handleCreatePath = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPathTitleEn.trim()) return;
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      await apiClient.post("/api/admin/curriculum/paths", {
        titleEn: newPathTitleEn.trim(),
        titleAr: newPathTitleAr.trim() || newPathTitleEn.trim(),
        descriptionEn: newPathDescEn.trim() || `Custom curated path covering ${selectedCreateUnitIds.length} major units.`,
        descriptionAr: newPathDescAr.trim() || newPathDescEn.trim() || newPathTitleEn.trim(),
        category: newPathCategory.trim() || "Custom Track",
        displayOrder: Number(newPathOrder) || ((curriculum?.paths.length || 14) + 1),
        publishStatus: "Published",
        unitIds: selectedCreateUnitIds
      });
      setCreatePathOpen(false);
      setNewPathTitleEn("");
      setNewPathTitleAr("");
      setNewPathDescEn("");
      setNewPathDescAr("");
      setSelectedCreateUnitIds([]);
      setFeedback("New Learning Path created with selected topic units.");
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to create learning path.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeletePath = async (pathId: string) => {
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      await apiClient.delete(`/api/admin/curriculum/paths/${pathId}`);
      setConfirmDeletePath(null);
      setFeedback(`Learning path '${pathId}' deleted permanently.`);
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Only SuperAdmin can delete learning paths.");
    } finally {
      setSaving(false);
    }
  };

  const toggleCreateUnit = (unitId: string) => {
    setSelectedCreateUnitIds((prev) =>
      prev.includes(unitId) ? prev.filter((id) => id !== unitId) : [...prev, unitId]
    );
  };

  const openUnitEditor = (u: AdminUnitDto) => {
    setEditUnit(u);
    setUTitleEn(u.titleEn);
    setUTitleAr(u.titleAr);
    setUDescEn(u.descriptionEn);
    setUDescAr(u.descriptionAr);
    setUDifficulty(u.difficulty);
    setUMinutes(String(u.estimatedMinutes));
    setUFreeTier(u.isFreeTier);
    setUPassPct(String(u.quizPassPercentage));
    setUQuizCount(String(u.quizQuestionCount));
    setUPublishStatus(u.publishStatus || "Published");
    setUInteractiveMods((u.interactiveModuleIds || []).join(", "));
  };

  const handleSaveUnit = async () => {
    if (!editUnit) return;
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const mods = uInteractiveMods
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      await apiClient.put(`/api/admin/curriculum/units/${editUnit.id}`, {
        titleEn: uTitleEn,
        titleAr: uTitleAr,
        descriptionEn: uDescEn,
        descriptionAr: uDescAr,
        difficulty: uDifficulty,
        estimatedMinutes: Number(uMinutes) || 30,
        isFreeTier: uFreeTier,
        quizPassPercentage: Number(uPassPct) || 60,
        quizQuestionCount: Number(uQuizCount) || 5,
        publishStatus: uPublishStatus,
        interactiveModuleIds: mods
      });
      setEditUnit(null);
      setFeedback("Unit metadata updated in database.");
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to update unit.");
    } finally {
      setSaving(false);
    }
  };

  const resetSectionForm = (u: AdminUnitDto) => {
    setEditingSec(null);
    setSType("theory");
    setSTitleEn("");
    setSTitleAr("");
    setSContentEn("");
    setSContentAr("");
    setSOrder(String((u.sections?.length || 0) + 1));
    setSCode("");
    setSCodeLang("javascript");
    setSOutput("");
    setSInteractiveId("");
    setSRequired(true);
  };

  const openSectionEditor = (sec: AdminSectionDto) => {
    setEditingSec(sec);
    setSType(sec.type);
    setSTitleEn(sec.titleEn);
    setSTitleAr(sec.titleAr);
    setSContentEn(sec.contentEn);
    setSContentAr(sec.contentAr);
    setSOrder(String(sec.displayOrder));
    setSCode(sec.codeSnippet || "");
    setSCodeLang(sec.codeLanguage || "javascript");
    setSOutput(sec.expectedOutput || "");
    setSInteractiveId(sec.interactiveModuleId || "");
    setSRequired(sec.isRequired);
  };

  const handleSaveSection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!secUnit) return;
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const payload = {
        id: editingSec?.id || null,
        unitId: secUnit.id,
        type: sType,
        titleEn: sTitleEn,
        titleAr: sTitleAr || sTitleEn,
        contentEn: sContentEn,
        contentAr: sContentAr || sContentEn,
        displayOrder: Number(sOrder) || 1,
        isRequired: sRequired,
        codeSnippet: sCode.trim() || null,
        codeLanguage: sCode.trim() ? sCodeLang : null,
        expectedOutput: sOutput.trim() || null,
        interactiveModuleId: sInteractiveId.trim() || null
      };
      if (editingSec) {
        await apiClient.put(`/api/admin/curriculum/sections/${editingSec.id}`, payload);
        setFeedback(`Updated section '${editingSec.id}'.`);
      } else {
        await apiClient.post("/api/admin/curriculum/sections", payload);
        setFeedback(`Created new section in '${secUnit.id}'.`);
      }
      resetSectionForm(secUnit);
      setSecUnit(null);
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to save section.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSection = async (sectionId: string) => {
    setError(null);
    setFeedback(null);
    try {
      await apiClient.delete(`/api/admin/curriculum/sections/${sectionId}`);
      setFeedback(`Deleted section '${sectionId}'.`);
      setSecUnit((prev) =>
        prev ? { ...prev, sections: prev.sections.filter((s) => s.id !== sectionId) } : null
      );
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to delete section.");
    }
  };

  const openCreateQuestion = () => {
    setEditingQId(null);
    setQEn("");
    setQAr("");
    setQOptA("");
    setQOptB("");
    setQOptC("");
    setQOptD("");
    setQCorrectKey("a");
    setQExpEn("");
    setQExpAr("");
    setQModalOpen(true);
  };

  const openEditQuestion = (q: AdminQuestionDto) => {
    setEditingQId(q.id);
    setQDomain(q.domain);
    setQTopic(q.topic);
    setQSubtopic(q.subtopic);
    setQDifficulty(q.difficulty);
    setQType(q.questionType || "concept");
    setQEn(q.questionEn);
    setQAr(q.questionAr);
    setQExpEn(q.explanationEn || "");
    setQExpAr(q.explanationAr || "");
    const opts = q.options || [];
    setQOptA(opts.find((o) => o.optionKey === "a")?.textEn || opts[0]?.textEn || "");
    setQOptB(opts.find((o) => o.optionKey === "b")?.textEn || opts[1]?.textEn || "");
    setQOptC(opts.find((o) => o.optionKey === "c")?.textEn || opts[2]?.textEn || "");
    setQOptD(opts.find((o) => o.optionKey === "d")?.textEn || opts[3]?.textEn || "");
    const corr = opts.find((o) => o.isCorrect)?.optionKey as "a" | "b" | "c" | "d" | undefined;
    setQCorrectKey(corr || "a");
    setQUnitId("");
    setQModalOpen(true);
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setFeedback(null);
    try {
      const options = [
        { key: "a", textEn: qOptA, textAr: qOptA, isCorrect: qCorrectKey === "a" },
        { key: "b", textEn: qOptB, textAr: qOptB, isCorrect: qCorrectKey === "b" },
        ...(qOptC.trim() ? [{ key: "c", textEn: qOptC, textAr: qOptC, isCorrect: qCorrectKey === "c" }] : []),
        ...(qOptD.trim() ? [{ key: "d", textEn: qOptD, textAr: qOptD, isCorrect: qCorrectKey === "d" }] : [])
      ];
      const payload = {
        domain: qDomain,
        topic: qTopic,
        subtopic: qSubtopic,
        difficulty: qDifficulty,
        questionType: qType,
        questionEn: qEn,
        questionAr: qAr || qEn,
        explanationEn: qExpEn,
        explanationAr: qExpAr || qExpEn,
        attachToUnitId: qUnitId.trim() || null,
        options
      };
      if (editingQId) {
        await apiClient.put(`/api/admin/questions/${editingQId}`, payload);
        setFeedback(`Question '${editingQId}' updated cleanly.`);
      } else {
        await apiClient.post("/api/admin/questions", payload);
        setFeedback("New assessment question added and mapped to unit.");
      }
      setQModalOpen(false);
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Could not save question.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteQuestion = async (id: string) => {
    setError(null);
    setFeedback(null);
    try {
      await apiClient.delete(`/api/admin/questions/${id}`);
      setFeedback(`Deleted question ${id}.`);
      await loadAll();
    } catch (err: any) {
      setError(err?.response?.data?.message || "Could not delete question.");
    }
  };

  const conceptDomainById = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of curriculum?.concepts || []) {
      map.set(c.id, c.domain || "Computer Science");
    }
    return map;
  }, [curriculum]);

  const unitsList = useMemo(() => {
    const q = search.trim().toLowerCase();
    return (curriculum?.units || []).filter((u) => {
      if (!q) return true;
      return u.id.toLowerCase().includes(q) || u.titleEn.toLowerCase().includes(q) || u.titleAr.toLowerCase().includes(q);
    });
  }, [curriculum, search]);

  const unitGroups = useMemo(() => {
    const grouped = new Map<string, AdminUnitDto[]>();
    for (const u of unitsList) {
      const domain = conceptDomainById.get(u.conceptId) || "Core CS";
      if (!grouped.has(domain)) grouped.set(domain, []);
      grouped.get(domain)!.push(u);
    }
    return Array.from(grouped.entries()).map(([domain, items]) => ({
      anchorId: `cms-units-${domain.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      label: domain,
      items
    }));
  }, [unitsList, conceptDomainById]);

  const qFiltered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return questions.filter((q) => {
      if (!s) return true;
      return (
        q.id.toLowerCase().includes(s) ||
        q.domain.toLowerCase().includes(s) ||
        q.topic.toLowerCase().includes(s) ||
        q.questionEn.toLowerCase().includes(s)
      );
    });
  }, [questions, search]);

  const questionGroups = useMemo(() => {
    const grouped = new Map<string, AdminQuestionDto[]>();
    for (const q of qFiltered) {
      const d = q.domain || "General";
      if (!grouped.has(d)) grouped.set(d, []);
      grouped.get(d)!.push(q);
    }
    return Array.from(grouped.entries()).map(([domain, items]) => ({
      anchorId: `cms-q-${domain.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
      label: domain,
      items
    }));
  }, [qFiltered]);

  const jumpAnchors = useMemo(() => {
    if (tab === "paths") {
      return (curriculum?.paths || []).map((p) => ({
        anchorId: `cms-path-${p.id}`,
        label: pickLocalized({ en: p.titleEn, ar: p.titleAr }, lang)
      }));
    }
    if (tab === "units") {
      return unitGroups.map((g) => ({ anchorId: g.anchorId, label: `${g.label} (${g.items.length})` }));
    }
    if (tab === "questions") {
      return questionGroups.map((g) => ({ anchorId: g.anchorId, label: `${g.label} (${g.items.length})` }));
    }
    return [
      { anchorId: "cms-top", label: isAr ? "الملخص" : "Summary KPIs" },
      { anchorId: "cms-cov-domains", label: isAr ? "تغطية المجالات" : "Domain Integrity" }
    ];
  }, [tab, curriculum, unitGroups, questionGroups, lang, isAr]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(100, Math.max(0, Math.round((scrollTop / maxScroll) * 100))));

      let current = jumpAnchors[0]?.anchorId || "";
      for (const a of jumpAnchors) {
        const el = document.getElementById(a.anchorId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 220) current = a.anchorId;
        }
      }
      if (current) setActiveAnchorId(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [jumpAnchors]);

  const scrollToAnchor = (id: string) => {
    setActiveAnchorId(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleScrubChange = (pct: number) => {
    setScrollPct(pct);
    const doc = document.documentElement;
    const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
    window.scrollTo({ top: (pct / 100) * maxScroll, behavior: "auto" });
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-9 w-9 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div id="cms-top" className="relative space-y-6 pb-16" dir={isAr ? "rtl" : "ltr"}>
      {/* Floating Right-Hand Quick-Jump Dot Rail + Scrubber Slider */}
      {jumpAnchors.length > 0 && (
        <aside
          aria-label="Quick topic navigation"
          className="fixed right-3 top-1/2 -translate-y-1/2 z-40 hidden xl:flex items-center gap-2 rounded-2xl border border-white/15 bg-zinc-950/90 backdrop-blur-md p-2.5 shadow-2xl"
        >
          <div className="flex flex-col items-end gap-1.5 max-h-[60vh] overflow-y-auto px-1 [scrollbar-width:thin]">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              title="Top"
              className="p-1 text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowUp className="h-3.5 w-3.5" />
            </button>

            {jumpAnchors.map((item) => {
              const isAct = activeAnchorId === item.anchorId;
              return (
                <button
                  key={item.anchorId}
                  type="button"
                  onClick={() => scrollToAnchor(item.anchorId)}
                  title={item.label}
                  className="group flex items-center gap-2 py-0.5 text-end"
                >
                  <span
                    className={`max-w-[130px] truncate text-[10px] transition-all ${
                      isAct
                        ? "text-indigo-300 font-semibold opacity-100"
                        : "text-zinc-500 opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {item.label}
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full border transition-all shrink-0 ${
                      isAct
                        ? "bg-indigo-400 border-indigo-200 scale-125 shadow-sm shadow-indigo-500/60"
                        : "bg-zinc-800 border-zinc-500 group-hover:bg-indigo-500/60 group-hover:border-indigo-300"
                    }`}
                  />
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "smooth" })}
              title="Bottom"
              className="p-1 text-zinc-400 hover:text-white transition-colors"
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex flex-col items-center justify-center h-40 w-5 border-s border-white/10 ps-1.5">
            <input
              type="range"
              min={0}
              max={100}
              value={scrollPct}
              onChange={(e) => handleScrubChange(Number(e.target.value))}
              aria-label="Scroll scrubber"
              style={{ writingMode: "vertical-lr" }}
              className="h-32 w-2 cursor-pointer accent-indigo-500"
            />
            <span className="text-[9px] text-zinc-500 tabular-nums mt-1">{scrollPct}%</span>
          </div>
        </aside>
      )}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            {isAr ? "نظام إدارة المناهج وبنك الأسئلة" : "Curriculum & Question Bank CMS"}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {curriculum?.paths.length ?? 0} Paths • {curriculum?.concepts.length ?? 0} Canonical Concepts • {curriculum?.units.length ?? 0} Units • {coverage?.totalQuestions ?? questions.length} Questions
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button variant={tab === "paths" ? "default" : "outline"} size="sm" onClick={() => setTab("paths")}>
            <GitBranch className="h-4 w-4 me-1.5" />
            {isAr ? "المسارات" : "Paths"}
          </Button>
          <Button variant={tab === "units" ? "default" : "outline"} size="sm" onClick={() => setTab("units")}>
            <BookOpen className="h-4 w-4 me-1.5" />
            {isAr ? "الوحدات والدروس" : "Units"}
          </Button>
          <Button variant={tab === "questions" ? "default" : "outline"} size="sm" onClick={() => setTab("questions")}>
            <HelpCircle className="h-4 w-4 me-1.5" />
            {isAr ? "بنك الأسئلة" : "Questions"}
          </Button>
          <Button variant={tab === "coverage" ? "default" : "outline"} size="sm" onClick={() => setTab("coverage")}>
            <BarChart3 className="h-4 w-4 me-1.5" />
            {isAr ? "تقرير التغطية" : "Coverage Report"}
          </Button>
        </div>
      </div>

      {feedback && (
        <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/20 p-3.5 text-sm text-emerald-200">
          {feedback}
        </div>
      )}
      {error && (
        <div className="rounded-lg border border-destructive/40 bg-destructive/10 p-3.5 text-sm text-destructive">
          {error}
        </div>
      )}

      {(tab === "paths" || tab === "units" || tab === "questions") && (
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {(tab === "units" || tab === "questions") ? (
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isAr ? "بحث..." : "Filter by ID, domain, or title..."}
                className="max-w-sm"
              />
            ) : (
              <span className="text-xs text-muted-foreground">
                {isAr ? "تحكم في المسارات التعليمية وأنشئ مسارات مخصصة من قائمة المواضيع." : "Manage learning tracks or compose custom paths from major topic titles."}
              </span>
            )}
            <div className="flex items-center gap-2">
              {tab === "paths" && (
                <Button
                  onClick={() => {
                    setNewPathOrder(String((curriculum?.paths.length || 14) + 1));
                    setCreatePathOpen(true);
                  }}
                  className="bg-indigo-600 text-white"
                  size="sm"
                >
                  <Plus className="h-4 w-4 me-1.5" />
                  {isAr ? "إنشاء مسار جديد" : "Create Path"}
                </Button>
              )}
              {tab === "questions" && (
                <Button onClick={openCreateQuestion} className="bg-indigo-600 text-white" size="sm">
                  <Plus className="h-4 w-4 me-1.5" />
                  {isAr ? "إضافة سؤال" : "Add Question"}
                </Button>
              )}
            </div>
          </div>

          {jumpAnchors.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <span className="text-[11px] text-zinc-500 shrink-0 me-1">
                {isAr ? "وصول سريع:" : "Jump to:"}
              </span>
              {jumpAnchors.map((a) => (
                <button
                  key={`pill-${a.anchorId}`}
                  type="button"
                  onClick={() => scrollToAnchor(a.anchorId)}
                  className={`px-2.5 py-1 rounded-full text-[11px] border whitespace-nowrap transition-colors ${
                    activeAnchorId === a.anchorId
                      ? "border-indigo-400/50 bg-indigo-500/20 text-indigo-200"
                      : "border-white/10 bg-zinc-950/60 text-zinc-400 hover:text-white"
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "paths" && (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {(curriculum?.paths || []).map((p) => (
            <Card id={`cms-path-${p.id}`} key={p.id} className="border-white/10 bg-card/60 scroll-mt-24">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="outline" className="text-[10px] font-mono">{p.id}</Badge>
                  <Badge variant="secondary" className="text-[10px]">{p.category}</Badge>
                </div>
                <CardTitle className="text-base mt-1">{pickLocalized({ en: p.titleEn, ar: p.titleAr }, lang)}</CardTitle>
                <CardDescription className="text-xs">
                  {p.modulesCount ?? p.modules?.length ?? 0} modules • {p.unitsCount ?? 0} units • Order #{p.displayOrder}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-end gap-2">
                <Button size="sm" variant="outline" onClick={() => openPathEditor(p)}>
                  <Edit3 className="h-3.5 w-3.5 me-1.5" />
                  {isAr ? "تعديل المسار" : "Edit Path"}
                </Button>
                {isSuperAdmin && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setConfirmDeletePath(p)}
                    className="border-destructive/40 text-destructive hover:bg-destructive/10"
                  >
                    <Trash2 className="h-3.5 w-3.5 me-1.5" />
                    {isAr ? "حذف" : "Delete"}
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {tab === "units" && (
        <div className="space-y-8">
          {unitGroups.map((grp) => (
            <section key={grp.anchorId} id={grp.anchorId} className="space-y-3 scroll-mt-24">
              <div className="flex items-center justify-between border-b border-white/10 pb-2">
                <h2 className="text-base font-bold text-indigo-300 flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-indigo-400" />
                  {grp.label}
                </h2>
                <Badge variant="outline" className="text-[11px]">{grp.items.length} units</Badge>
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {grp.items.map((u) => (
                  <Card key={u.id} className="border-white/10 bg-card/60">
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="outline" className="text-[10px] font-mono">{u.id}</Badge>
                        <div className="flex items-center gap-1.5">
                          <Badge variant={u.isFreeTier ? "success" : "secondary"} className="text-[10px]">
                            {u.isFreeTier ? "Free" : "Paid"}
                          </Badge>
                          <Badge variant="outline" className="text-[10px]">{u.difficulty}</Badge>
                        </div>
                      </div>
                      <CardTitle className="text-base mt-2">
                        {pickLocalized({ en: u.titleEn, ar: u.titleAr }, lang)}
                      </CardTitle>
                      <CardDescription className="text-xs">
                        {u.sections?.length ?? 0} sections • {u.mappedQuestionsCount ?? 0} Qs • {u.estimatedMinutes} min • Pass {u.quizPassPercentage}%
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-wrap justify-end gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSecUnit(u);
                          resetSectionForm(u);
                        }}
                      >
                        <Layers className="h-3.5 w-3.5 me-1.5" />
                        {isAr ? "الأقسام" : "Sections"}
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => openUnitEditor(u)}>
                        <Edit3 className="h-3.5 w-3.5 me-1.5" />
                        {isAr ? "تعديل الوحدة" : "Edit Unit"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {tab === "questions" && (
        <div className="space-y-6">
          {questionGroups.map((grp) => (
            <Card key={grp.anchorId} id={grp.anchorId} className="border-white/10 bg-card/60 scroll-mt-24">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center justify-between">
                  <span className="text-indigo-300">{grp.label}</span>
                  <Badge variant="outline" className="text-xs">{grp.items.length} questions</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {grp.items.map((q) => (
                  <div
                    key={q.id}
                    className="flex items-start justify-between gap-3 rounded-lg border border-white/10 bg-background/40 p-3"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant="outline" className="text-[10px] font-mono">{q.id}</Badge>
                        <Badge variant="secondary" className="text-[10px]">{q.domain}</Badge>
                        <span className="text-xs text-muted-foreground">{q.topic} → {q.subtopic}</span>
                      </div>
                      <p className="text-sm">{isAr ? q.questionAr : q.questionEn}</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => openEditQuestion(q)}
                        className="text-indigo-300 hover:bg-indigo-500/10"
                      >
                        <Edit3 className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDeleteQuestion(q.id)}
                        className="text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {tab === "coverage" && coverage && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Card className="border-white/10 bg-card/60">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Total Domains</p>
                <p className="text-xl font-bold mt-1">{coverage.totalDomains ?? 0}</p>
              </CardContent>
            </Card>
            <Card className="border-white/10 bg-card/60">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Units Covered by Quizzes</p>
                <p className="text-xl font-bold text-emerald-400 mt-1">
                  {coverage.unitsWithQuestions ?? 0} / {coverage.totalUnits ?? 0}
                </p>
              </CardContent>
            </Card>
            <Card className="border-white/10 bg-card/60">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Question Bank Size</p>
                <p className="text-xl font-bold mt-1">{coverage.totalQuestions ?? 0}</p>
              </CardContent>
            </Card>
            <Card className="border-white/10 bg-card/60">
              <CardContent className="p-4">
                <p className="text-xs text-muted-foreground">Units Needing Questions</p>
                <p className="text-xl font-bold mt-1">
                  {coverage.unitsNeedingQuestions?.length ?? 0}
                </p>
              </CardContent>
            </Card>
          </div>

          <Card id="cms-cov-domains" className="border-white/10 bg-card/60 scroll-mt-24">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                {(coverage.unitsNeedingQuestions?.length || 0) === 0 ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-amber-400" />
                )}
                Domain & Curriculum Integrity Coverage
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                {(coverage.domains || []).map((d) => (
                  <div key={d.domain} className="flex items-center justify-between rounded-lg border border-white/10 bg-background/40 px-3 py-2">
                    <div>
                      <span className="font-semibold">{d.domain}</span>
                      <span className="text-muted-foreground ms-2">({d.subtopicsCount} subtopics)</span>
                    </div>
                    <Badge variant="outline" className="text-[10px]">
                      {d.total} Q ({d.easy}E / {d.medium}M / {d.hard}H)
                    </Badge>
                  </div>
                ))}
              </div>
              {coverage.unitsNeedingQuestions && coverage.unitsNeedingQuestions.length > 0 && (
                <p className="text-sm text-amber-300">
                  Units missing questions: {coverage.unitsNeedingQuestions.map((u) => u.id).join(", ")}
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}

      {/* Create Learning Path Modal (Pick Major Unit Titles via Dropdown Checklist) */}
      <Modal
        isOpen={createPathOpen}
        onClose={() => setCreatePathOpen(false)}
        className="max-w-xl"
        title={isAr ? "إنشاء مسار تعليمي جديد" : "Create Learning Path from Major Topics"}
        description={
          isAr
            ? "اختر اسم المسار ثم افتح قائمة التايتلز الكبيرة لاختيار الوحدات وضمها معاً."
            : "Compose a learning path and pick multiple major units/titles from the dropdown below."
        }
      >
        <form onSubmit={handleCreatePath} className="space-y-3 pt-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <Input value={newPathTitleEn} onChange={(e) => setNewPathTitleEn(e.target.value)} placeholder="Path Title (EN)" required />
            <Input value={newPathTitleAr} onChange={(e) => setNewPathTitleAr(e.target.value)} placeholder="Path Title (AR)" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Input value={newPathCategory} onChange={(e) => setNewPathCategory(e.target.value)} placeholder="Category (e.g. Architecture)" />
            <Input type="number" value={newPathOrder} onChange={(e) => setNewPathOrder(e.target.value)} placeholder="Display Order" />
          </div>
          <Input value={newPathDescEn} onChange={(e) => setNewPathDescEn(e.target.value)} placeholder="Description (EN)" />
          <Input value={newPathDescAr} onChange={(e) => setNewPathDescAr(e.target.value)} placeholder="Description (AR)" />

          {/* Multi-Select Major Unit Titles Dropdown */}
          <div className="rounded-xl border border-white/10 bg-white/[0.02] p-3 space-y-2">
            <button
              type="button"
              onClick={() => setNewPathUnitDropdownOpen((v) => !v)}
              className="w-full flex items-center justify-between text-xs font-semibold text-indigo-300"
            >
              <span>
                {isAr
                  ? `قائمة المواضيع / التايتلز الكبيرة (${selectedCreateUnitIds.length} محدد)`
                  : `Major Topic / Unit Titles Dropdown (${selectedCreateUnitIds.length} selected)`}
              </span>
              <ChevronDown className={`h-4 w-4 transition-transform ${newPathUnitDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {newPathUnitDropdownOpen && (
              <div className="space-y-2 pt-1">
                <Input
                  value={newPathUnitFilter}
                  onChange={(e) => setNewPathUnitFilter(e.target.value)}
                  placeholder={isAr ? "ابحث في التايتلز الكبيرة..." : "Search major unit titles..."}
                  className="h-8 text-xs bg-black/40"
                />
                <div className="max-h-48 overflow-y-auto space-y-1 pe-1 [scrollbar-width:thin]">
                  {(curriculum?.units || [])
                    .filter((u) => {
                      const q = newPathUnitFilter.trim().toLowerCase();
                      if (!q) return true;
                      return u.titleEn.toLowerCase().includes(q) || u.titleAr.toLowerCase().includes(q) || u.id.toLowerCase().includes(q);
                    })
                    .map((u) => {
                      const checked = selectedCreateUnitIds.includes(u.id);
                      const domainLabel = conceptDomainById.get(u.conceptId) || "";
                      return (
                        <label
                          key={u.id}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-xs cursor-pointer transition-colors ${
                            checked
                              ? "border-indigo-500/45 bg-indigo-500/15 text-white"
                              : "border-white/5 bg-black/20 text-zinc-300 hover:bg-white/5"
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => toggleCreateUnit(u.id)}
                              className="shrink-0 accent-indigo-500"
                            />
                            <span className="truncate font-medium">
                              {pickLocalized({ en: u.titleEn, ar: u.titleAr }, lang)}
                            </span>
                          </div>
                          {domainLabel && (
                            <Badge variant="outline" className="text-[9px] shrink-0">{domainLabel}</Badge>
                          )}
                        </label>
                      );
                    })}
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setCreatePathOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving || !newPathTitleEn.trim()} className="bg-indigo-600 text-white">
              {saving && <Loader2 className="h-4 w-4 me-1.5 animate-spin" />}
              {isAr ? "إنشاء المسار" : "Create Learning Path"}
            </Button>
          </div>
        </form>
      </Modal>

      {/* Delete Learning Path Confirmation Modal (SuperAdmin only) */}
      <Modal
        isOpen={Boolean(confirmDeletePath)}
        onClose={() => setConfirmDeletePath(null)}
        title={isAr ? "تأكيد حذف المسار التعليمي" : "Confirm Delete Learning Path"}
        description={confirmDeletePath ? pickLocalized({ en: confirmDeletePath.titleEn, ar: confirmDeletePath.titleAr }, lang) : ""}
      >
        {confirmDeletePath && (
          <div className="space-y-4 text-sm">
            <p className="text-xs text-zinc-300 leading-relaxed">
              {isAr
                ? `هل أنت متأكد من حذف المسار (${confirmDeletePath.id})؟ ستبقى الوحدات المعيارية نفسها متاحة في المسارات الأخرى.`
                : `Are you sure you want to delete path '${confirmDeletePath.id}'? Canonical units inside it remain intact elsewhere unless orphaned.`}
            </p>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setConfirmDeletePath(null)}>Cancel</Button>
              <Button
                disabled={saving}
                onClick={() => handleDeletePath(confirmDeletePath.id)}
                className="bg-rose-600 hover:bg-rose-700 text-white"
              >
                {saving && <Loader2 className="h-4 w-4 me-1.5 animate-spin" />}
                {isAr ? "حذف المسار نهائياً" : "Delete Path Permanently"}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Edit Path Modal */}
      <Modal isOpen={Boolean(editPath)} onClose={() => setEditPath(null)} title={`Edit Path: ${editPath?.id || ""}`}>
        <div className="space-y-3 pt-2">
          <Input value={pTitleEn} onChange={(e) => setPTitleEn(e.target.value)} placeholder="Title (EN)" />
          <Input value={pTitleAr} onChange={(e) => setPTitleAr(e.target.value)} placeholder="Title (AR)" />
          <div className="grid grid-cols-2 gap-2">
            <Input value={pCategory} onChange={(e) => setPCategory(e.target.value)} placeholder="Category" />
            <Input type="number" value={pOrder} onChange={(e) => setPOrder(e.target.value)} placeholder="Display Order" />
          </div>
          <Input value={pDescEn} onChange={(e) => setPDescEn(e.target.value)} placeholder="Description (EN)" />
          <Input value={pDescAr} onChange={(e) => setPDescAr(e.target.value)} placeholder="Description (AR)" />
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setEditPath(null)}>Cancel</Button>
            <Button disabled={saving} onClick={handleSavePath} className="bg-indigo-600 text-white">Save Path</Button>
          </div>
        </div>
      </Modal>

      {/* Edit Unit Modal */}
      <Modal isOpen={Boolean(editUnit)} onClose={() => setEditUnit(null)} title={`Edit Unit: ${editUnit?.id || ""}`}>
        <div className="space-y-3 pt-2">
          <Input value={uTitleEn} onChange={(e) => setUTitleEn(e.target.value)} placeholder="Title (EN)" />
          <Input value={uTitleAr} onChange={(e) => setUTitleAr(e.target.value)} placeholder="Title (AR)" />
          <Input value={uDescEn} onChange={(e) => setUDescEn(e.target.value)} placeholder="Description (EN)" />
          <Input value={uDescAr} onChange={(e) => setUDescAr(e.target.value)} placeholder="Description (AR)" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <select
              value={uDifficulty}
              onChange={(e) => setUDifficulty(e.target.value)}
              className="rounded-md border border-input bg-slate-950 px-2.5 py-2 text-sm"
            >
              <option value="beginner">beginner</option>
              <option value="intermediate">intermediate</option>
              <option value="advanced">advanced</option>
            </select>
            <Input type="number" value={uMinutes} onChange={(e) => setUMinutes(e.target.value)} placeholder="Minutes" />
            <Input type="number" value={uPassPct} onChange={(e) => setUPassPct(e.target.value)} placeholder="Pass %" />
            <Input type="number" value={uQuizCount} onChange={(e) => setUQuizCount(e.target.value)} placeholder="Quiz Qs" />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Input
              value={uInteractiveMods}
              onChange={(e) => setUInteractiveMods(e.target.value)}
              placeholder="Interactive modules (comma-separated)"
            />
            <select
              value={uPublishStatus}
              onChange={(e) => setUPublishStatus(e.target.value)}
              className="rounded-md border border-input bg-slate-950 px-2.5 py-2 text-sm"
            >
              <option value="Published">Published</option>
              <option value="Review">Review</option>
              <option value="Draft">Draft</option>
            </select>
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={uFreeTier} onChange={(e) => setUFreeTier(e.target.checked)} />
            Available on Free Tier
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setEditUnit(null)}>Cancel</Button>
            <Button disabled={saving} onClick={handleSaveUnit} className="bg-indigo-600 text-white">Save Unit</Button>
          </div>
        </div>
      </Modal>

      {/* Sections Manager Modal */}
      <Modal
        isOpen={Boolean(secUnit)}
        onClose={() => setSecUnit(null)}
        title={secUnit ? `Sections in ${secUnit.id}` : ""}
      >
        <div className="space-y-4 pt-2 max-h-[75vh] overflow-y-auto">
          <div className="space-y-2">
            {(secUnit?.sections || []).map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs">
                <div>
                  <span className="font-mono text-indigo-300">#{s.displayOrder} [{s.type}]</span>{" "}
                  <span className="font-medium text-white">{s.titleEn}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Button size="sm" variant="ghost" onClick={() => openSectionEditor(s)}>
                    <Edit3 className="h-3.5 w-3.5" />
                  </Button>
                  <Button size="sm" variant="ghost" className="text-destructive" onClick={() => handleDeleteSection(s.id)}>
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSaveSection} className="space-y-2.5 border-t border-white/10 pt-3">
            <div className="text-xs font-semibold text-indigo-300">
              {editingSec ? `Editing ${editingSec.id}` : "Add New Section"}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <select
                value={sType}
                onChange={(e) => setSType(e.target.value)}
                className="rounded-md border border-input bg-slate-950 px-2 py-2 text-xs"
              >
                <option value="theory">theory</option>
                <option value="code">code</option>
                <option value="interactive">interactive</option>
                <option value="example">example</option>
                <option value="exercise">exercise</option>
                <option value="summary">summary</option>
              </select>
              <Input type="number" value={sOrder} onChange={(e) => setSOrder(e.target.value)} placeholder="Order" />
              <label className="flex items-center gap-1.5 text-xs">
                <input type="checkbox" checked={sRequired} onChange={(e) => setSRequired(e.target.checked)} />
                Required
              </label>
            </div>
            <Input value={sTitleEn} onChange={(e) => setSTitleEn(e.target.value)} placeholder="Section Title (EN)" required />
            <Input value={sTitleAr} onChange={(e) => setSTitleAr(e.target.value)} placeholder="Section Title (AR)" />
            <textarea
              value={sContentEn}
              onChange={(e) => setSContentEn(e.target.value)}
              placeholder="Markdown Content (EN)"
              rows={3}
              required
              className="w-full rounded-md border border-input bg-slate-950 px-3 py-2 text-xs"
            />
            <textarea
              value={sContentAr}
              onChange={(e) => setSContentAr(e.target.value)}
              placeholder="Markdown Content (AR)"
              rows={2}
              className="w-full rounded-md border border-input bg-slate-950 px-3 py-2 text-xs"
            />
            <div className="grid grid-cols-2 gap-2">
              <Input value={sCodeLang} onChange={(e) => setSCodeLang(e.target.value)} placeholder="Code Lang (e.g. javascript)" />
              <Input value={sInteractiveId} onChange={(e) => setSInteractiveId(e.target.value)} placeholder="Interactive module ID" />
            </div>
            <textarea
              value={sCode}
              onChange={(e) => setSCode(e.target.value)}
              placeholder="Optional code snippet"
              rows={2}
              dir="ltr"
              className="w-full rounded-md border border-input bg-slate-950 px-3 py-2 text-xs font-mono"
            />
            <Input value={sOutput} onChange={(e) => setSOutput(e.target.value)} placeholder="Expected Output (optional)" />
            <div className="flex justify-end gap-2">
              {editingSec && secUnit && (
                <Button type="button" variant="outline" size="sm" onClick={() => resetSectionForm(secUnit)}>
                  New Mode
                </Button>
              )}
              <Button type="submit" size="sm" disabled={saving} className="bg-indigo-600 text-white">
                {editingSec ? "Update Section" : "Add Section"}
              </Button>
            </div>
          </form>
        </div>
      </Modal>

      {/* Create / Edit Question Modal */}
      <Modal
        isOpen={qModalOpen}
        onClose={() => setQModalOpen(false)}
        title={editingQId ? `Edit Question: ${editingQId}` : "Add Assessment Question"}
      >
        <form onSubmit={handleSaveQuestion} className="space-y-3 pt-2">
          <div className="grid grid-cols-2 gap-2">
            <Input value={qDomain} onChange={(e) => setQDomain(e.target.value)} placeholder="Domain" required />
            <Input value={qTopic} onChange={(e) => setQTopic(e.target.value)} placeholder="Topic" required />
          </div>
          <div className="grid grid-cols-3 gap-2">
            <Input value={qSubtopic} onChange={(e) => setQSubtopic(e.target.value)} placeholder="Subtopic" required />
            <select
              value={qDifficulty}
              onChange={(e) => setQDifficulty(e.target.value)}
              className="rounded-md border border-input bg-slate-950 px-2.5 py-2 text-sm"
            >
              <option value="easy">easy</option>
              <option value="medium">medium</option>
              <option value="hard">hard</option>
            </select>
            <select
              value={qType}
              onChange={(e) => setQType(e.target.value)}
              className="rounded-md border border-input bg-slate-950 px-2.5 py-2 text-sm"
            >
              <option value="concept">concept</option>
              <option value="code-output">code-output</option>
              <option value="code-trace">code-trace</option>
              <option value="complexity">complexity</option>
              <option value="debugging">debugging</option>
              <option value="scenario">scenario</option>
            </select>
          </div>
          <Input value={qEn} onChange={(e) => setQEn(e.target.value)} placeholder="Question Prompt (EN)" required />
          <Input value={qAr} onChange={(e) => setQAr(e.target.value)} placeholder="Question Prompt (AR)" />
          <div className="grid grid-cols-2 gap-2">
            <Input value={qOptA} onChange={(e) => setQOptA(e.target.value)} placeholder="Option A" required />
            <Input value={qOptB} onChange={(e) => setQOptB(e.target.value)} placeholder="Option B" required />
            <Input value={qOptC} onChange={(e) => setQOptC(e.target.value)} placeholder="Option C" required />
            <Input value={qOptD} onChange={(e) => setQOptD(e.target.value)} placeholder="Option D" required />
          </div>
          <div className="grid grid-cols-2 gap-2 items-center">
            <select
              value={qCorrectKey}
              onChange={(e) => setQCorrectKey(e.target.value as "a" | "b" | "c" | "d")}
              className="rounded-md border border-input bg-slate-950 px-2.5 py-2 text-sm"
            >
              <option value="a">Correct: Option A</option>
              <option value="b">Correct: Option B</option>
              <option value="c">Correct: Option C</option>
              <option value="d">Correct: Option D</option>
            </select>
            <Input value={qUnitId} onChange={(e) => setQUnitId(e.target.value)} placeholder="Attach Unit ID (optional)" />
          </div>
          <Input value={qExpEn} onChange={(e) => setQExpEn(e.target.value)} placeholder="Explanation (EN)" required />
          <Input value={qExpAr} onChange={(e) => setQExpAr(e.target.value)} placeholder="Explanation (AR)" />
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setQModalOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={saving} className="bg-indigo-600 text-white">
              {editingQId ? "Save Changes" : "Create Question"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
