export type AiMentorModeName =
  | "Study"
  | "Explain"
  | "Hint"
  | "Revision"
  | "Quiz"
  | "Mentor"
  | "CareerMentor";

export interface AiMessageDto {
  id: string;
  conversationId: string;
  role: "User" | "Assistant" | "System";
  content: string;
  createdAt: string;
  inputTokens?: number | null;
  outputTokens?: number | null;
  modelUsed?: string | null;
}

export interface AiConversationSummaryDto {
  id: string;
  userId: string;
  mode: string;
  title?: string | null;
  conceptId?: string | null;
  lessonId?: string | null;
  learningPathId?: string | null;
  isActive: boolean;
  createdAt: string;
  messagesCount: number;
  lastMessageAt?: string | null;
}

export interface AiConversationDetailsDto {
  id: string;
  userId: string;
  mode: string;
  title?: string | null;
  conceptId?: string | null;
  lessonId?: string | null;
  learningPathId?: string | null;
  isActive: boolean;
  createdAt: string;
  messages: AiMessageDto[];
}

export interface StartAiConversationRequest {
  mode?: AiMentorModeName;
  title?: string;
  conceptId?: string | null;
  lessonId?: string | null;
  learningPathId?: string | null;
  initialMessage?: string;
  unitId?: string;
  sessionId?: string;
  unitContext?: string;
}

export interface SendAiMessageRequest {
  content: string;
}

export interface AiProviderStatusDto {
  provider: string;
  isLiveConfigured: boolean;
}

export interface AiQuotaDto {
  planId: string;
  planName?: string;
  dailyLimit: number;
  usedToday: number;
  remainingToday: number;
  nextResetUtc: string;
}
