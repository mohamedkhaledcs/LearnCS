import { apiClient } from "./client";
import type {
  AiConversationDetailsDto,
  AiConversationSummaryDto,
  AiMessageDto,
  AiProviderStatusDto,
  StartAiConversationRequest,
  SendAiMessageRequest
} from "@/types/ai";

export const AiService = {
  getStatus: async (): Promise<AiProviderStatusDto> => {
    const response = await apiClient.get<AiProviderStatusDto>("/api/ai/status");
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

  closeConversation: async (id: string): Promise<boolean> => {
    const response = await apiClient.post<boolean>(`/api/ai/conversations/${id}/close`);
    return response.data;
  }
};
