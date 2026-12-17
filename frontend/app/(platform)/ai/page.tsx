"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { AiService } from "@/lib/api/ai.service";
import { getApiErrorMessage } from "@/lib/api/client";
import type {
  AiConversationDetailsDto,
  AiConversationSummaryDto,
  AiMentorModeName,
  AiMessageDto,
  AiProviderStatusDto,
  AiQuotaDto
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
  History
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils/utils";
import ReactMarkdown from "react-markdown";
import { useI18n } from "@/lib/i18n/i18n-context";

const MENTOR_MODES: Array<{ value: AiMentorModeName; en: string; ar: string }> = [
  { value: "Study", en: "Study", ar: "مذاكرة" },
  { value: "Explain", en: "Explain", ar: "شرح عميق" },
  { value: "Hint", en: "Socratic Hint", ar: "تلميح تدريجي" },
  { value: "Revision", en: "Revision", ar: "مراجعة" },
  { value: "CareerMentor", en: "Career", ar: "توجيه مهني" }
];

const QUICK_PROMPTS: Array<{ en: string; ar: string }> = [
  {
    en: "Explain Big-O notation with practical O(log n) and O(n log n) examples.",
    ar: "اشرح مفهوم Big-O مع أمثلة عملية على O(log n) و O(n log n)."
  },
  {
    en: "Compare Stack vs Queue and when to use BFS instead of DFS.",
    ar: "قارن بين Stack و Queue ومتى أستخدم BFS بدلاً من DFS."
  },
  {
    en: "How do PostgreSQL B-Tree indexes speed up WHERE and JOIN queries?",
    ar: "كيف تسرّع فهارس B-Tree في قواعد البيانات استعلامات البحث والربط؟"
  },
  {
    en: "Give me a Socratic hint on designing a clean Thread-Safe LRU Cache.",
    ar: "أعطني تلميحاً تدريجياً لتصميم Thread-Safe LRU Cache بكفاءة O(1)."
  }
];

export default function AiMentorPage() {
  const { t, language, isRtl } = useI18n();
  const isAr = language === "ar";
  const [status, setStatus] = useState<AiProviderStatusDto | null>(null);
  const [quota, setQuota] = useState<AiQuotaDto | null>(null);
  const [selectedMode, setSelectedMode] = useState<AiMentorModeName>("Study");
  const [historyList, setHistoryList] = useState<AiConversationSummaryDto[]>([]);
  const [conversation, setConversation] = useState<AiConversationDetailsDto | null>(null);
  const [messages, setMessages] = useState<AiMessageDto[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  // Toggleable Right-Side Chat History Drawer + Rename/Delete state
  const [showHistory, setShowHistory] = useState(true);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameText, setRenameText] = useState("");
  const [actingChatId, setActingChatId] = useState<string | null>(null);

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
        const [convos, providerStatus, quotaRes] = await Promise.all([
          AiService.getMyConversations(),
          AiService.getStatus().catch(() => ({ provider: "GuidedFallback", isLiveConfigured: false })),
          AiService.getQuota().catch(() => null)
        ]);
        setStatus(providerStatus);
        if (quotaRes) setQuota(quotaRes);
        setHistoryList(convos);

        const active = convos.find((c) => c.isActive) || convos[0];
        if (active) {
          const details = await AiService.getConversationById(active.id);
          setConversation(details);
          setMessages(details.messages);
          prevMsgCountRef.current = details.messages.length;
        }
      } catch (err) {
        console.error("Failed to load conversations", err);
      } finally {
        setIsInitializing(false);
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

  const handleSelectConversation = async (id: string) => {
    if (isLoading || id === conversation?.id) return;
    setIsInitializing(true);
    try {
      const details = await AiService.getConversationById(id);
      setConversation(details);
      setMessages(details.messages);
      prevMsgCountRef.current = details.messages.length;
    } catch (err) {
      console.error("Failed to switch conversation", err);
    } finally {
      setIsInitializing(false);
    }
  };

  const handleStartNew = async (modeOverride?: AiMentorModeName, initialPrompt?: string) => {
    const modeToUse = modeOverride || selectedMode;
    setIsInitializing(true);
    try {
      const modeLabel = MENTOR_MODES.find((m) => m.value === modeToUse);
      const newConvo = await AiService.startConversation({
        mode: modeToUse,
        title: isAr ? `جلسة ${modeLabel?.ar || "تعلم"}` : `${modeLabel?.en || "CS"} Mentor Session`,
        initialMessage: initialPrompt
      });
      setConversation(newConvo);
      setMessages(newConvo.messages);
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

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !conversation || isLoading) return;

    const userText = input.trim();
    setInput("");
    setMessages((prev) => prev.filter((m) => m.id !== "error-msg"));

    const tempUserMsg: AiMessageDto = {
      id: Date.now().toString(),
      conversationId: conversation.id,
      role: "User",
      content: userText,
      createdAt: new Date().toISOString()
    };

    setMessages((prev) => [...prev, tempUserMsg]);
    setIsLoading(true);

    try {
      const responseMsg = await AiService.sendMessage(conversation.id, { content: userText });
      setMessages((prev) => [...prev, responseMsg]);
      setHistoryList((prev) =>
        prev.map((c) =>
          c.id === conversation.id
            ? { ...c, messagesCount: (c.messagesCount || 0) + 2, lastMessageAt: new Date().toISOString() }
            : c
        )
      );
      await refreshQuota();
    } catch (err: any) {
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
    } finally {
      setIsLoading(false);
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
        <p className="text-zinc-400 mb-7 text-sm sm:text-base max-w-xl">{t.aiPage.emptyDesc}</p>

        <div className="flex flex-wrap justify-center gap-2 mb-7">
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

  const renderHistoryDrawer = () => (
    <aside
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full md:w-72 lg:w-80 shrink-0 border-t md:border-t-0 md:border-l border-white/10 bg-zinc-950/95 flex flex-col min-h-0 max-h-72 md:max-h-full overflow-hidden"
    >
      <div className="shrink-0 flex items-center justify-between gap-2 px-4 py-3.5 border-b border-white/10">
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

      <div
        data-lenis-prevent
        className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain touch-pan-y p-2.5 space-y-1.5 [scrollbar-width:thin] [scrollbar-color:rgba(129,140,248,0.4)_transparent]"
      >
        {historyList.length === 0 ? (
          <p className="text-xs text-zinc-500 text-center py-6">
            {isAr ? "لا توجد محادثات محفوظة بعد." : "No saved chats yet."}
          </p>
        ) : (
          historyList.map((c) => {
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
        <div className="shrink-0 flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 md:px-6 border-b border-white/10 bg-zinc-950">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 bg-indigo-500/15 rounded-xl flex items-center justify-center border border-indigo-500/30 shrink-0">
              <Bot className="w-5 h-5 text-indigo-400" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base sm:text-lg font-bold text-white truncate">
                  {conversation.title || t.aiPage.headerTitle}
                </h2>
                {status && (
                  <Badge variant="outline" className="text-[10px] border-indigo-500/30 text-indigo-300">
                    {status.isLiveConfigured
                      ? `Live: ${status.provider}`
                      : isAr
                        ? "وضع الدراسة الموجه"
                        : "Guided Fallback L3"}
                  </Badge>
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
                    status?.isLiveConfigured ? "bg-emerald-500" : "bg-amber-400"
                  )}
                />
                {status?.isLiveConfigured
                  ? t.aiPage.onlineStatus
                  : isAr
                    ? "إرشاد منهجي احتياطي جاهز دائماً (متعدد الطبقات)"
                    : "Multi-layer resilient guidance active"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {MENTOR_MODES.slice(0, 4).map((m) => (
              <button
                key={m.value}
                type="button"
                onClick={() => setSelectedMode(m.value)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-xs border transition-colors",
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
              className="border-white/10 text-zinc-300 hover:text-white hover:bg-white/5"
              size="sm"
            >
              <MessageSquarePlus className="w-4 h-4 me-1.5" />
              {t.aiPage.newChat}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowHistory((v) => !v)}
              className="border-white/10 text-zinc-300 hover:text-white hover:bg-white/5"
              title={showHistory ? (isAr ? "إخفاء سجل الشات" : "Hide History") : (isAr ? "إظهار سجل الشات" : "Show History")}
            >
              {showHistory ? <PanelRightClose className="w-4 h-4 me-1.5" /> : <PanelRightOpen className="w-4 h-4 me-1.5" />}
              {showHistory ? (isAr ? "إخفاء السجل" : "Hide History") : (isAr ? "السجل" : "History")}
            </Button>
          </div>
        </div>

        {/* Messages Area - Properly bounded flexbox scrolling with data-lenis-prevent */}
        <div
          ref={messagesContainerRef}
          data-lenis-prevent
          className="relative flex-1 min-h-0 overflow-y-auto overscroll-y-contain touch-pan-y p-4 md:p-6 space-y-5 [scrollbar-width:thin] [scrollbar-color:rgba(129,140,248,0.45)_transparent]"
        >
          {messages.filter((m) => m.role !== "System").length > 4 && (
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

          {messages
            .filter((m) => m.role !== "System")
            .map((msg, idx) => {
              const isUser = msg.role === "User";
              return (
                <div
                  key={msg.id || idx}
                  className={cn("flex items-start gap-3 max-w-[88%]", isUser ? "ms-auto flex-row-reverse" : "me-auto")}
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
                        : "bg-zinc-900 border border-white/10 text-neutral-200 rounded-bs-sm"
                    )}
                  >
                    <div className={cn("prose prose-invert max-w-none text-sm md:text-base leading-relaxed", isUser ? "prose-p:text-white" : "")}>
                      {msg.role === "Assistant" ? (
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      ) : (
                        <p className="m-0 whitespace-pre-wrap">{msg.content}</p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          {isLoading && (
            <div className="flex items-start gap-3 max-w-[85%] me-auto animate-pulse">
              <div className="w-8 h-8 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 text-neutral-500" />
              </div>
              <div className="p-4 rounded-2xl bg-zinc-800/60 border border-white/5 rounded-tl-sm flex gap-1 items-center h-12">
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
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

          {messages.filter((m) => m.role !== "System").length <= 2 && (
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

          <form onSubmit={handleSend} className="relative flex items-center">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.aiPage.placeholder}
              disabled={isLoading || quotaLimitReached}
              className="w-full bg-zinc-900 border border-white/10 rounded-full ps-5 pe-14 py-3.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all disabled:opacity-50"
            />
            <Button
              type="submit"
              disabled={!input.trim() || isLoading || quotaLimitReached}
              className="absolute end-1.5 w-9 h-9 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white p-0 flex items-center justify-center disabled:bg-zinc-800 disabled:text-zinc-500 transition-colors"
            >
              <Send className={cn("w-4 h-4", language === "ar" && "rotate-180")} />
            </Button>
          </form>
        </div>
      </div>

      {/* Physical Right-Side Toggleable Chat History Drawer */}
      {showHistory && renderHistoryDrawer()}
    </div>
  );
}
