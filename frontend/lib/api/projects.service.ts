import { apiClient } from "./client";

export interface ProjectSummaryDto {
  id: string;
  title: string;
  slug: string;
  description?: string | null;
  difficulty: string;
  estimatedHours: number;
  status: string;
}

export interface ProjectDetailsDto extends ProjectSummaryDto {
  instructions?: string | null;
  requiredConceptIds: string[];
}

export interface ProjectSubmissionDto {
  id: string;
  userId: string;
  projectId: string;
  projectTitle: string;
  status: string;
  repositoryUrl?: string | null;
  liveUrl?: string | null;
  notes?: string | null;
  feedbackNotes?: string | null;
  submittedAt?: string | null;
  reviewedAt?: string | null;
}

export interface SubmitProjectPayload {
  repositoryUrl?: string;
  liveUrl?: string;
  notes?: string;
}

export interface ProjectLinkValidationResultDto {
  isValidUrl: boolean;
  isReachable: boolean;
  matchesTargetProject: boolean;
  matchScore: number;
  verdict: "verified" | "partial" | "mismatch" | "unreachable" | "invalid_url" | string;
  repoFullName?: string | null;
  detectedLanguage?: string | null;
  detectedDescription?: string | null;
  explanationEn: string;
  explanationAr: string;
  usedLiveAi: boolean;
  matchedSignals: string[];
  missingSignals: string[];
}

export const ProjectsService = {
  getPublished: async (): Promise<ProjectSummaryDto[]> => {
    const res = await apiClient.get<ProjectSummaryDto[]>("/api/projects");
    return res.data;
  },

  getBySlug: async (slug: string): Promise<ProjectDetailsDto> => {
    const res = await apiClient.get<ProjectDetailsDto>(`/api/projects/${encodeURIComponent(slug)}`);
    return res.data;
  },

  getMySubmissions: async (): Promise<ProjectSubmissionDto[]> => {
    const res = await apiClient.get<ProjectSubmissionDto[]>("/api/projects/my-submissions");
    return res.data;
  },

  validateLink: async (projectId: string, payload: SubmitProjectPayload): Promise<ProjectLinkValidationResultDto> => {
    const res = await apiClient.post<ProjectLinkValidationResultDto>(`/api/projects/${projectId}/validate-link`, payload);
    return res.data;
  },

  submitProject: async (projectId: string, payload: SubmitProjectPayload): Promise<ProjectSubmissionDto> => {
    const res = await apiClient.post<ProjectSubmissionDto>(`/api/projects/${projectId}/submit`, payload);
    return res.data;
  }
};
