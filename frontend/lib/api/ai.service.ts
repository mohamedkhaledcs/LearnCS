import { apiClient, getStoredAuth } from "./client";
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
  AiStreamEvent,
  BuildCustomModelResultDto,
  CodeAnalysisReportDto,
  OllamaInspectionDto,
  SftDatasetStatsDto,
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
  },

  streamMessage: async (
    id: string,
    data: SendAiMessageRequest,
    onEvent: (event: AiStreamEvent) => void,
    signal?: AbortSignal
  ): Promise<void> => {
    const base = process.env.NEXT_PUBLIC_API_URL || "";
    const auth = getStoredAuth();
    const res = await fetch(`${base}/api/ai/conversations/${id}/stream`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(auth?.accessToken ? { Authorization: `Bearer ${auth.accessToken}` } : {})
      },
      body: JSON.stringify(data),
      signal
    });

    if (!res.ok) {
      let errPayload: any = null;
      try {
        errPayload = await res.json();
      } catch {
        // Ignore non-JSON error
      }
      const err: any = new Error(errPayload?.message || errPayload?.detail || `HTTP ${res.status}`);
      err.code = errPayload?.code;
      err.status = res.status;
      throw err;
    }

    if (!res.body) {
      throw new Error("Streaming response body missing.");
    }

    const reader = res.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";

    const processBlock = (rawBlock: string) => {
      const lines = rawBlock.split(/\r?\n/);
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const jsonStr = trimmed.slice("data:".length).trim();
        if (!jsonStr) continue;
        try {
          const parsed = JSON.parse(jsonStr) as AiStreamEvent;
          onEvent(parsed);
        } catch {
          // Skip malformed heartbeat/chunk cleanly
        }
      }
    };

    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });

      const parts = buffer.split(/\r?\n\r?\n/);
      buffer = parts.pop() || "";

      for (const rawBlock of parts) {
        processBlock(rawBlock);
      }
    }

    buffer += decoder.decode();
    if (buffer.trim()) {
      processBlock(buffer);
    }
  },

  analyzeCode: async (code: string): Promise<CodeAnalysisReportDto> => {
    const response = await apiClient.post<CodeAnalysisReportDto>("/api/ai/analyze-code", { code });
    return response.data;
  },

  inspectOllama: async (endpoint?: string): Promise<OllamaInspectionDto> => {
    const q = endpoint ? `?endpoint=${encodeURIComponent(endpoint)}` : "";
    const response = await apiClient.get<OllamaInspectionDto>(`/api/admin/ai/ollama/inspect${q}`);
    return response.data;
  },

  buildCustomOllamaModel: async (payload: {
    baseModel: string;
    customModelName?: string;
    endpoint?: string;
  }): Promise<BuildCustomModelResultDto> => {
    const response = await apiClient.post<BuildCustomModelResultDto>("/api/admin/ai/ollama/build-model", payload);
    return response.data;
  },

  pullOllamaModel: async (payload: {
    modelName: string;
    endpoint?: string;
  }): Promise<{ succeeded: boolean; message: string }> => {
    const response = await apiClient.post<{ succeeded: boolean; message: string }>(
      "/api/admin/ai/ollama/pull-model",
      payload
    );
    return response.data;
  },

  getDatasetStats: async (): Promise<SftDatasetStatsDto> => {
    const response = await apiClient.get<SftDatasetStatsDto>("/api/admin/ai/dataset/stats");
    return response.data;
  },

  downloadSftDataset: async (format: "chatml" | "sharegpt" = "chatml"): Promise<void> => {
    const response = await apiClient.get<Blob>(`/api/admin/ai/dataset/export?format=${format}`, {
      responseType: "blob"
    });
    const url = window.URL.createObjectURL(response.data);
    const a = document.createElement("a");
    a.href = url;
    a.download = `learncs_sft_${format}.jsonl`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.URL.revokeObjectURL(url);
  }
};
