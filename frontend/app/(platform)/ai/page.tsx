"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AiService } from "@/lib/api/ai.service";
import { apiClient, getApiErrorMessage } from "@/lib/api/client";
import { useAuth } from "@/lib/auth/auth-context";
import { AiMarkdown } from "@/components/ai/ai-markdown";
import type {
  AiConversationDetailsDto,
  AiConversationSummaryDto,
  AiGroundedSourceDto,
  AiMentorModeName,
  AiMessageDto,
  AiProviderStatusDto,
  AiQuotaDto,
  CodeAnalysisReportDto
} from "@/types/ai";
import {
  Bot,
  Send,
  User,
  Loader2,
  Sparkles,
  MessageSquarePlus,
  Trash2,
  Edit3,
  Check,
  X,
  PanelRightClose,
  PanelRightOpen,
  ArrowUp,
  History,
  BookOpen,
  Copy,
  RotateCw,
  ShieldCheck,
  Search,
  ChevronDown,
  Settings2,
  Code2,
  Cpu,
  Square,
  AlertTriangle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/utils";
import { useI18n } from "@/lib/i18n/i18n-context";

const MENTOR_MODES: Array<{ value: AiMentorModeName; en: string; ar: string }> = [
  { value: "Study", en: "Study", ar: "مذاكرة" },
  { value: "Explain", en: "Explain", ar: "شرح عميق" },
  { value: "Hint", en: "Socratic Hint", ar: "تلميح تدريجي" },
  { value: "Quiz", en: "Quiz Me", ar: "اختبرني" },
  { value: "Revision", en: "Revision", ar: "مراجعة" },
  { value: "CareerMentor", en: "Coach", ar: "خطة وتوجيه" }
];

const QUICK_PROMPTS: Array<{ en: string; ar: string }> = [
  {
    en: "Analyze my study progress and recommend what to focus on next.",
    ar: "حلل نقاط ضعفي واقترح لي ماذا أذاكر الآن في خطتي."
  },
  {
    en: "Compare BFS vs DFS and tell me which pitfalls break solutions.",
    ar: "ما الفرق بين BFS و DFS ومتى أستخدم كل منهما؟"
  },
  {
    en: "How do PostgreSQL B-Tree indexes speed up WHERE and JOIN queries?",
    ar: "كيف تسرّع فهارس B-Tree في قواعد البيانات استعلامات البحث والربط؟"
  },
  {
    en: "Quiz me with a practice MCQ question to test my mastery.",
    ar: "اختبرني بسؤال عملي من بنك الأسئلة في موضوع مهم."
  }
];

interface UnitOption {
  id: string;
  titleEn: string;
  titleAr: string;
  pathTitleEn: string;
  pathTitleAr: string;
}

function extractUnitIdFromMessages(msgs: AiMessageDto[]): string | null {
  for (const m of msgs) {
    if (m.role !== "System") continue;
    const match = m.content.match(/UnitId:\s*([a-zA-Z0-9_-]+)/i);
    if (match?.[1]) return match[1];
  }
  return null;
}

function formatModelLabel(modelUsed?: string | null, isAr = false): string {
  if (!modelUsed) return isAr ? "محرك المنهج L4" : "Knowledge RAG L4";
  if (modelUsed.startsWith("L4:") || modelUsed === "guided-fallback-l3") {
    return modelUsed.includes("failover")
      ? isAr
        ? "تبديل تلقائي -> L4 RAG"
        : "Auto-Failover -> L4 RAG"
      : isAr
        ? "محرك المنهج L4 RAG"
        : "L4 Knowledge RAG";
  }
  return modelUsed;
}

export default function AiMentorPage() {
  const { t, language, isRtl } = useI18n();
  const { user } = useAuth();
  const isAr = language === "ar";
  const isAdmin = Boolean(user?.roles?.some((r) => r === "Admin" || r === "SuperAdmin"));

  const [status, setStatus] = useState<AiProviderStatusDto | null>(null);
  const [quota, setQuota] = useState<AiQuotaDto | null>(null);
  const [selectedMode, setSelectedMode] = useState<AiMentorModeName>("Study");
  const [unitOptions, setUnitOptions] = useState<UnitOption[]>([]);
  const [selectedUnitId, setSelectedUnitId] = useState<string>("");

  const [historyList, setHistoryList] = useState<AiConversationSummaryDto[]>([]);
  const [historySearch, setHistorySearch] = useState("");
  const [conversation, setConversation] = useState<AiConversationDetailsDto | null>(null);
  const [messages, setMessages] = useState<AiMessageDto[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  const [showHistory, setShowHistory] = useState(true);
  const [showLayersPanel, setShowLayersPanel] = useState(false);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameText, setRenameText] = useState("");
  const [actingChatId, setActingChatId] = useState<string | null>(null);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  // Streaming, Code Analyzer Drawer, Grounding Sources & Follow-up Chips
  const [showCodeDrawer, setShowCodeDrawer] = useState(false);
  const [codeInput, setCodeInput] = useState("");
  const [codeLang, setCodeLang] = useState("cpp");
  const [codePreviewReport, setCodePreviewReport] = useState<CodeAnalysisReportDto | null>(null);
  const [isAnalyzingCode, setIsAnalyzingCode] = useState(false);
  const [streamingContent, setStreamingContent] = useState("");
  const [latestIntent, setLatestIntent] = useState<string | null>(null);
  const [latestSources, setLatestSources] = useState<AiGroundedSourceDto[]>([]);
  const [followUpChips, setFollowUpChips] = useState<string[]>([]);
  const [latestCodeReport, setLatestCodeReport] = useState<CodeAnalysisReportDto | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const prevMsgCountRef = useRef<number>(0);

  const refreshQuota = async () => {
    try {
      const q = await AiService.getQuota();
      setQuota(q);
    } catch {
      // Ignore quota polling failures cleanly
    }
  };

  useEffect(() => {
    const init = async () => {
      try {
        const requestedChatId =
          typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("chat") : null;

        const [convos, providerStatus, quotaRes] = await Promise.all([
          AiService.getMyConversations(),
          AiService.getStatus().catch(() => ({ provider: "LearnCS-Knowledge-RAG", isLiveConfigured: false })),
          AiService.getQuota().catch(() => null)
        ]);
        setStatus(providerStatus);
        if (quotaRes) setQuota(quotaRes);
        setHistoryList(convos);

        const preferred =
          (requestedChatId ? convos.find((c) => c.id === requestedChatId) : null) ||
          convos.find((c) => c.isActive) ||
          convos[0];

        if (preferred) {
          const details = await AiService.getConversationById(preferred.id);
          setConversation(details);
          setMessages(details.messages);
          setSelectedMode((details.mode as AiMentorModeName) || "Study");
          prevMsgCountRef.current = details.messages.length;
        }
      } catch (err) {
        console.error("Failed to load conversations", err);
      } finally {
        setIsInitializing(false);
      }

      // Lazy load curriculum unit choices for optional grounding selector
      try {
        const res = await apiClient.get<any[]>("/api/curriculum/paths");
        const opts: UnitOption[] = [];
        const seen = new Set<string>();
        for (const p of res.data || []) {
          for (const m of p.modules || []) {
            for (const u of m.units || []) {
              if (!u?.id || seen.has(u.id)) continue;
              seen.add(u.id);
              opts.push({
                id: u.id,
                titleEn: u.title?.en || u.id,
                titleAr: u.title?.ar || u.title?.en || u.id,
                pathTitleEn: p.title?.en || p.id,
                pathTitleAr: p.title?.ar || p.title?.en || p.id
              });
            }
          }
        }
        setUnitOptions(opts);
      } catch {
        // Optional context list
      }
    };
    init();
  }, []);

  useEffect(() => {
    if (messages.length > prevMsgCountRef.current) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    prevMsgCountRef.current = messages.length;
  }, [messages.length]);

  const selectedUnitMeta = useMemo(
    () => unitOptions.find((u) => u.id === selectedUnitId) || null,
    [unitOptions, selectedUnitId]
  );

  const activeConversationUnitId = useMemo(
    () => extractUnitIdFromMessages(messages),
    [messages]
  );

  const activeUnitLabel = useMemo(() => {
    if (!activeConversationUnitId) return null;
    const found = unitOptions.find((u) => u.id === activeConversationUnitId);
    if (!found) return activeConversationUnitId;
    return isAr ? found.titleAr : found.titleEn;
  }, [activeConversationUnitId, unitOptions, isAr]);

  const filteredHistory = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    if (!q) return historyList;
    return historyList.filter(
      (c) =>
        (c.title || "").toLowerCase().includes(q) ||
        c.mode.toLowerCase().includes(q)
    );
  }, [historyList, historySearch]);

  const handleSelectConversation = async (id: string) => {
    if (isLoading || isRegenerating || id === conversation?.id) return;
    setIsInitializing(true);
    setFollowUpChips([]);
    setLatestSources([]);
    setLatestIntent(null);
    setLatestCodeReport(null);
    try {
      const details = await AiService.getConversationById(id);
      setConversation(details);
      setMessages(details.messages);
      setSelectedMode((details.mode as AiMentorModeName) || "Study");
      prevMsgCountRef.current = details.messages.length;
    } catch (err) {
      console.error("Failed to switch conversation", err);
    } finally {
      setIsInitializing(false);
    }
  };

  const handleModeChange = async (nextMode: AiMentorModeName) => {
    setSelectedMode(nextMode);
    if (conversation && !isLoading) {
      try {
        const updated = await AiService.renameConversation(
          conversation.id,
          conversation.title || "",
          nextMode
        );
        setConversation((prev) => (prev ? { ...prev, mode: nextMode } : prev));
        setHistoryList((prev) =>
          prev.map((c) => (c.id === conversation.id ? { ...c, mode: updated.mode } : c))
        );
      } catch {
        // Silently keep local mode selection if update failed
      }
    }
  };

  const handleStartNew = async (modeOverride?: AiMentorModeName, initialPrompt?: string) => {
    const modeToUse = modeOverride || selectedMode;
    setIsInitializing(true);
    try {
      const modeLabel = MENTOR_MODES.find((m) => m.value === modeToUse);
      const unitContextStr = selectedUnitMeta
        ? `Unit Title: ${selectedUnitMeta.titleEn} | Arabic Title: ${selectedUnitMeta.titleAr} | Path: ${selectedUnitMeta.pathTitleEn}`
        : undefined;

      const defaultTitle = selectedUnitMeta
        ? isAr
          ? `${selectedUnitMeta.titleAr}`
          : `${selectedUnitMeta.titleEn}`
        : isAr
          ? `جلسة ${modeLabel?.ar || "تعلم"}`
          : `${modeLabel?.en || "Study"} Session`;

      const newConvo = await AiService.startConversation({
        mode: modeToUse,
        title: defaultTitle,
        unitId: selectedUnitMeta?.id,
        unitContext: unitContextStr,
        initialMessage: initialPrompt
      });
      setConversation(newConvo);
      setMessages(newConvo.messages);
      setSelectedMode((newConvo.mode as AiMentorModeName) || modeToUse);
      prevMsgCountRef.current = newConvo.messages.length;
      const refreshed = await AiService.getMyConversations().catch(() => null);
      if (refreshed) setHistoryList(refreshed);
      if (initialPrompt) await refreshQuota();
    } catch (err) {
      console.error("Failed to start conversation", err);
    } finally {
      setIsInitializing(false);
    }
  };

  const handleDeleteConversation = async (id: string) => {
    if (actingChatId) return;
    setActingChatId(id);
    try {
      await AiService.deleteConversation(id);
      const updatedList = historyList.filter((c) => c.id !== id);
      setHistoryList(updatedList);
      if (conversation?.id === id) {
        if (updatedList.length > 0) {
          const nextDetails = await AiService.getConversationById(updatedList[0].id);
          setConversation(nextDetails);
          setMessages(nextDetails.messages);
          setSelectedMode((nextDetails.mode as AiMentorModeName) || "Study");
          prevMsgCountRef.current = nextDetails.messages.length;
        } else {
          setConversation(null);
          setMessages([]);
          prevMsgCountRef.current = 0;
        }
      }
    } catch (err) {
      console.error("Failed to delete conversation", err);
    } finally {
      setActingChatId(null);
    }
  };

  const handleCommitRename = async (id: string) => {
    const trimmed = renameText.trim();
    if (!trimmed) {
      setRenamingId(null);
      return;
    }
    setActingChatId(id);
    try {
      const updated = await AiService.renameConversation(id, trimmed);
      setHistoryList((prev) => prev.map((c) => (c.id === id ? { ...c, title: updated.title } : c)));
      if (conversation?.id === id) {
        setConversation((prev) => (prev ? { ...prev, title: updated.title } : prev));
      }
      setRenamingId(null);
    } catch (err) {
      console.error("Failed to rename conversation", err);
    } finally {
      setActingChatId(null);
    }
  };

  const handleStopStreaming = () => {
    abortControllerRef.current?.abort();
  };

  const handleAnalyzeCodePreview = async () => {
    const cleanCode = codeInput.trim();
    if (!cleanCode || isAnalyzingCode) return;
    setIsAnalyzingCode(true);
    try {
      const report = await AiService.analyzeCode(`\`\`\`${codeLang}\n${cleanCode}\n\`\`\``);
      setCodePreviewReport(report);
    } catch {
      setCodePreviewReport(null);
    } finally {
      setIsAnalyzingCode(false);
    }
  };

  const submitMessage = async (textOverride?: string) => {
    const rawPrompt = (textOverride ?? input).trim();
    const attachedCode = !textOverride && showCodeDrawer && codeInput.trim()
      ? `\n\n\`\`\`${codeLang}\n${codeInput.trim()}\n\`\`\``
      : "";
    const userText = `${rawPrompt || (attachedCode ? (isAr ? "حلل هذا الكود واذكر التعقيد والأخطاء المحتملة:" : "Analyze this code's complexity, bugs, and edge cases:") : "")}${attachedCode}`.trim();

    if (!userText || !conversation || isLoading || isRegenerating) return;

    if (!textOverride) {
      setInput("");
      if (attachedCode) {
        setCodeInput("");
        setCodePreviewReport(null);
        setShowCodeDrawer(false);
      }
    }

    setMessages((prev) => prev.filter((m) => m.id !== "error-msg"));
    setStreamingContent("");
    setFollowUpChips([]);
    setLatestSources([]);
    setLatestCodeReport(null);

    const tempUserMsg: AiMessageDto = {
      id: Date.now().toString(),
      conversationId: conversation.id,
      role: "User",
      content: userText,
      createdAt: new Date().toISOString()
    };

    const isFirstUserTurn = !messages.some((m) => m.role === "User");
    setMessages((prev) => [...prev, tempUserMsg]);
    setIsLoading(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;
    let streamedAccum = "";
    let finalizedMessage: AiMessageDto | null = null;

    try {
      await AiService.streamMessage(
        conversation.id,
        { content: userText },
        (ev) => {
          if (ev.type === "meta") {
            if (ev.intent) setLatestIntent(ev.intent);
            if (ev.sources) setLatestSources(ev.sources);
            if (ev.followUpSuggestions) setFollowUpChips(ev.followUpSuggestions);
            if (ev.codeAnalysis) setLatestCodeReport(ev.codeAnalysis);
          } else if (ev.type === "token") {
            streamedAccum += ev.delta;
            setStreamingContent(streamedAccum);
            messagesEndRef.current?.scrollIntoView({ behavior: "auto" });
          } else if (ev.type === "done") {
            finalizedMessage = ev.message;
            if (ev.intent) setLatestIntent(ev.intent);
            if (ev.sources) setLatestSources(ev.sources);
            if (ev.followUpSuggestions) setFollowUpChips(ev.followUpSuggestions);
            if (ev.codeAnalysis) setLatestCodeReport(ev.codeAnalysis);
          } else if (ev.type === "error") {
            throw new Error(ev.message);
          }
        },
        controller.signal
      );

      if (finalizedMessage) {
        setMessages((prev) => [...prev, finalizedMessage!]);
      } else if (streamedAccum.trim()) {
        setMessages((prev) => [
          ...prev,
          {
            id: `stream-${Date.now()}`,
            conversationId: conversation.id,
            role: "Assistant",
            content: streamedAccum.trim(),
            createdAt: new Date().toISOString()
          }
        ]);
      }

      const refreshedList = await AiService.getMyConversations().catch(() => null);
      if (refreshedList) {
        setHistoryList(refreshedList);
        if (isFirstUserTurn) {
          const updatedMeta = refreshedList.find((c) => c.id === conversation.id);
          if (updatedMeta?.title) {
            setConversation((prev) => (prev ? { ...prev, title: updatedMeta.title } : prev));
          }
        }
      }
      await refreshQuota();
    } catch (err: any) {
      if (err?.name === "AbortError") {
        if (streamedAccum.trim()) {
          setMessages((prev) => [
            ...prev,
            {
              id: `aborted-${Date.now()}`,
              conversationId: conversation.id,
              role: "Assistant",
              content: streamedAccum.trim() + (isAr ? "\n\n_(تم إيقاف البث بناءً على طلبك)_" : "\n\n_(Stopped by user)_"),
              createdAt: new Date().toISOString()
            }
          ]);
        }
      } else {
        console.error("Failed to send message", err);
        const code = err?.code || err?.response?.data?.code;
        const quotaExceededText =
          code === "DAILY_AI_QUOTA_REACHED"
            ? isAr
              ? "وصلت للحد اليومي لرسائل المعلم الذكي على خطتك الحالية. قم بالترقية من صفحة الخطط للحصول على رصيد أكبر أو غير محدود."
              : getApiErrorMessage(err, "Daily AI Mentor quota reached. Upgrade in Plans to increase your allowance.")
            : getApiErrorMessage(err, t.aiPage.connectionError);

        setMessages((prev) => [
          ...prev,
          {
            id: "error-msg",
            conversationId: conversation.id,
            role: "Assistant",
            content: quotaExceededText,
            createdAt: new Date().toISOString()
          }
        ]);
        await refreshQuota();
      }
    } finally {
      abortControllerRef.current = null;
      setStreamingContent("");
      setIsLoading(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitMessage();
  };

  const handleRegenerate = async () => {
    if (!conversation || isLoading || isRegenerating) return;
    setIsRegenerating(true);
    try {
      const fresh = await AiService.regenerateLastResponse(conversation.id, selectedMode);
      setMessages((prev) => {
        const next = [...prev];
        while (next.length > 0 && next[next.length - 1].role === "Assistant") {
          next.pop();
        }
        return [...next, fresh];
      });
      await refreshQuota();
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: "error-msg",
          conversationId: conversation.id,
          role: "Assistant",
          content: getApiErrorMessage(err, t.aiPage.connectionError),
          createdAt: new Date().toISOString()
        }
      ]);
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleCopyMessage = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsgId(id);
      setTimeout(() => setCopiedMsgId(null), 1600);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  if (isInitializing) {
    return (
      <div className="h-[80vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
      </div>
    );
  }

  const quotaLimitReached = Boolean(quota && quota.dailyLimit > 0 && quota.remainingToday <= 0);

  if (!conversation) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="rounded-3xl border border-white/10 bg-zinc-950/90 min-h-[75vh] flex flex-col items-center justify-center max-w-4xl mx-auto text-center px-6 py-12 shadow-xl"
      >
        <div className="w-16 h-16 bg-indigo-500/15 border border-indigo-500/30 rounded-2xl flex items-center justify-center mb-5">
          <Sparkles className="w-8 h-8 text-indigo-300" />
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white mb-3">{t.aiPage.emptyTitle}</h1>
        <p className="text-zinc-400 mb-6 text-sm sm:text-base max-w-xl">{t.aiPage.emptyDesc}</p>

        {/* Modes */}
        <div className="flex flex-wrap justify-center gap-2 mb-5">
          {MENTOR_MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setSelectedMode(m.value)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-semibold border transition-all",
                selectedMode === m.value
                  ? "bg-indigo-600 border-indigo-400 text-white"
                  : "border-white/10 bg-white/5 text-neutral-300 hover:bg-white/10"
              )}
            >
              {isAr ? m.ar : m.en}
            </button>
          ))}
        </div>

        {/* Optional Unit Anchor */}
        {unitOptions.length > 0 && (
          <div className="w-full max-w-md mb-6 text-start">
            <label className="text-[11px] font-medium text-zinc-400 block mb-1.5">
              {isAr ? "ربط المحادثة بوحدة دراسية (اختياري):" : "Anchor Session to a Curriculum Unit (Optional):"}
            </label>
            <select
              value={selectedUnitId}
              onChange={(e) => setSelectedUnitId(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-zinc-900 px-3.5 py-2.5 text-xs text-zinc-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="">
                {isAr ? "مسار عام (كل علوم الحاسوب + RAG التلقائي)" : "General CS Mentor (Auto RAG Across All 80 Units)"}
              </option>
              {unitOptions.map((u) => (
                <option key={u.id} value={u.id}>
                  {isAr ? `${u.pathTitleAr} - ${u.titleAr}` : `${u.pathTitleEn} - ${u.titleEn}`}
                </option>
              ))}
            </select>
          </div>
        )}

        <Button
          onClick={() => handleStartNew()}
          className="bg-indigo-600 hover:bg-indigo-500 text-white h-11 px-7 rounded-xl text-sm font-semibold"
        >
          {t.aiPage.startBtn}
        </Button>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-2xl text-start">
          {QUICK_PROMPTS.map((q, idx) => {
            const text = isAr ? q.ar : q.en;
            return (
              <button
                key={idx}
                type="button"
                onClick={async () => {
                  await handleStartNew(selectedMode, text);
                }}
                className="rounded-xl border border-white/10 bg-black/30 hover:border-indigo-400/40 px-4 py-3 text-xs text-zinc-300 transition-all leading-relaxed"
              >
                {text}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const visibleMessages = messages.filter((m) => m.role !== "System");
  const lastAssistantIdx = visibleMessages.reduce((acc, m, i) => (m.role === "Assistant" ? i : acc), -1);

  const renderHistoryDrawer = () => (
    <aside
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full md:w-72 lg:w-80 shrink-0 border-t md:border-t-0 md:border-l border-white/10 bg-zinc-950/95 flex flex-col min-h-0 max-h-72 md:max-h-full overflow-hidden"
    >
      <div className="shrink-0 px-4 py-3 border-b border-white/10 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <History className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-semibold text-white">
              {isAr ? `سجل المحادثات (${historyList.length})` : `Chat History (${historyList.length})`}
            </span>
          </div>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => handleStartNew()}
              title={t.aiPage.newChat}
              className="h-7 w-7 text-indigo-300 hover:text-white hover:bg-white/10"
            >
              <MessageSquarePlus className="w-4 h-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowHistory(false)}
              title={isAr ? "إخفاء الشريط" : "Hide History"}
              className="h-7 w-7 text-zinc-400 hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {historyList.length > 3 && (
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-zinc-500 absolute start-2.5 top-1/2 -translate-y-1/2" />
            <Input
              value={historySearch}
              onChange={(e) => setHistorySearch(e.target.value)}
              placeholder={isAr ? "بحث في المحادثات..." : "Filter chats..."}
              className="h-8 ps-8 text-xs bg-zinc-900 border-white/10"
            />
          </div>
        )}
      </div>

      <div
        data-lenis-prevent
        className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain touch-pan-y p-2.5 space-y-1.5 [scrollbar-width:thin] [scrollbar-color:rgba(129,140,248,0.4)_transparent]"
      >
        {filteredHistory.length === 0 ? (
          <p className="text-xs text-zinc-500 text-center py-6">
            {isAr ? "لا توجد محادثات مطابقة." : "No matching chats."}
          </p>
        ) : (
          filteredHistory.map((c) => {
            const isSelected = c.id === conversation.id;
            const isEditingThis = renamingId === c.id;
            return (
              <div
                key={c.id}
                className={cn(
                  "group rounded-xl border p-2.5 transition-colors",
                  isSelected
                    ? "border-indigo-500/45 bg-indigo-500/10"
                    : "border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
                )}
              >
                {isEditingThis ? (
                  <div className="flex items-center gap-1.5">
                    <Input
                      value={renameText}
                      onChange={(e) => setRenameText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleCommitRename(c.id);
                        if (e.key === "Escape") setRenamingId(null);
                      }}
                      className="h-7 text-xs bg-black/50 border-indigo-400/50"
                      autoFocus
                    />
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-emerald-400 shrink-0"
                      onClick={() => handleCommitRename(c.id)}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="h-7 w-7 text-zinc-400 shrink-0"
                      onClick={() => setRenamingId(null)}
                    >
                      <X className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleSelectConversation(c.id)}
                      className="flex-1 min-w-0 text-start"
                    >
                      <div className={cn("text-xs font-medium truncate", isSelected ? "text-white" : "text-zinc-300")}>
                        {c.title || c.mode}
                      </div>
                      <div className="text-[10px] text-zinc-500 flex items-center gap-1.5 mt-0.5">
                        <span>{c.mode}</span>
                        <span>•</span>
                        <span>{c.messagesCount} msg</span>
                      </div>
                    </button>

                    <div className="flex items-center gap-0.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setRenamingId(c.id);
                          setRenameText(c.title || c.mode);
                        }}
                        title={isAr ? "تغيير الاسم" : "Rename"}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-indigo-300 hover:bg-white/10 transition-colors"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={actingChatId === c.id}
                        onClick={() => handleDeleteConversation(c.id)}
                        title={isAr ? "حذف المحادثة" : "Delete Chat"}
                        className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors disabled:opacity-40"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </aside>
  );

  return (
    <div
      dir="ltr"
      className="h-[calc(100dvh-7.5rem)] max-w-6xl mx-auto flex flex-col md:flex-row bg-zinc-950/90 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
    >
      {/* Left/Center Main Chat Pane */}
      <div dir={isRtl ? "rtl" : "ltr"} className="flex-1 min-w-0 min-h-0 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6 border-b border-white/10 bg-zinc-950">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 bg-indigo-500/15 rounded-xl flex items-center justify-center border border-indigo-500/30 shrink-0">
              <Bot className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white truncate max-w-[240px] sm:max-w-[340px]">
                  {conversation.title || t.aiPage.headerTitle}
                </h2>
                {status && (
                  <button
                    type="button"
                    onClick={() => setShowLayersPanel((v) => !v)}
                    className="inline-flex items-center gap-1 rounded-full border border-indigo-500/35 bg-indigo-500/10 px-2.5 py-0.5 text-[10px] font-medium text-indigo-300 hover:bg-indigo-500/20 transition-colors"
                  >
                    <ShieldCheck className="w-3 h-3" />
                    {status.isLiveConfigured
                      ? `Live: ${status.provider}`
                      : isAr
                        ? "محرك المنهج L4 (4 طبقات)"
                        : "4-Layer L4 RAG Ready"}
                    <ChevronDown className={cn("w-3 h-3 transition-transform", showLayersPanel && "rotate-180")} />
                  </button>
                )}
                {quota && (
                  <Badge
                    variant={quotaLimitReached ? "destructive" : "secondary"}
                    className="text-[10px] tabular-nums"
                  >
                    {quota.dailyLimit < 0
                      ? `${quota.usedToday} / Unlimited`
                      : `${quota.usedToday} / ${quota.dailyLimit} today`}
                  </Badge>
                )}
              </div>
              <p className="text-[11px] text-zinc-400 flex items-center gap-1.5 mt-0.5">
                <span
                  className={cn(
                    "w-2 h-2 rounded-full inline-block",
                    status?.isLiveConfigured ? "bg-emerald-500" : "bg-indigo-400"
                  )}
                />
                {status?.isLiveConfigured
                  ? t.aiPage.onlineStatus
                  : isAr
                    ? "توجيه تلقائي عبر 4 طبقات حتى 80 وحدة منهجية دون توقف"
                    : "4-layer zero-downtime routing + 80-unit curriculum RAG"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {MENTOR_MODES.map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => handleModeChange(m.value)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-[11px] border transition-colors",
                  selectedMode === m.value
                    ? "bg-indigo-600 border-indigo-500 text-white"
                    : "border-white/10 text-zinc-400 hover:text-white"
                )}
              >
                {isAr ? m.ar : m.en}
              </button>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={() => handleStartNew()}
              className="border-white/10 text-zinc-300 hover:text-white hover:bg-white/5 h-7 px-2.5 text-xs"
              size="sm"
            >
              <MessageSquarePlus className="w-3.5 h-3.5 me-1" />
              {t.aiPage.newChat}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowHistory((v) => !v)}
              className="border-white/10 text-zinc-300 hover:text-white hover:bg-white/5 h-7 px-2.5 text-xs"
              title={showHistory ? (isAr ? "إخفاء سجل الشات" : "Hide History") : (isAr ? "إظهار سجل الشات" : "Show History")}
            >
              {showHistory ? <PanelRightClose className="w-3.5 h-3.5 me-1" /> : <PanelRightOpen className="w-3.5 h-3.5 me-1" />}
              {showHistory ? (isAr ? "السجل" : "Hide") : (isAr ? "السجل" : "History")}
            </Button>
          </div>
        </div>

        {/* Collapsible 4-Layer Resilience Inspector */}
        {showLayersPanel && status && (
          <div className="shrink-0 border-b border-white/10 bg-zinc-900/75 px-4 py-3 md:px-6 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-white">
                {isAr ? "حالة طبقات الذكاء الاصطناعي التلقائية (Failover Chain)" : "Live 4-Layer AI Failover Pipeline"}
              </span>
              {isAdmin && (
                <Link
                  href="/admin/ai"
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-indigo-300 hover:text-white"
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  {isAr ? "إدارة المفاتيح والاختبار" : "Configure Keys & Test Layers"}
                </Link>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {(status.layers && status.layers.length > 0
                ? status.layers
                : [
                    { layerNumber: 1, layerName: "Layer 1 (Primary)", provider: "none", modelName: "-", status: "unconfigured", cooldownRemainingSeconds: 0 },
                    { layerNumber: 2, layerName: "Layer 2 (Failover)", provider: "none", modelName: "-", status: "unconfigured", cooldownRemainingSeconds: 0 },
                    { layerNumber: 3, layerName: "Layer 3 (Ollama/Local)", provider: "none", modelName: "-", status: "unconfigured", cooldownRemainingSeconds: 0 },
                    { layerNumber: 4, layerName: "Layer 4 (LearnCS RAG)", provider: "learncs-rag", modelName: "80 Units / 247 Sessions", status: "always_on", cooldownRemainingSeconds: 0 }
                  ]
              ).map((layer) => (
                <div
                  key={layer.layerNumber}
                  className="rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-[11px] space-y-0.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-semibold text-zinc-200 truncate">L{layer.layerNumber} · {layer.provider}</span>
                    <span
                      className={cn(
                        "px-1.5 py-0.5 rounded text-[10px] font-mono",
                        layer.status === "ready" || layer.status === "always_on" || layer.status === "local"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : layer.status === "cooldown"
                            ? "bg-amber-500/15 text-amber-300"
                            : "bg-white/5 text-zinc-500"
                      )}
                    >
                      {layer.status === "cooldown" ? `${layer.cooldownRemainingSeconds}s` : layer.status}
                    </span>
                  </div>
                  <div className="text-[10px] text-zinc-400 truncate font-mono">{layer.modelName || "-"}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Active Context Banner (when chat is tied to a Curriculum Unit OR picker for starting next) */}
        <div className="shrink-0 border-b border-white/5 bg-zinc-950/60 px-4 py-2 md:px-6 flex flex-wrap items-center justify-between gap-2 text-xs">
          {activeConversationUnitId ? (
            <div className="flex items-center gap-2 text-indigo-300">
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>{isAr ? "مرتبط بوحدة:" : "Anchored Unit:"}</span>
              <Link
                href={`/roadmap/unit/${activeConversationUnitId}`}
                className="font-semibold underline underline-offset-2 hover:text-white"
              >
                {activeUnitLabel}
              </Link>
            </div>
          ) : (
            <div className="flex items-center gap-2 text-zinc-400">
              <BookOpen className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span className="truncate">
                {isAr ? "ربط جلسة جديدة بوحدة محددة:" : "New Chat Unit Context:"}
              </span>
              {unitOptions.length > 0 && (
                <select
                  value={selectedUnitId}
                  onChange={(e) => setSelectedUnitId(e.target.value)}
                  className="max-w-[230px] rounded-lg border border-white/10 bg-zinc-900 px-2 py-1 text-[11px] text-zinc-200 focus:outline-none focus:border-indigo-500"
                >
                  <option value="">
                    {isAr ? "عام (بحث ذكي بكل المنهج)" : "Auto RAG (All 80 Units)"}
                  </option>
                  {unitOptions.map((u) => (
                    <option key={u.id} value={u.id}>
                      {isAr ? u.titleAr : u.titleEn}
                    </option>
                  ))}
                </select>
              )}
            </div>
          )}

          {visibleMessages.length === 0 && selectedUnitMeta && (
            <button
              type="button"
              onClick={() =>
                submitMessage(
                  isAr
                    ? `لخص لي المفاهيم الأساسية وأشهر الأخطاء في وحدة ${selectedUnitMeta.titleAr}`
                    : `Summarize key concepts and common pitfalls in ${selectedUnitMeta.titleEn}`
                )
              }
              className="text-[11px] text-indigo-300 hover:text-white underline underline-offset-2"
            >
              {isAr ? "اطلب ملخص الوحدة الآن" : "Ask for unit overview"}
            </button>
          )}
        </div>

        {/* Messages Area - Properly bounded flexbox scrolling with data-lenis-prevent */}
        <div
          ref={messagesContainerRef}
          data-lenis-prevent
          className="relative flex-1 min-h-0 overflow-y-auto overscroll-y-contain touch-pan-y p-4 md:p-6 space-y-5 [scrollbar-width:thin] [scrollbar-color:rgba(129,140,248,0.45)_transparent]"
        >
          {visibleMessages.length > 4 && (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => messagesContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-900/90 px-3 py-1 text-[11px] text-zinc-400 hover:text-white transition-colors"
              >
                <ArrowUp className="w-3 h-3" />
                {isAr ? "الرجوع لأول المحادثة" : "Scroll to Top"}
              </button>
            </div>
          )}

          {visibleMessages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-indigo-300" />
              </div>
              <div className="space-y-1 max-w-md">
                <h3 className="text-base font-bold text-white">
                  {isAr ? "ابدأ بسؤال المعلّم الذكي" : "Ask Your AI Study Mentor Anything"}
                </h3>
                <p className="text-xs text-zinc-400">
                  {isAr
                    ? "اختر نمط الإجابة بالأعلى (شرح عميق / تلميح / مراجعة) أو اضغط أحد الأسئلة السريعة بالأسفل."
                    : "Pick a mode above (Study / Explain / Socratic Hint / Revision) or tap a quick starter below."}
                </p>
              </div>
            </div>
          )}

          {visibleMessages.map((msg, idx) => {
            const isUser = msg.role === "User";
            const isLastAssistant = !isUser && idx === lastAssistantIdx && msg.id !== "error-msg";
            const totalTok = (msg.inputTokens || 0) + (msg.outputTokens || 0);
            return (
              <div
                key={msg.id || idx}
                className={cn("flex items-start gap-3 max-w-[90%]", isUser ? "ms-auto flex-row-reverse" : "me-auto")}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                    isUser ? "bg-indigo-600 border-indigo-500" : "bg-zinc-800 border-zinc-700"
                  )}
                >
                  {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
                </div>
                <div
                  className={cn(
                    "p-4 rounded-2xl shadow-sm",
                    isUser
                      ? "bg-indigo-600 text-white rounded-be-sm"
                      : "bg-zinc-900 border border-white/10 text-neutral-200 rounded-bs-sm space-y-2.5"
                  )}
                >
                  {isUser ? (
                    <p className="m-0 text-sm md:text-base whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  ) : (
                    <>
                      <AiMarkdown content={msg.content} />
                      {msg.id !== "error-msg" && (
                        <div className="pt-2.5 border-t border-white/10 space-y-2.5">
                          {isLastAssistant && (latestSources.length > 0 || latestIntent) && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              {latestIntent && (
                                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/15 border border-indigo-400/30 text-indigo-300">
                                  {latestIntent}
                                </span>
                              )}
                              {latestSources.map((src) => (
                                <Link
                                  key={`${src.kind}-${src.id}`}
                                  href={src.url}
                                  className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-white/5 border border-white/10 text-cyan-300 hover:bg-cyan-500/15 hover:border-cyan-400/40 transition-colors"
                                >
                                  <BookOpen className="w-3 h-3 shrink-0" />
                                  <span>{isAr ? src.titleAr : src.titleEn}</span>
                                </Link>
                              ))}
                            </div>
                          )}

                          {isLastAssistant && latestCodeReport?.hasCode && (
                            <div className="rounded-xl border border-cyan-500/25 bg-cyan-950/20 px-3 py-2 text-[11px] flex flex-wrap items-center gap-3 text-cyan-200">
                              <span className="inline-flex items-center gap-1 font-semibold">
                                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                                {latestCodeReport.detectedLanguage.toUpperCase()}
                              </span>
                              <span className="font-mono">Time: {latestCodeReport.estimatedTimeComplexity}</span>
                              <span className="font-mono">Space: {latestCodeReport.estimatedSpaceComplexity}</span>
                              {latestCodeReport.findings.length > 0 && (
                                <span className="text-amber-300 inline-flex items-center gap-1">
                                  <AlertTriangle className="w-3 h-3" />
                                  {latestCodeReport.findings.length} {isAr ? "ملاحظات فحص" : "static flags"}
                                </span>
                              )}
                            </div>
                          )}

                          <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] text-zinc-400">
                            <div className="flex items-center gap-2 font-mono">
                              <span className="text-indigo-300">{formatModelLabel(msg.modelUsed, isAr)}</span>
                              {totalTok > 0 && <span className="text-zinc-500">• {totalTok} tok</span>}
                            </div>
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => handleCopyMessage(msg.id, msg.content)}
                                className="inline-flex items-center gap-1 hover:text-white transition-colors"
                              >
                                {copiedMsgId === msg.id ? (
                                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                                ) : (
                                  <Copy className="w-3.5 h-3.5" />
                                )}
                                <span>
                                  {copiedMsgId === msg.id
                                    ? isAr
                                      ? "تم النسخ"
                                      : "Copied"
                                    : isAr
                                      ? "نسخ الرد"
                                      : "Copy"}
                                </span>
                              </button>
                              {isLastAssistant && (
                                <button
                                  type="button"
                                  disabled={isRegenerating || isLoading}
                                  onClick={handleRegenerate}
                                  className="inline-flex items-center gap-1 hover:text-indigo-300 transition-colors disabled:opacity-40"
                                >
                                  <RotateCw className={cn("w-3.5 h-3.5", isRegenerating && "animate-spin")} />
                                  <span>{isAr ? "إعادة صياغة" : "Regenerate"}</span>
                                </button>
                              )}
                            </div>
                          </div>

                          {isLastAssistant && followUpChips.length > 0 && (
                            <div className="flex flex-wrap items-center gap-1.5 pt-1">
                              {followUpChips.map((chip, cIdx) => (
                                <button
                                  key={cIdx}
                                  type="button"
                                  disabled={isLoading || isRegenerating || quotaLimitReached}
                                  onClick={() => submitMessage(chip)}
                                  className="text-[11px] px-2.5 py-1 rounded-full border border-indigo-400/25 bg-indigo-500/10 text-indigo-200 hover:bg-indigo-500/20 hover:border-indigo-400/50 transition-colors disabled:opacity-40"
                                >
                                  + {chip}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}

          {(isLoading || isRegenerating) && (
            <div className="flex items-start gap-3 max-w-[90%] me-auto">
              <div className="w-8 h-8 rounded-full bg-zinc-800 border border-indigo-500/40 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-indigo-400" />
              </div>
              {streamingContent ? (
                <div className="p-4 rounded-2xl bg-zinc-900 border border-indigo-500/35 text-neutral-200 rounded-bs-sm space-y-2">
                  <AiMarkdown content={streamingContent} />
                  <div className="text-[10px] font-mono text-indigo-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-ping" />
                    {isAr ? "جاري التوليد المباشر..." : "Streaming response..."}
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-zinc-800/60 border border-white/5 rounded-tl-sm flex gap-1 items-center h-12 animate-pulse">
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              )}
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="shrink-0 p-4 bg-zinc-950 border-t border-white/10 space-y-2.5">
          {quotaLimitReached && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-500/35 bg-amber-950/20 px-4 py-2 text-xs text-amber-200">
              <span>
                {isAr
                  ? "استنفدت حد الرسائل اليومي على خطتك الحالية."
                  : `Daily limit reached (${quota?.usedToday}/${quota?.dailyLimit}).`}
              </span>
              <Link href="/plans" className="text-indigo-300 font-semibold hover:underline shrink-0">
                {isAr ? "ترقية الخطة" : "Upgrade Plan"}
              </Link>
            </div>
          )}

          {visibleMessages.length <= 2 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {QUICK_PROMPTS.map((q, idx) => {
                const text = isAr ? q.ar : q.en;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setInput(text)}
                    className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] hover:border-indigo-400/40 px-3 py-1 text-[11px] text-zinc-300 transition-colors"
                  >
                    {text}
                  </button>
                );
              })}
            </div>
          )}

          {showCodeDrawer && (
            <div className="rounded-2xl border border-indigo-500/30 bg-zinc-900/90 p-3 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-indigo-400" />
                  <span className="font-semibold text-white">
                    {isAr ? "محرر وفاحص الكود المرفق" : "Attach Code & Static Complexity Check"}
                  </span>
                  <select
                    value={codeLang}
                    onChange={(e) => setCodeLang(e.target.value)}
                    className="rounded-lg border border-white/10 bg-black/50 px-2 py-0.5 text-[11px] font-mono text-zinc-200"
                  >
                    <option value="cpp">C++</option>
                    <option value="python">Python</option>
                    <option value="typescript">TypeScript / JS</option>
                    <option value="csharp">C#</option>
                    <option value="sql">SQL</option>
                  </select>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={!codeInput.trim() || isAnalyzingCode}
                    onClick={handleAnalyzeCodePreview}
                    className="h-7 px-2.5 text-[11px] border-cyan-500/35 text-cyan-300 hover:bg-cyan-500/15"
                  >
                    {isAnalyzingCode ? <Loader2 className="w-3 h-3 me-1 animate-spin" /> : <Cpu className="w-3 h-3 me-1" />}
                    {isAr ? "فحص التعقيد والأخطاء" : "Analyze Now"}
                  </Button>
                  <button
                    type="button"
                    onClick={() => setShowCodeDrawer(false)}
                    className="p-1 text-zinc-400 hover:text-white"
                    title={isAr ? "إغلاق" : "Close"}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <textarea
                dir="ltr"
                rows={4}
                value={codeInput}
                onChange={(e) => setCodeInput(e.target.value)}
                placeholder="Paste your C++, Python, JS, C#, or SQL code here to attach it and run static Big-O + bug diagnostics..."
                className="w-full rounded-xl border border-white/10 bg-black/60 p-2.5 font-mono text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
              />

              {codePreviewReport?.hasCode && (
                <div className="rounded-xl border border-white/10 bg-black/40 p-2.5 text-[11px] space-y-1.5">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-cyan-300">
                    <span>Lang: {codePreviewReport.detectedLanguage}</span>
                    <span>Time: {codePreviewReport.estimatedTimeComplexity}</span>
                    <span>Space: {codePreviewReport.estimatedSpaceComplexity}</span>
                  </div>
                  {codePreviewReport.findings.map((f, fIdx) => (
                    <div key={fIdx} className="text-amber-200 flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        <strong>{isAr ? f.titleAr : f.titleEn}:</strong> {isAr ? f.detailAr : f.detailEn}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleSend} className="relative flex items-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowCodeDrawer((v) => !v)}
              className={cn(
                "shrink-0 h-11 px-3 rounded-2xl border-white/10 text-xs transition-colors",
                showCodeDrawer
                  ? "bg-indigo-600/20 border-indigo-500/45 text-indigo-300"
                  : "bg-zinc-900 text-zinc-300 hover:text-white"
              )}
              title={isAr ? "إرفاق وتحليل كود" : "Attach & Analyze Code"}
            >
              <Code2 className="w-4 h-4 sm:me-1.5" />
              <span className="hidden sm:inline">{isAr ? "فحص كود" : "Code"}</span>
            </Button>

            <div className="relative flex-1 flex items-end">
              <textarea
                rows={2}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    submitMessage();
                  }
                }}
                placeholder={
                  isAr
                    ? `${t.aiPage.placeholder} (Enter للإرسال، Shift+Enter لسطر جديد)`
                    : `${t.aiPage.placeholder} (Enter to send, Shift+Enter for newline)`
                }
                disabled={isLoading || isRegenerating || quotaLimitReached}
                maxLength={4000}
                className="w-full resize-none bg-zinc-900 border border-white/10 rounded-2xl ps-4 pe-14 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all disabled:opacity-50 max-h-36"
              />
              {isLoading ? (
                <Button
                  type="button"
                  onClick={handleStopStreaming}
                  title={isAr ? "إيقاف التوليد" : "Stop generating"}
                  className="absolute end-2.5 bottom-2.5 w-9 h-9 rounded-full bg-rose-600 hover:bg-rose-500 text-white p-0 flex items-center justify-center transition-colors"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  disabled={(!input.trim() && !(showCodeDrawer && codeInput.trim())) || isRegenerating || quotaLimitReached}
                  className="absolute end-2.5 bottom-2.5 w-9 h-9 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white p-0 flex items-center justify-center disabled:bg-zinc-800 disabled:text-zinc-500 transition-colors"
                >
                  <Send className={cn("w-4 h-4", language === "ar" && "rotate-180")} />
                </Button>
              )}
            </div>
          </form>
        </div>
      </div>

      {/* Physical Right-Side Toggleable Chat History Drawer */}
      {showHistory && renderHistoryDrawer()}
    </div>
  );
}
