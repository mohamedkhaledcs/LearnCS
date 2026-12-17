import {
  CanonicalConcept,
  ContentSection,
  ExternalReference,
  LearningSession,
  ReusableLearningUnit
} from "../../schema/concept";
import { PrerequisiteRule } from "../../schema/prerequisites";
import { EXTRA_REFS_BY_UNIT } from "../unit-labs-and-refs";
import { QUESTION_SESSION_MAP_V2 } from "../../../assessment/data/expanded-v2";
import { SESSION_DEPTH_PART1 } from "./session-depth-part1";
import { SESSION_DEPTH_PART2 } from "./session-depth-part2";
import { SESSION_DEPTH_PART3 } from "./session-depth-part3";
import { SESSION_DEPTH_PART4 } from "./session-depth-part4";
import { SESSION3_EXTENSIONS_PART1 } from "./session3-extensions-part1";
import { SESSION3_EXTENSIONS_PART2 } from "./session3-extensions-part2";
import { SESSION3_EXTENSIONS_PART3 } from "./session3-extensions-part3";
import { SESSION3_EXTENSIONS_PART4 } from "./session3-extensions-part4";
import { SECTION_ENRICHMENTS_PART1 } from "./section-enrichments-part1";
import { SECTION_ENRICHMENTS_PART2 } from "./section-enrichments-part2";
import { SECTION_ENRICHMENTS_PART3 } from "./section-enrichments-part3";
import { SECTION_ENRICHMENTS_PART4 } from "./section-enrichments-part4";
import { SESSION_REFS_CATALOG } from "./session-refs-catalog";

const SESSION_DEPTH_BY_ID = {
  ...SESSION_DEPTH_PART1,
  ...SESSION_DEPTH_PART2,
  ...SESSION_DEPTH_PART3,
  ...SESSION_DEPTH_PART4
};

const EXTRA_SESSIONS_BY_UNIT: Record<string, LearningSession[]> = {
  ...SESSION3_EXTENSIONS_PART1,
  ...SESSION3_EXTENSIONS_PART2,
  ...SESSION3_EXTENSIONS_PART3,
  ...SESSION3_EXTENSIONS_PART4
};

const SECTION_ENRICHMENTS_BY_ID: Record<string, { content: { en: string; ar: string } }> = {
  ...SECTION_ENRICHMENTS_PART1,
  ...SECTION_ENRICHMENTS_PART2,
  ...SECTION_ENRICHMENTS_PART3,
  ...SECTION_ENRICHMENTS_PART4
};

const UNIT_LAB_OVERRIDES: Record<string, string[]> = {
  "unit-programming-concepts-foundations": ["cpu-cycle-visualizer"],
  "unit-functions-foundations": ["recursion-visualizer"],
  "unit-dm-sets-relations-proofs": ["truth-table-visualizer"],
  "unit-dm-counting-recurrences": ["recursion-visualizer"],
  "unit-complexity-foundations": ["sorting-visualizer"],
  "unit-linear-search-foundations": ["array-visualizer"],
  "unit-greedy-foundations": ["pm-scheduler-visualizer"],
  "unit-cp-introduction": ["array-visualizer"],
  "unit-cp-number-theory": ["array-visualizer"],
  "unit-cp-range-queries-graphs": ["tree-bst-visualizer", "graph-traversal-visualizer"],
  "unit-db-relational-foundations": ["sql-query-visualizer"],
  "unit-db-acid-transactions": ["sql-query-visualizer"],
  "unit-os-file-systems": ["memory-heap-visualizer"],
  "unit-se-sdlc": ["pm-scheduler-visualizer"],
  "unit-se-cicd-deployment": ["git-workflow-visualizer"],
  "unit-se-maintenance-evolution": ["system-design-visualizer"]
};

export const requireUnit = (unitId: string): PrerequisiteRule => ({
  enforcement: "hard_lock",
  logicalOperator: "all",
  conditions: [{ type: "unit", targetId: unitId }]
});

export const recommendUnit = (unitId: string): PrerequisiteRule => ({
  enforcement: "recommended",
  logicalOperator: "all",
  conditions: [{ type: "unit", targetId: unitId }]
});

export interface UnitSpecInput extends Omit<ReusableLearningUnit, "sections" | "sessions" | "assessmentQuestionIds"> {
  sessions: LearningSession[];
  extraAssessmentQuestionIds?: string[];
}

/**
 * Curated legacy V1 question IDs scoped cleanly to sessions of the 32 new units
 * so established questions (e.g. NW-SUB-M-001, SE-AGILE-E-001, OS-RACE-M-001) are preserved.
 */
const V1_EXTRAS_BY_SESSION: Record<string, string[]> = {
  "sess-arch-memory-cache": ["PRE-CPU-M-002"],
  "sess-hp-binary-heap": ["DS-TRE-M-004", "EXP-TRE-103"],
  "sess-hp-build-priority-queue": ["DS-HEAP-M-001", "DS-PQ-M-001"],
  "sess-hp-heapsort-tries": ["AL-HEAPSORT-M-001", "CP-TRIE-M-001"],
  "sess-os-intro-modes-syscalls": ["OS-CONC-E-001", "PRE-OS-E-002", "OS-SYSC-E-001", "EXP-CPU-103"],
  "sess-os-sync-critical-section": ["EXP-PRC-101"],
  "sess-os-sync-mutex-atomics": ["OS-RACE-M-001", "OS-PRC-M-003"],
  "sess-os-sync-semaphores-classic": ["OS-PRC-M-004", "OS-SEM-M-001"],
  "sess-os-dl-coffman-rag": ["OS-SYNC-M-001", "OS-DLPREV-M-001", "OS-DLDET-M-001"],
  "sess-os-dl-prevention-banker": ["OS-PRC-H-005", "OS-DLAV-H-001", "EXP-PRC-102"],
  "sess-os-mm-segmentation": ["OS-SEG-E-001"],
  "sess-os-fs-files-dirs": ["OS-FS-E-002", "OS-PERM-E-001", "EXP-VM-104", "OS-VM-H-005"],
  "sess-os-fs-allocation-inodes": ["OS-VM-E-006"],
  "sess-net-arp-vlans": ["NW-MAC-E-001", "NW-ETH-E-001"],
  "sess-net-ipv4-cidr": ["NW-TCPIP-E-001", "NW-IP-M-002", "NW-IPV6-E-001", "NW-SUB-M-001", "NW-PRT-M-003", "NW-ROUT-M-001", "NW-PRT-E-006"],
  "sess-net-ports-udp": ["NW-PORT-E-001", "NW-PRT-E-002", "NW-UDP-E-001"],
  "sess-net-tcp-handshake": ["NW-TCP-M-001"],
  "sess-net-tcp-flow-congestion": ["NW-PRT-H-005", "NW-CC-H-001"],
  "sess-se-sdlc-waterfall-v": ["SE-WF-E-001"],
  "sess-se-req-func-nfr": ["SE-REQ-E-001"],
  "sess-se-arch-layered-hexagonal": ["SE-DES-M-001"],
  "sess-se-agile-manifesto-scrum": ["SE-AGILE-E-001", "SE-SCRUM-E-001"],
  "sess-se-agile-kanban-metrics": ["SE-KAN-E-001"],
  "sess-se-git-internals-dag": ["SE-GIT-E-001"],
  "sess-se-git-branch-rebase": ["SE-BR-M-001", "SE-TST-M-004"]
};

function getScopedV2QuestionIds(unitId: string, sessionId: string): string[] {
  const out: string[] = [];
  for (const [qId, meta] of Object.entries(QUESTION_SESSION_MAP_V2)) {
    if (meta.unitId === unitId && meta.sessionId === sessionId) {
      out.push(qId);
    }
  }
  return out;
}

function mergeRefLists(baseRefs: ExternalReference[] = [], extraRefs: ExternalReference[] = []): ExternalReference[] {
  const seen = new Set<string>();
  const merged: ExternalReference[] = [];
  for (const r of [...baseRefs, ...extraRefs]) {
    const key = (r.url || r.title || "").trim().toLowerCase();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    merged.push(r);
  }
  return merged;
}

function mergeExternalRefs(unitId: string, baseRefs: ExternalReference[] = []): ExternalReference[] {
  return mergeRefLists(baseRefs, EXTRA_REFS_BY_UNIT[unitId] || []);
}

function normalizeSection(sec: ContentSection): ContentSection {
  const existingEn = typeof sec.content?.en === "string" ? sec.content.en.trim() : "";
  const existingAr = typeof sec.content?.ar === "string" ? sec.content.ar.trim() : "";
  if (existingEn && existingAr) return sec;

  let en = existingEn;
  let ar = existingAr;

  if ((!en || !ar) && Array.isArray(sec.pitfalls) && sec.pitfalls.length > 0) {
    if (!en) en = sec.pitfalls.map((p) => `- ${p.en}`).join("\n");
    if (!ar) ar = sec.pitfalls.map((p) => `- ${p.ar}`).join("\n");
  }

  if ((!en || !ar) && Array.isArray(sec.examples) && sec.examples.length > 0) {
    if (!en) {
      en = sec.examples
        .map((ex) => {
          const parts = [`### ${ex.title.en}`, ex.description.en];
          if (ex.code) parts.push(`\`\`\`${ex.language || ""}\n${ex.code}\n\`\`\``);
          if (ex.output) parts.push(`Expected Output:\n\`\`\`text\n${ex.output}\n\`\`\``);
          return parts.filter(Boolean).join("\n\n");
        })
        .join("\n\n");
    }
    if (!ar) {
      ar = sec.examples
        .map((ex) => {
          const parts = [`### ${ex.title.ar}`, ex.description.ar];
          if (ex.code) parts.push(`\`\`\`${ex.language || ""}\n${ex.code}\n\`\`\``);
          if (ex.output) parts.push(`الناتج المتوقع:\n\`\`\`text\n${ex.output}\n\`\`\``);
          return parts.filter(Boolean).join("\n\n");
        })
        .join("\n\n");
    }
  }

  return en !== existingEn || ar !== existingAr ? { ...sec, content: { en, ar } } : sec;
}

/**
 * Normalizes a ReusableLearningUnit so:
 * - unit.sessions is ordered and every session's assessmentQuestionIds syncs cleanly with QUESTION_SESSION_MAP_V2 + V1 extras
 * - unit.sections is flattened strictly from unit.sessions with clean sequential ordering
 * - unit.assessmentQuestionIds is the exact union of child session question IDs + curated unit extra IDs
 * - externalReferences merges EXTRA_REFS_BY_UNIT deduplicated
 */
export function defineUnit(spec: UnitSpecInput): ReusableLearningUnit {
  const existingSessionIds = new Set(spec.sessions.map((s) => s.id));
  const combinedSessions: LearningSession[] = [
    ...spec.sessions,
    ...(EXTRA_SESSIONS_BY_UNIT[spec.id] || []).filter((s) => !existingSessionIds.has(s.id))
  ];

  const orderedSessions: LearningSession[] = combinedSessions.map((ss, idx) => {
    const v1Extras = V1_EXTRAS_BY_SESSION[ss.id] || [];
    const v2Ids = getScopedV2QuestionIds(spec.id, ss.id);
    const mergedQIds = Array.from(new Set([...(ss.assessmentQuestionIds || []), ...v1Extras, ...v2Ids]));
    let normalizedSections = ss.sections.map((sec) => {
      const enrich = SECTION_ENRICHMENTS_BY_ID[sec.id];
      return normalizeSection(enrich ? { ...sec, content: enrich.content } : sec);
    });
    const depth = SESSION_DEPTH_BY_ID[ss.id];
    const deepId = `sec-deep-${ss.id}`;
    if (depth && !normalizedSections.some((sec) => sec.id === deepId)) {
      const lastTheoryIdx = normalizedSections.reduce(
        (acc, sec, sIdx) => (sec.type === "theory" ? sIdx : acc),
        -1
      );
      const deepSection: ContentSection = {
        id: deepId,
        type: "theory",
        isRequired: true,
        title:
          lastTheoryIdx >= 0
            ? {
                en: `Deep Dive: ${depth.title.en}`,
                ar: `تعمق وتطبيق: ${depth.title.ar}`
              }
            : depth.title,
        content: depth.content
      };
      if (lastTheoryIdx >= 0) {
        normalizedSections = [
          ...normalizedSections.slice(0, lastTheoryIdx + 1),
          deepSection,
          ...normalizedSections.slice(lastTheoryIdx + 1)
        ];
      } else {
        const firstNonTheoryIdx = normalizedSections.findIndex((sec) =>
          ["code", "interactive", "pitfalls", "summary"].includes(sec.type)
        );
        const insertAt = firstNonTheoryIdx >= 0 ? firstNonTheoryIdx : 0;
        normalizedSections = [
          ...normalizedSections.slice(0, insertAt),
          deepSection,
          ...normalizedSections.slice(insertAt)
        ];
      }
    }
    const mergedSessionRefs = mergeRefLists(
      ss.externalReferences || [],
      SESSION_REFS_CATALOG[ss.id] || []
    );
    return {
      ...ss,
      externalReferences: mergedSessionRefs,
      sections: normalizedSections,
      displayOrder: ss.displayOrder ?? idx + 1,
      requiresAssessment: ss.requiresAssessment ?? true,
      assessmentQuestionCount: ss.assessmentQuestionCount ?? Math.min(5, Math.max(3, mergedQIds.length || 3)),
      passPercentage: ss.passPercentage ?? 60,
      assessmentQuestionIds: mergedQIds
    };
  });

  const flattenedSections: ContentSection[] = orderedSessions.flatMap((ss) => ss.sections);

  const allQuestionIds = Array.from(
    new Set([
      ...(spec.extraAssessmentQuestionIds || []),
      ...orderedSessions.flatMap((ss) => ss.assessmentQuestionIds || [])
    ])
  );

  const interactiveModuleIds = Array.from(
    new Set([...(spec.interactiveModuleIds || []), ...(UNIT_LAB_OVERRIDES[spec.id] || [])])
  );

  return {
    id: spec.id,
    version: spec.version ?? 2,
    publishStatus: spec.publishStatus ?? "published",
    isFreeTier: spec.isFreeTier ?? true,
    title: spec.title,
    description: spec.description,
    difficulty: spec.difficulty,
    estimatedMinutes: spec.estimatedMinutes,
    tags: spec.tags,
    objectives: spec.objectives,
    quizConfig: spec.quizConfig ?? { passPercentage: 60, questionCount: 5 },
    prerequisites: spec.prerequisites ?? [],
    interactiveModuleIds,
    externalReferences: mergeExternalRefs(spec.id, spec.externalReferences || []),
    sessions: orderedSessions,
    sections: flattenedSections,
    assessmentQuestionIds: allQuestionIds
  };
}

export function defineConcept(concept: CanonicalConcept): CanonicalConcept {
  return concept;
}
