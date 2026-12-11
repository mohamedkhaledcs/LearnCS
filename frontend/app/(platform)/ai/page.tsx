"use client";

import React, { useState, useEffect, useRef } from "react";
import { AiService } from "@/lib/api/ai.service";
import { getApiErrorMessage } from "@/lib/api/client";
import type {
  AiConversationDetailsDto,
  AiConversationSummaryDto,
  AiMentorModeName,
  AiMessageDto,
  AiProviderStatusDto
} from "@/types/ai";
import { Bot, Send, User, Loader2, Sparkles, MessageSquarePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
  const [selectedMode, setSelectedMode] = useState<AiMentorModeName>("Study");
  const [historyList, setHistoryList] = useState<AiConversationSummaryDto[]>([]);
  const [conversation, setConversation] = useState<AiConversationDetailsDto | null>(null);
  const [messages, setMessages] = useState<AiMessageDto[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const init = async () => {
      try {
        const [convos, providerStatus] = await Promise.all([
          AiService.getMyConversations(),
          AiService.getStatus().catch(() => ({ provider: "GuidedFallback", isLiveConfigured: false }))
        ]);
        setStatus(providerStatus);
        setHistoryList(convos);

        const active = convos.find((c) => c.isActive) || convos[0];
        if (active) {
          const details = await AiService.getConversationById(active.id);
          setConversation(details);
          setMessages(details.messages);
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
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSelectConversation = async (id: string) => {
    if (isLoading || id === conversation?.id) return;
    setIsInitializing(true);
    try {
      const details = await AiService.getConversationById(id);
      setConversation(details);
      setMessages(details.messages);
    } catch (err) {
      console.error("Failed to switch conversation", err);
    } finally {
      setIsInitializing(false);
    }
  };

  const handleStartNew = async (modeOverride?: AiMentorModeName) => {
    const modeToUse = modeOverride || selectedMode;
    setIsInitializing(true);
    try {
      const modeLabel = MENTOR_MODES.find((m) => m.value === modeToUse);
      const newConvo = await AiService.startConversation({
        mode: modeToUse,
        title: isAr ? `جلسة ${modeLabel?.ar || "تعلم"}` : `${modeLabel?.en || "CS"} Mentor Session`
      });
      setConversation(newConvo);
      setMessages(newConvo.messages);
      const refreshed = await AiService.getMyConversations().catch(() => null);
      if (refreshed) setHistoryList(refreshed);
    } catch (err) {
      console.error("Failed to start conversation", err);
    } finally {
      setIsInitializing(false);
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
    } catch (err) {
      console.error("Failed to send message", err);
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

  if (!conversation) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="relative overflow-hidden rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-slate-900/90 via-slate-950/95 to-indigo-950/25 min-h-[75vh] flex flex-col items-center justify-center max-w-4xl mx-auto text-center px-6 py-12 shadow-2xl"
      >
        <div className="pointer-events-none absolute -top-24 -end-20 h-64 w-64 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -start-20 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />

        <div className="relative z-10 w-20 h-20 bg-indigo-500/15 border border-indigo-500/35 rounded-3xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-500/20">
          <Sparkles className="w-10 h-10 text-indigo-300" />
        </div>
        <h1 className="relative z-10 text-3xl sm:text-4xl font-black text-white mb-3">{t.aiPage.emptyTitle}</h1>
        <p className="relative z-10 text-slate-300/80 mb-7 text-base sm:text-lg max-w-xl">{t.aiPage.emptyDesc}</p>

        <div className="relative z-10 flex flex-wrap justify-center gap-2 mb-7">
          {MENTOR_MODES.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => setSelectedMode(m.value)}
              className={cn(
                "px-4 py-1.5 rounded-full text-xs font-semibold border transition-all",
                selectedMode === m.value
                  ? "bg-indigo-600 border-indigo-400 text-white shadow-md shadow-indigo-600/25"
                  : "border-white/15 bg-white/5 text-neutral-300 hover:bg-white/10"
              )}
            >
              {isAr ? m.ar : m.en}
            </button>
          ))}
        </div>

        <Button
          onClick={() => handleStartNew()}
          className="relative z-10 bg-gradient-to-r from-indigo-600 to-indigo-500 hover:from-indigo-500 hover:to-cyan-600 text-white h-12 px-8 rounded-2xl text-base font-semibold shadow-lg shadow-indigo-600/25"
        >
          {t.aiPage.startBtn}
        </Button>

        <div className="relative z-10 mt-8 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-2xl text-start">
          {QUICK_PROMPTS.map((q, idx) => {
            const text = isAr ? q.ar : q.en;
            return (
              <button
                key={idx}
                type="button"
                onClick={async () => {
                  setInput(text);
                  await handleStartNew();
                }}
                className="rounded-2xl border border-white/10 bg-black/30 hover:border-indigo-400/40 hover:bg-indigo-950/20 px-4 py-3 text-xs text-slate-300 transition-all leading-relaxed"
              >
                {text}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="h-[calc(100vh-8rem)] max-w-5xl mx-auto flex flex-col bg-slate-950/80 backdrop-blur-md border border-indigo-500/20 rounded-3xl overflow-hidden shadow-2xl relative"
    >
      <div className="pointer-events-none absolute -top-24 -end-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 md:p-6 border-b border-white/10 bg-neutral-950/50 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-500/20 rounded-xl flex items-center justify-center border border-indigo-500/30">
            <Bot className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-white">{t.aiPage.headerTitle}</h2>
              {status && (
                <Badge variant="outline" className="text-[11px] border-indigo-500/30 text-indigo-300">
                  {status.isLiveConfigured
                    ? `Live: ${status.provider}`
                    : isAr
                      ? "وضع الدراسة الموجه"
                      : "Guided Study Mode"}
                </Badge>
              )}
            </div>
            <p className="text-xs text-neutral-400 flex items-center gap-2">
              <span
                className={cn(
                  "w-2 h-2 rounded-full inline-block",
                  status?.isLiveConfigured
                    ? "bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                    : "bg-amber-400"
                )}
              />
              {status?.isLiveConfigured ? t.aiPage.onlineStatus : isAr ? "إرشاد منهجي بدون مفتاح حي" : "Curriculum-grounded fallback active"}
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
                  : "border-white/10 text-neutral-400 hover:text-white"
              )}
            >
              {isAr ? m.ar : m.en}
            </button>
          ))}
          <Button
            variant="outline"
            onClick={() => handleStartNew()}
            className="border-white/10 text-neutral-300 hover:text-white hover:bg-white/5"
            size="sm"
          >
            <MessageSquarePlus className="w-4 h-4 me-2" />
            {t.aiPage.newChat}
          </Button>
        </div>
      </div>

      {/* Recent Conversations Strip */}
      {historyList.length > 1 && (
        <div className="flex items-center gap-2 px-4 py-2 border-b border-white/10 bg-neutral-950/40 overflow-x-auto">
          {historyList.slice(0, 6).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => handleSelectConversation(c.id)}
              className={cn(
                "px-3 py-1 rounded-full text-xs whitespace-nowrap border transition-colors",
                c.id === conversation.id
                  ? "border-indigo-500/50 bg-indigo-500/15 text-indigo-200"
                  : "border-white/10 text-neutral-400 hover:text-white"
              )}
            >
              {c.title || c.mode}
            </button>
          ))}
        </div>
      )}

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6">
        {messages
          .filter((m) => m.role !== "System")
          .map((msg, idx) => {
            const isUser = msg.role === "User";
            return (
              <div
                key={msg.id || idx}
                className={cn("flex items-start gap-4 max-w-[85%]", isUser ? "ms-auto flex-row-reverse" : "me-auto")}
              >
                <div
                  className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center shrink-0 border",
                    isUser ? "bg-indigo-600 border-indigo-500" : "bg-neutral-800 border-neutral-700"
                  )}
                >
                  {isUser ? <User className="w-4 h-4 text-white" /> : <Bot className="w-4 h-4 text-white" />}
                </div>
                <div
                  className={cn(
                    "p-4 rounded-2xl shadow-md",
                    isUser
                      ? "bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-be-sm"
                      : "bg-slate-900/90 border border-white/10 text-neutral-200 rounded-bs-sm"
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
          <div className="flex items-start gap-4 max-w-[85%] me-auto animate-pulse">
            <div className="w-8 h-8 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4 text-neutral-500" />
            </div>
            <div className="p-4 rounded-2xl bg-neutral-800/50 border border-white/5 rounded-tl-sm flex gap-1 items-center h-12">
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
              <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-neutral-950/85 backdrop-blur-md border-t border-white/10 space-y-2.5">
        {messages.filter((m) => m.role !== "System").length <= 2 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {QUICK_PROMPTS.map((q, idx) => {
              const text = isAr ? q.ar : q.en;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setInput(text)}
                  className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] hover:border-indigo-400/40 hover:bg-indigo-500/10 px-3 py-1 text-[11px] text-slate-300 transition-colors"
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
            disabled={isLoading}
            className="w-full bg-neutral-900 border border-white/10 rounded-full ps-6 pe-14 py-4 text-white placeholder-neutral-500 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all disabled:opacity-50"
          />
          <Button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="absolute end-2 w-10 h-10 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white p-0 flex items-center justify-center disabled:bg-neutral-800 disabled:text-neutral-500 transition-colors"
          >
            <Send className={cn("w-4 h-4", language === "ar" && "rotate-180")} />
          </Button>
        </form>
      </div>
    </div>
  );
}
