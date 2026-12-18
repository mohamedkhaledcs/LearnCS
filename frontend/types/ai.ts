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

export interface AiPublicLayerStatusDto {
  layerNumber: number;
  layerName: string;
  provider: string;
  modelName: string;
  enabled: boolean;
  isConfigured: boolean;
  status: string;
  cooldownRemainingSeconds: number;
  lastLatencyMs?: number | null;
}

export interface AiProviderStatusDto {
  provider: string;
  isLiveConfigured: boolean;
  activePipelineSummary?: string;
  enableGuidedFallback?: boolean;
  layers?: AiPublicLayerStatusDto[];
}

export interface AiLayerSnapshotDto {
  layerNumber: number;
  layerName: string;
  provider: string;
  modelName: string;
  endpoint?: string | null;
  enabled: boolean;
  isConfigured: boolean;
  hasApiKey: boolean;
  apiKeyPreview?: string | null;
  status: "ready" | "cooldown" | "unconfigured" | "disabled" | "local" | "always_on" | string;
  cooldownRemainingSeconds: number;
  totalRequests: number;
  successCount: number;
  failureCount: number;
  lastLatencyMs?: number | null;
  lastError?: string | null;
  lastSuccessAtUtc?: string | null;
}

export interface AiRuntimeConfigSnapshotDto {
  activePipelineSummary: string;
  isAnyExternalLayerConfigured: boolean;
  enableGuidedFallback: boolean;
  temperature: number;
  maxTokens: number;
  layers: AiLayerSnapshotDto[];
}

export interface UpdateAiLayerConfigDto {
  provider?: string;
  modelName?: string;
  apiKey?: string;
  endpoint?: string;
  enabled: boolean;
  clearApiKey?: boolean;
}

export interface UpdateAiRuntimeConfigRequest {
  primary?: UpdateAiLayerConfigDto;
  secondary?: UpdateAiLayerConfigDto;
  tertiary?: UpdateAiLayerConfigDto;
  enableGuidedFallback: boolean;
  temperature: number;
  maxTokens: number;
}

export interface AiLayerTestResultDto {
  layerNumber: number;
  layerName: string;
  provider: string;
  modelName: string;
  isConfigured: boolean;
  succeeded: boolean;
  latencyMs: number;
  sampleOutput?: string | null;
  errorMessage?: string | null;
}

export interface AdminAiTelemetryResponseDto {
  snapshot: AiRuntimeConfigSnapshotDto;
  usage: {
    totalConversations: number;
    totalAssistantReplies: number;
    repliesLast24Hours: number;
    totalTokensUsed: number;
    modelBreakdown: Array<{ model: string; count: number; tokens: number }>;
  };
}

export interface AiQuotaDto {
  planId: string;
  planName?: string;
  dailyLimit: number;
  usedToday: number;
  remainingToday: number;
  nextResetUtc: string;
}

export interface CodeFindingDto {
  severity: "critical" | "warning" | "info" | string;
  titleEn: string;
  titleAr: string;
  detailEn: string;
  detailAr: string;
}

export interface CodeAnalysisReportDto {
  hasCode: boolean;
  detectedLanguage: string;
  estimatedTimeComplexity: string;
  estimatedSpaceComplexity: string;
  loopDepth: number;
  hasRecursion: boolean;
  findings: CodeFindingDto[];
  suggestedUnitId?: string | null;
}

export interface AiGroundedSourceDto {
  kind: string;
  id: string;
  titleEn: string;
  titleAr: string;
  url: string;
}

export type AiStreamEvent =
  | {
      type: "meta";
      intent: string;
      sources?: AiGroundedSourceDto[];
      followUpSuggestions?: string[];
      codeAnalysis?: CodeAnalysisReportDto | null;
    }
  | {
      type: "token";
      delta: string;
    }
  | {
      type: "done";
      message: AiMessageDto;
      intent: string;
      sources?: AiGroundedSourceDto[];
      followUpSuggestions?: string[];
      codeAnalysis?: CodeAnalysisReportDto | null;
    }
  | {
      type: "error";
      message: string;
    };

export interface OllamaModelInfoDto {
  name: string;
  sizeBytes: number;
  family?: string | null;
  parameterSize?: string | null;
  quantizationLevel?: string | null;
  modifiedAt?: string | null;
}

export interface OllamaInspectionDto {
  isReachable: boolean;
  endpoint: string;
  hasCustomLearnCsModel: boolean;
  customModelName: string;
  errorMessage?: string | null;
  models: OllamaModelInfoDto[];
}

export interface BuildCustomModelResultDto {
  succeeded: boolean;
  customModelName: string;
  baseModelUsed: string;
  endpointUsed: string;
  modelfilePreview: string;
  statusMessage: string;
}

export interface SftDatasetStatsDto {
  unitSessionPairs: number;
  quizSocraticPairs: number;
  codeReviewPairs: number;
  totalTrainingExamples: number;
}
