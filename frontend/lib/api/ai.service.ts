import { apiClient } from "./client";
import type {
  AdminAiTelemetryResponseDto,
  AiConversationDetailsDto,
  AiConversationSummaryDto,
  AiLayerTestResultDto,
  AiMentorModeName,
  AiMessageDto,
  AiProviderStatusDto,
  AiQuotaDto,
  AiRuntimeConfigSnapshotDto,
  StartAiConversationRequest,
  SendAiMessageRequest,
  UpdateAiRuntimeConfigRequest
} from "@/types/ai";

export const AiService = {
  getStatus: async (): Promise<AiProviderStatusDto> => {
    const response = await apiClient.get<AiProviderStatusDto>("/api/ai/status");
    return response.data;
  },

  getQuota: async (): Promise<AiQuotaDto> => {
    const response = await apiClient.get<AiQuotaDto>("/api/ai/quota");
    return response.data;
  },

  startConversation: async (data: StartAiConversationRequest = {}): Promise<AiConversationDetailsDto> => {
    const payload: StartAiConversationRequest = {
      mode: data.mode ?? "Study",
      ...data
    };
    const response = await apiClient.post<AiConversationDetailsDto>("/api/ai/conversations", payload);
    return response.data;
  },

  getMyConversations: async (): Promise<AiConversationSummaryDto[]> => {
    const response = await apiClient.get<AiConversationSummaryDto[]>("/api/ai/conversations");
    return response.data;
  },

  getConversationById: async (id: string): Promise<AiConversationDetailsDto> => {
    const response = await apiClient.get<AiConversationDetailsDto>(`/api/ai/conversations/${id}`);
    return response.data;
  },

  sendMessage: async (id: string, data: SendAiMessageRequest): Promise<AiMessageDto> => {
    const response = await apiClient.post<AiMessageDto>(`/api/ai/conversations/${id}/messages`, data);
    return response.data;
  },

  regenerateLastResponse: async (id: string, mode?: AiMentorModeName): Promise<AiMessageDto> => {
    const response = await apiClient.post<AiMessageDto>(`/api/ai/conversations/${id}/regenerate`, {
      mode
    });
    return response.data;
  },

  closeConversation: async (id: string): Promise<boolean> => {
    const response = await apiClient.post<boolean>(`/api/ai/conversations/${id}/close`);
    return response.data;
  },

  renameConversation: async (
    id: string,
    title: string,
    mode?: AiMentorModeName
  ): Promise<AiConversationSummaryDto> => {
    const response = await apiClient.patch<AiConversationSummaryDto>(`/api/ai/conversations/${id}`, {
      title,
      mode
    });
    return response.data;
  },

  deleteConversation: async (id: string): Promise<boolean> => {
    const response = await apiClient.delete<boolean>(`/api/ai/conversations/${id}`);
    return response.data;
  },

  getAdminConfig: async (): Promise<AdminAiTelemetryResponseDto> => {
    const response = await apiClient.get<AdminAiTelemetryResponseDto>("/api/admin/ai/config");
    return response.data;
  },

  saveAdminConfig: async (payload: UpdateAiRuntimeConfigRequest): Promise<AiRuntimeConfigSnapshotDto> => {
    const response = await apiClient.put<AiRuntimeConfigSnapshotDto>("/api/admin/ai/config", payload);
    return response.data;
  },

  resetCircuitBreakers: async (): Promise<AiRuntimeConfigSnapshotDto> => {
    const response = await apiClient.post<AiRuntimeConfigSnapshotDto>("/api/admin/ai/reset-breakers");
    return response.data;
  },

  testAdminPipeline: async (
    layer?: number
  ): Promise<{ results: AiLayerTestResultDto[]; snapshot: AiRuntimeConfigSnapshotDto }> => {
    const url = layer ? `/api/admin/ai/test?layer=${layer}` : "/api/admin/ai/test";
    const response = await apiClient.post<{
      results: AiLayerTestResultDto[];
      snapshot: AiRuntimeConfigSnapshotDto;
    }>(url);
    return response.data;
  }
};
