import { AssessmentQuestion } from "@/lib/assessment/schema";
import { buildExpandedQuestion, CompactQuestionSpec } from "../expanded/helpers";

export interface ScopedQuestionSpec extends CompactQuestionSpec {
  unitId: string;
  sessionId: string;
}

export interface ScopedQuestionBundle {
  questions: AssessmentQuestion[];
  sessionMap: Record<string, { unitId: string; sessionId: string }>;
}

/**
 * Builds AssessmentQuestion records along with an explicit unitId/sessionId ownership map
 * so session assessments and unit quizzes never drift out of sync.
 */
export function buildScopedQuestions(specs: ScopedQuestionSpec[]): ScopedQuestionBundle {
  const questions: AssessmentQuestion[] = [];
  const sessionMap: Record<string, { unitId: string; sessionId: string }> = {};

  for (const spec of specs) {
    questions.push(buildExpandedQuestion(spec));
    sessionMap[spec.id] = {
      unitId: spec.unitId,
      sessionId: spec.sessionId
    };
  }

  return { questions, sessionMap };
}
