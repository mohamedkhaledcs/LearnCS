import { CanonicalConcept } from "../schema/concept";
import { EXISTING_CONCEPTS_PART1 } from "./concepts/existing-48-part1";
import { EXISTING_CONCEPTS_PART2 } from "./concepts/existing-48-part2";
import { NEW_SYSTEMS_CONCEPTS } from "./concepts/new-systems-units";
import { SE_FUNDAMENTALS_UNIT, NEW_SE_CONCEPTS } from "./concepts/new-se-units";
import { NEW_SD_PM_CONCEPTS } from "./concepts/new-sd-pm-units";

export { requireUnit, recommendUnit } from "./concepts/helpers";

export const CONCEPT_DOMAINS: Record<string, string> = {
  // Pre-Programming & Computer Architecture
  "concept-computer-basics": "Pre-Programming",
  "concept-cpu-architecture": "Pre-Programming",
  "concept-data-representation": "Pre-Programming",
  "concept-internet-foundations": "Pre-Programming",
  "concept-programming-concepts": "Pre-Programming",

  // Programming Fundamentals
  "concept-variables": "Programming Fundamentals",
  "concept-control-flow": "Programming Fundamentals",
  "concept-loops": "Programming Fundamentals",
  "concept-functions": "Programming Fundamentals",
  "concept-memory": "Programming Fundamentals",

  // Data Structures & Algorithms
  "concept-arrays": "Data Structures",
  "concept-recursion": "Algorithms",
  "concept-linked-lists": "Data Structures",
  "concept-stacks-queues": "Data Structures",
  "concept-hash-tables": "Data Structures",
  "concept-trees": "Data Structures",
  "concept-heaps": "Data Structures",
  "concept-graphs": "Data Structures",

  // Object-Oriented Programming
  "concept-oop-classes": "Object-Oriented Programming",
  "concept-oop-abstraction": "Object-Oriented Programming",

  // Discrete Mathematics
  "concept-dm-logic": "Discrete Mathematics",
  "concept-dm-sets-proofs": "Discrete Mathematics",
  "concept-dm-counting": "Discrete Mathematics",

  // Algorithms & Competitive Programming
  "concept-complexity": "Algorithms",
  "concept-searching": "Algorithms",
  "concept-binary-search": "Algorithms",
  "concept-sorting": "Algorithms",
  "concept-greedy": "Algorithms",
  "concept-dynamic-programming": "Algorithms",
  "concept-graph-algorithms": "Algorithms",
  "concept-cp-foundations": "Competitive Programming",
  "concept-two-pointers": "Competitive Programming",
  "concept-cp-math": "Competitive Programming",
  "concept-cp-range-queries": "Competitive Programming",

  // Databases
  "concept-db-fundamentals": "Databases",
  "concept-sql": "Databases",
  "concept-db-design": "Databases",
  "concept-transactions": "Databases",

  // Operating Systems
  "concept-os-architecture": "Operating Systems",
  "concept-os-processes": "Operating Systems",
  "concept-os-scheduling": "Operating Systems",
  "concept-os-synchronization": "Operating Systems",
  "concept-os-deadlocks": "Operating Systems",
  "concept-os-memory": "Operating Systems",
  "concept-os-memory-management": "Operating Systems",
  "concept-os-file-systems": "Operating Systems",
  "concept-os-io-management": "Operating Systems",
  "concept-os-protection-security": "Operating Systems",

  // Networking
  "concept-net-datalink": "Networking",
  "concept-net-routing": "Networking",
  "concept-net-transport": "Networking",
  "concept-networking": "Networking",
  "concept-net-security": "Networking",

  // Software Engineering, System Design & QA
  "concept-software-engineering": "Software Engineering",
  "concept-se-sdlc": "Software Engineering",
  "concept-se-requirements": "Software Engineering",
  "concept-se-system-analysis": "Software Engineering",
  "concept-se-srs": "Software Engineering",
  "concept-se-uml": "Software Engineering",
  "concept-se-architecture": "Software Engineering",
  "concept-system-design": "System Design",
  "concept-system-design-distributed": "System Design",
  "concept-se-agile": "Software Engineering",
  "concept-se-qa": "Software Testing & QA",
  "concept-se-git": "Software Engineering",
  "concept-se-cicd": "Software Engineering",
  "concept-se-maintenance": "Software Engineering",

  // Project Management
  "concept-pm-planning": "Project Management",
  "concept-pm-delivery": "Project Management"
};

const existingSoftwareEngineering = EXISTING_CONCEPTS_PART2["concept-software-engineering"];
const extractedTestingUnit = existingSoftwareEngineering.units.find(
  (u) => u.id === "unit-se-testing-methodologies"
);
const existingSeQa = NEW_SE_CONCEPTS["concept-se-qa"];

export const CONCEPTS: Record<string, CanonicalConcept> = {
  ...EXISTING_CONCEPTS_PART1,
  ...EXISTING_CONCEPTS_PART2,
  ...NEW_SYSTEMS_CONCEPTS,
  "concept-software-engineering": {
    ...existingSoftwareEngineering,
    units: [
      SE_FUNDAMENTALS_UNIT,
      ...existingSoftwareEngineering.units.filter((u) => u.id !== "unit-se-testing-methodologies")
    ]
  },
  ...NEW_SE_CONCEPTS,
  "concept-se-qa": {
    ...existingSeQa,
    units: extractedTestingUnit ? [extractedTestingUnit, ...existingSeQa.units] : existingSeQa.units
  },
  ...NEW_SD_PM_CONCEPTS
};

export function getConcept(id: string): CanonicalConcept | undefined {
  return CONCEPTS[id];
}

/**
 * Utility to find a specific reusable learning unit across all concepts.
 */
export function getLearningUnit(unitId: string) {
  for (const concept of Object.values(CONCEPTS)) {
    const unit = concept.units.find((u) => u.id === unitId);
    if (unit) {
      return { concept, unit };
    }
  }
  return undefined;
}
