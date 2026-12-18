"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AiService } from "@/lib/api/ai.service";
import { getApiErrorMessage } from "@/lib/api/client";
import type { AiConversationDetailsDto, AiMentorModeName, AiMessageDto, AiProviderStatusDto } from "@/types/ai";
import { AiMarkdown } from "@/components/ai/ai-markdown";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bot,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Loader2,
  RotateCw,
  Send,
  Sparkles,
  User
} from "lucide-react";
import { cn } from "@/lib/utils/utils";

interface UnitAiTutorProps {
  unitId: string;
  unitTitle: string;
  sessionId?: string;
  sessionTitle?: string;
  sessionObjectives?: string[];
  isAr?: boolean;
}

function formatModelPill(modelUsed?: string | null, isAr = false): string {
  if (!modelUsed) return isAr ? "محرك المنهج L4" : "RAG L4";
  if (modelUsed.startsWith("L4:") || modelUsed === "guided-fallback-l3") {
    return modelUsed.includes("failover")
      ? isAr
        ? "تبديل تلقائي -> L4"
        : "Failover -> L4 RAG"
      : isAr
        ? "محرك المنهج L4"
        : "L4 Knowledge RAG";
  }
  return modelUsed;
}

export function UnitAiTutor({
  unitId,
  unitTitle,
  sessionId,
  sessionTitle,
  sessionObjectives = [],
  isAr = false
}: UnitAiTutorProps) {
  const [expanded, setExpanded] = useState(false);
  const [status, setStatus] = useState<AiProviderStatusDto | null>(null);
  const [mode, setMode] = useState<AiMentorModeName>("Hint");
  const [conversation, setConversation] = useState<AiConversationDetailsDto | null>(null);
  const [messages, setMessages] = useState<AiMessageDto[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setConversation(null);
    setMessages([]);
    setError(null);
  }, [unitId, sessionId]);

  useEffect(() => {
    if (!expanded || status) return;
    AiService.getStatus()
      .then(setStatus)
      .catch(() => setStatus({ provider: "LearnCS-Knowledge-RAG", isLiveConfigured: false }));
  }, [expanded, status]);

  const unitContextSummary = [
    `Unit Title: ${unitTitle}`,
    sessionTitle ? `Current Session: ${sessionTitle}` : "",
    sessionObjectives.length > 0 ? `Objectives: ${sessionObjectives.slice(0, 3).join("; ")}` : ""
  ]
    .filter(Boolean)
    .join(" | ");

  const sendPrompt = async (promptText: string, overrideMode?: AiMentorModeName) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setError(null);
    setStreamingText("");
    const chosenMode = overrideMode || mode;
    if (overrideMode) setMode(overrideMode);

    try {
      let targetConvo = conversation;
      if (!targetConvo) {
        targetConvo = await AiService.startConversation({
          mode: chosenMode,
          title: sessionTitle ? `${unitTitle} - ${sessionTitle}` : unitTitle,
          unitId,
          sessionId,
          unitContext: unitContextSummary
        });
        setConversation(targetConvo);
      }

      const optimisticUser: AiMessageDto = {
        id: `temp-${Date.now()}`,
        conversationId: targetConvo.id,
        role: "User",
        content: trimmed,
        createdAt: new Date().toISOString()
      };
      setMessages((prev) => [...prev, optimisticUser]);
      setInput("");

      let accum = "";
      let finalMsg: AiMessageDto | null = null;
      await AiService.streamMessage(targetConvo.id, { content: trimmed }, (ev) => {
        if (ev.type === "token") {
          accum += ev.delta;
          setStreamingText(accum);
        } else if (ev.type === "done") {
          finalMsg = ev.message;
        } else if (ev.type === "error") {
          throw new Error(ev.message);
        }
      });

      if (finalMsg) {
        setMessages((prev) => [...prev, finalMsg!]);
      } else if (accum.trim()) {
        setMessages((prev) => [
          ...prev,
          {
            id: `stream-${Date.now()}`,
            conversationId: targetConvo.id,
            role: "Assistant",
            content: accum.trim(),
            createdAt: new Date().toISOString()
          }
        ]);
      }
    } catch (err: any) {
      setError(
        getApiErrorMessage(
          err,
          isAr ? "تعذر الاتصال بالمساعد الذكي حالياً." : "Could not reach the AI Tutor right now."
        )
      );
    } finally {
      setStreamingText("");
      setLoading(false);
    }
  };

  const handleModeSwitch = async (nextMode: AiMentorModeName) => {
    setMode(nextMode);
    if (conversation && !loading) {
      try {
        await AiService.renameConversation(conversation.id, conversation.title || unitTitle, nextMode);
      } catch {
        // Non-blocking sync
      }
    }
  };

  const handleRegenerate = async () => {
    if (!conversation || loading) return;
    setLoading(true);
    setError(null);
    try {
      const fresh = await AiService.regenerateLastResponse(conversation.id, mode);
      setMessages((prev) => {
        const withoutLastAssistant = [...prev];
        while (
          withoutLastAssistant.length > 0 &&
          withoutLastAssistant[withoutLastAssistant.length - 1].role === "Assistant"
        ) {
          withoutLastAssistant.pop();
        }
        return [...withoutLastAssistant, fresh];
      });
    } catch (err: any) {
      setError(
        getApiErrorMessage(
          err,
          isAr ? "تعذر إعادة توليد الإجابة حالياً." : "Could not regenerate reply right now."
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  const quickChips = isAr
    ? [
        { label: "أعطني تلميحاً دون حرق الحل", prompt: `أعطني تلميحاً تدريجياً لفهم الفكرة الأساسية في: ${sessionTitle || unitTitle}`, mode: "Hint" as AiMentorModeName },
        { label: "مثال عملي مبسط", prompt: `اشرح لي ${sessionTitle || unitTitle} بمثال برمجي أو واقعي مبسط خطوة بخطوة`, mode: "Explain" as AiMentorModeName },
        { label: "ما أشهر الأخطاء هنا؟", prompt: `ما هي أكثر الأخطاء الشائعة والحالات الحدية في ${sessionTitle || unitTitle}؟`, mode: "Revision" as AiMentorModeName }
      ]
    : [
        { label: "Progressive Hint", prompt: `Give me a Socratic hint to understand ${sessionTitle || unitTitle} without spoiling answers`, mode: "Hint" as AiMentorModeName },
        { label: "Real-World Analogy", prompt: `Explain ${sessionTitle || unitTitle} step by step with a simple concrete analogy`, mode: "Explain" as AiMentorModeName },
        { label: "Edge Cases & Traps", prompt: `What edge cases or common misconceptions should I watch for in ${sessionTitle || unitTitle}?`, mode: "Revision" as AiMentorModeName }
      ];

  const lastAssistantIdx = messages.reduce((acc, m, i) => (m.role === "Assistant" ? i : acc), -1);

  return (
    <Card className="border-indigo-500/30 bg-zinc-950/90 shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center shrink-0">
              <Bot className="h-5 w-5 text-indigo-400" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <CardTitle className="text-base">
                  {isAr ? "المساعد الذكي المرتبط بهذه الجلسة" : "Context-Aware Session AI Tutor"}
                </CardTitle>
                {status && (
                  <Badge variant="outline" className="text-[11px] border-indigo-500/30 text-indigo-300">
                    {status.isLiveConfigured
                      ? `Live: ${status.provider}`
                      : isAr
                        ? "محرك المنهج L4 (نشط دائماً)"
                        : "L4 Knowledge RAG Active"}
                  </Badge>
                )}
              </div>
              <CardDescription className="text-xs mt-0.5">
                {isAr
                  ? `يعرف سياق جلستك الحالية: ${sessionTitle || unitTitle}`
                  : `Grounded in active lesson context: ${sessionTitle || unitTitle}`}
              </CardDescription>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              asChild
              type="button"
              variant="ghost"
              size="sm"
              className="text-xs text-zinc-400 hover:text-white hidden sm:inline-flex"
            >
              <Link href={conversation ? `/ai?chat=${conversation.id}` : "/ai"}>
                {isAr ? "فتح الاستوديو الكامل" : "Full AI Studio"}
                <ExternalLink className="h-3.5 w-3.5 ms-1" />
              </Link>
            </Button>

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setExpanded((prev) => !prev)}
              className="border-indigo-500/30 text-indigo-300 hover:bg-indigo-500/10"
            >
              <Sparkles className="h-3.5 w-3.5 me-1.5" />
              {expanded
                ? isAr
                  ? "إخفاء المساعد"
                  : "Hide Tutor"
                : isAr
                  ? "اسأل عن هذا الدرس"
                  : "Ask AI About Lesson"}
              {expanded ? <ChevronUp className="h-4 w-4 ms-1" /> : <ChevronDown className="h-4 w-4 ms-1" />}
            </Button>
          </div>
        </div>
      </CardHeader>

      {expanded && (
        <CardContent className="space-y-4 pt-3 border-t border-white/10">
          {/* Quick Context Prompts & Mode Selector */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap gap-2">
              {quickChips.map((chip) => (
                <button
                  key={chip.label}
                  type="button"
                  disabled={loading}
                  onClick={() => sendPrompt(chip.prompt, chip.mode)}
                  className="text-xs px-3 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-200 hover:bg-indigo-500/20 transition-colors disabled:opacity-50"
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              {(["Hint", "Explain", "Study", "Revision"] as AiMentorModeName[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => handleModeSwitch(m)}
                  className={cn(
                    "px-2.5 py-1 rounded-md border text-xs transition-colors",
                    mode === m
                      ? "bg-indigo-600 border-indigo-500 text-white"
                      : "border-white/10 text-neutral-400 hover:text-white"
                  )}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Thread */}
          {(messages.length > 0 || loading) && (
            <div
              data-lenis-prevent
              className="max-h-96 overflow-y-auto overscroll-y-contain space-y-3.5 rounded-xl border border-white/10 bg-black/40 p-4 [scrollbar-width:thin] [scrollbar-color:rgba(129,140,248,0.45)_transparent]"
            >
              {messages.map((msg, idx) => {
                const isUser = msg.role === "User";
                const isLastAssistant = !isUser && idx === lastAssistantIdx;
                return (
                  <div
                    key={msg.id}
                    className={cn("flex items-start gap-2.5", isUser ? "justify-end" : "justify-start")}
                  >
                    {!isUser && (
                      <div className="h-7 w-7 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-1">
                        <Bot className="h-3.5 w-3.5 text-indigo-300" />
                      </div>
                    )}
                    <div
                      className={cn(
                        "max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                        isUser
                          ? "bg-indigo-600 text-white rounded-be-sm"
                          : "bg-zinc-900 border border-white/10 text-neutral-200 rounded-bs-sm space-y-2"
                      )}
                    >
                      {isUser ? (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      ) : (
                        <>
                          <AiMarkdown content={msg.content} className="prose-sm" />
                          <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-zinc-400">
                            <span className="font-mono text-indigo-300/90">
                              {formatModelPill(msg.modelUsed, isAr)}
                            </span>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleCopy(msg.id, msg.content)}
                                className="inline-flex items-center gap-1 hover:text-white transition-colors"
                              >
                                {copiedId === msg.id ? (
                                  <Check className="h-3 w-3 text-emerald-400" />
                                ) : (
                                  <Copy className="h-3 w-3" />
                                )}
                                {copiedId === msg.id
                                  ? isAr
                                    ? "تم النسخ"
                                    : "Copied"
                                  : isAr
                                    ? "نسخ"
                                    : "Copy"}
                              </button>
                              {isLastAssistant && (
                                <button
                                  type="button"
                                  disabled={loading}
                                  onClick={handleRegenerate}
                                  className="inline-flex items-center gap-1 hover:text-indigo-300 transition-colors disabled:opacity-40"
                                >
                                  <RotateCw className={cn("h-3 w-3", loading && "animate-spin")} />
                                  {isAr ? "إعادة صياغة" : "Regenerate"}
                                </button>
                              )}
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                    {isUser && (
                      <div className="h-7 w-7 rounded-full bg-indigo-600 flex items-center justify-center shrink-0 mt-1">
                        <User className="h-3.5 w-3.5 text-white" />
                      </div>
                    )}
                  </div>
                );
              })}

              {loading && (
                <div className="flex items-start gap-2.5 justify-start">
                  <div className="h-7 w-7 rounded-full bg-indigo-500/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-1">
                    <Bot className="h-3.5 w-3.5 text-indigo-300" />
                  </div>
                  <div className="max-w-[88%] rounded-2xl px-4 py-3 text-sm bg-zinc-900 border border-indigo-500/35 text-neutral-200">
                    {streamingText ? (
                      <AiMarkdown content={streamingText} className="prose-sm" />
                    ) : (
                      <span className="text-xs text-zinc-400">
                        {isAr ? "جاري التفكير والتوليد..." : "Analyzing & streaming..."}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-950/20 px-3 py-2 text-xs text-rose-300">
              {error}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendPrompt(input);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={loading}
              placeholder={
                isAr
                  ? "اكتب سؤالك عن هذه الجلسة أو الكود..."
                  : "Ask a question about this unit, session, or code trace..."
              }
              className="flex-1 rounded-xl bg-zinc-900 border border-white/10 px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-indigo-500"
            />
            <Button
              type="submit"
              disabled={!input.trim() || loading}
              className="bg-indigo-600 hover:bg-indigo-500 text-white shrink-0"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </form>
        </CardContent>
      )}
    </Card>
  );
}
