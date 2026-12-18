// Round 1 results, frozen from Duys et al. (2026), "AI That Belongs to Us:
// Finding Common Ground in a Swiss Public Dialogue", arXiv:2612.14658.
// Shares are weighted to the population by age and region, "Other" excluded.

export const PAPER_URL = "https://arxiv.org/abs/2612.14658";
export const CONTACT_EMAIL = "hello@publicai.ch";

export type AgreementItemKey =
  | "swissGovernance"
  | "keepBuilding"
  | "toolNotCompanion"
  | "cantonAnswers"
  | "memoryOptIn";

// Table 6: questions where the same answer leads in every AI-use, age and
// language group.
export const COMMON_GROUND: { key: AgreementItemKey; share: number }[] = [
  { key: "swissGovernance", share: 90.7 },
  { key: "keepBuilding", share: 78.5 },
  { key: "toolNotCompanion", share: 78.2 },
  { key: "cantonAnswers", share: 76.3 },
  { key: "memoryOptIn", share: 73.0 },
];

export type SharedGoalKey =
  | "humanInLoans"
  | "dataLocal"
  | "noFunderInfluence"
  | "citizensFinalSay";

// Section 5.5 and Table 8: a shared goal (combined share) split between two
// ways of reaching it. The second option is the combined share minus the
// first, rounded.
export const SHARED_GOALS: {
  key: SharedGoalKey;
  total: number;
  options: [number, number];
}[] = [
  { key: "humanInLoans", total: 98, options: [66, 32] },
  { key: "dataLocal", total: 89, options: [46, 43] },
  { key: "noFunderInfluence", total: 72, options: [44, 28] },
  { key: "citizensFinalSay", total: 59, options: [42, 17] },
];
