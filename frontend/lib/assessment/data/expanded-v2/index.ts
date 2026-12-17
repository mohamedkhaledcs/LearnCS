import { AssessmentQuestion } from "@/lib/assessment/schema";
import { OS_V2_BUNDLE } from "./os-questions";
import { ARCH_V2_BUNDLE } from "./arch-questions";
import { NET_V2_BUNDLE } from "./networking-questions";
import { SE_PART1_V2_BUNDLE } from "./se-part1-questions";
import { SE_PART2_V2_BUNDLE } from "./se-part2-questions";
import { CORE_ALGO_DS_V2_BUNDLE } from "./core-algo-ds-questions";
import { CORE_PF_DB_CP_V2_BUNDLE } from "./core-pf-db-cp-questions";
import { V2_TOPUP_PRE_PF_BUNDLE } from "./v2-topup-pre-pf";
import { TOPUP_OS_NET_V2_BUNDLE } from "./topup-os-net-questions";
import { TOPUP_CORE_ALGO_V2_BUNDLE } from "./topup-core-algo-questions";
import { TOPUP_DB_CP_SE_V2_BUNDLE } from "./topup-db-cp-se-questions";
import { NEW_UNITS_V2_BUNDLE } from "./new-units-questions";
import { NEW_UNITS_TOPUP35_V2_BUNDLE } from "./new-units-topup35";
import { SESSION_DEPTH_TOPUP_PART1_BUNDLE } from "./session-depth-topup-part1";
import { SESSION_DEPTH_TOPUP_PART2_BUNDLE } from "./session-depth-topup-part2";
import { SESSION_DEPTH_TOPUP_PART3_BUNDLE } from "./session-depth-topup-part3";
import { SESSION_DEPTH_TOPUP_PART4_BUNDLE } from "./session-depth-topup-part4";
import { SESSION_DEPTH_TOPUP_PART5_BUNDLE } from "./session-depth-topup-part5";
import { SESSION_DEPTH10_PART1_BUNDLE } from "./session-depth10-part1";
import { SESSION_DEPTH10_PART2_BUNDLE } from "./session-depth10-part2";
import { SESSION_DEPTH10_PART3_BUNDLE } from "./session-depth10-part3";
import { SESSION_DEPTH10_PART4_BUNDLE } from "./session-depth10-part4";
import { SESSION_DEPTH10_PART5_BUNDLE } from "./session-depth10-part5";
import { SESSION_DEPTH10_PART6_BUNDLE } from "./session-depth10-part6";
import { SESSION3_DEPTH10_PART1 } from "./session3-depth10-part1";
import { SESSION3_DEPTH10_PART2 } from "./session3-depth10-part2";
import { SESSION3_DEPTH10_PART3 } from "./session3-depth10-part3";
import { SESSION3_DEPTH10_PART4 } from "./session3-depth10-part4";

export const EXPANDED_V2_QUESTIONS: AssessmentQuestion[] = [
  ...OS_V2_BUNDLE.questions,
  ...ARCH_V2_BUNDLE.questions,
  ...NET_V2_BUNDLE.questions,
  ...SE_PART1_V2_BUNDLE.questions,
  ...SE_PART2_V2_BUNDLE.questions,
  ...CORE_ALGO_DS_V2_BUNDLE.questions,
  ...CORE_PF_DB_CP_V2_BUNDLE.questions,
  ...V2_TOPUP_PRE_PF_BUNDLE.questions,
  ...TOPUP_OS_NET_V2_BUNDLE.questions,
  ...TOPUP_CORE_ALGO_V2_BUNDLE.questions,
  ...TOPUP_DB_CP_SE_V2_BUNDLE.questions,
  ...NEW_UNITS_V2_BUNDLE.questions,
  ...NEW_UNITS_TOPUP35_V2_BUNDLE.questions,
  ...SESSION_DEPTH_TOPUP_PART1_BUNDLE.questions,
  ...SESSION_DEPTH_TOPUP_PART2_BUNDLE.questions,
  ...SESSION_DEPTH_TOPUP_PART3_BUNDLE.questions,
  ...SESSION_DEPTH_TOPUP_PART4_BUNDLE.questions,
  ...SESSION_DEPTH_TOPUP_PART5_BUNDLE.questions,
  ...SESSION_DEPTH10_PART1_BUNDLE.questions,
  ...SESSION_DEPTH10_PART2_BUNDLE.questions,
  ...SESSION_DEPTH10_PART3_BUNDLE.questions,
  ...SESSION_DEPTH10_PART4_BUNDLE.questions,
  ...SESSION_DEPTH10_PART5_BUNDLE.questions,
  ...SESSION_DEPTH10_PART6_BUNDLE.questions,
  ...SESSION3_DEPTH10_PART1.questions,
  ...SESSION3_DEPTH10_PART2.questions,
  ...SESSION3_DEPTH10_PART3.questions,
  ...SESSION3_DEPTH10_PART4.questions
];

export const QUESTION_SESSION_MAP_V2: Record<string, { unitId: string; sessionId: string }> = {
  ...OS_V2_BUNDLE.sessionMap,
  ...ARCH_V2_BUNDLE.sessionMap,
  ...NET_V2_BUNDLE.sessionMap,
  ...SE_PART1_V2_BUNDLE.sessionMap,
  ...SE_PART2_V2_BUNDLE.sessionMap,
  ...CORE_ALGO_DS_V2_BUNDLE.sessionMap,
  ...CORE_PF_DB_CP_V2_BUNDLE.sessionMap,
  ...V2_TOPUP_PRE_PF_BUNDLE.sessionMap,
  ...TOPUP_OS_NET_V2_BUNDLE.sessionMap,
  ...TOPUP_CORE_ALGO_V2_BUNDLE.sessionMap,
  ...TOPUP_DB_CP_SE_V2_BUNDLE.sessionMap,
  ...NEW_UNITS_V2_BUNDLE.sessionMap,
  ...NEW_UNITS_TOPUP35_V2_BUNDLE.sessionMap,
  ...SESSION_DEPTH_TOPUP_PART1_BUNDLE.sessionMap,
  ...SESSION_DEPTH_TOPUP_PART2_BUNDLE.sessionMap,
  ...SESSION_DEPTH_TOPUP_PART3_BUNDLE.sessionMap,
  ...SESSION_DEPTH_TOPUP_PART4_BUNDLE.sessionMap,
  ...SESSION_DEPTH_TOPUP_PART5_BUNDLE.sessionMap,
  ...SESSION_DEPTH10_PART1_BUNDLE.sessionMap,
  ...SESSION_DEPTH10_PART2_BUNDLE.sessionMap,
  ...SESSION_DEPTH10_PART3_BUNDLE.sessionMap,
  ...SESSION_DEPTH10_PART4_BUNDLE.sessionMap,
  ...SESSION_DEPTH10_PART5_BUNDLE.sessionMap,
  ...SESSION_DEPTH10_PART6_BUNDLE.sessionMap,
  ...SESSION3_DEPTH10_PART1.sessionMap,
  ...SESSION3_DEPTH10_PART2.sessionMap,
  ...SESSION3_DEPTH10_PART3.sessionMap,
  ...SESSION3_DEPTH10_PART4.sessionMap
};
