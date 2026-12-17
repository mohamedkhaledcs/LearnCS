import { apiClient } from "./client";

export interface RevisionDueConceptDto {
  conceptId: string;
  canonicalConceptId?: string | null;
  title: string;
  domain: string;
  masteryScore: number;
  confidence: number;
  lastEvaluatedAt: string;
  daysSinceReview: number;
  isDue: boolean;
  reason: string;
  suggestedUnitId?: string | null;
}

export interface RevisionQuestionOptionDto {
  key: string;
  text: { en: string; ar: string };
}

export interface RevisionQuestionDto {
  id: string;
  domain: string;
  topic: string;
  subtopic: string;
  difficulty: string;
  questionType: string;
  codeSnippet?: string | null;
  codeLanguage?: string | null;
  question: { en: string; ar: string };
  options: RevisionQuestionOptionDto[];
}

export interface RevisionQueueResponseDto {
  dueCount: number;
  totalMasteredTracked: number;
  reviewedTodayCount: number;
  dailyLimit?: number;
  dailyLimitReached?: boolean;
  nextAvailableAt?: string | null;
  planId?: string | null;
  dueConcepts: RevisionDueConceptDto[];
  questions: RevisionQuestionDto[];
}

export interface RevisionFeedbackItemDto {
  questionId: string;
  selectedOptionKey?: string | null;
  correctOptionKey: string;
  isCorrect: boolean;
  explanation: { en: string; ar: string };
}

export interface SubmitRevisionResponseDto {
  score: number;
  maxScore: number;
  percentage: number;
  xpAwarded: number;
  streakDays: number;
  dailyLimitReached?: boolean;
  nextAvailableAt?: string | null;
  feedback: RevisionFeedbackItemDto[];
}

export const RevisionService = {
  getQueue: async (): Promise<RevisionQueueResponseDto> => {
    const res = await apiClient.get<RevisionQueueResponseDto>("/api/progress/revision-queue");
    return res.data;
  },

  submitAnswers: async (
    answers: Array<{ questionId: string; selectedOptionKey: string }>
  ): Promise<SubmitRevisionResponseDto> => {
    const res = await apiClient.post<SubmitRevisionResponseDto>("/api/progress/revision-queue/submit", {
      answers
    });
    return res.data;
  }
};
