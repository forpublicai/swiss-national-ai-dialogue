// Round 1 results, frozen from Duys et al. (2026), "AI That Belongs to Us:
// Finding Common Ground in a Swiss Public Dialogue", arXiv:2612.14658.
// Shares are weighted to the population by age and region, "Other" excluded.

export const PAPER_URL = "https://arxiv.org/abs/2612.14658";
export const CONTACT_EMAIL = "hello@publicai.ch";

export type GroupKey =
  | "daily"
  | "lessThanDaily"
  | "under45"
  | "age45to64"
  | "age45plus"
  | "age65plus"
  | "de"
  | "fr"
  | "it"
  | "en"
  | "frIt";

export type AgreementItemKey =
  | "swissGovernance"
  | "keepBuilding"
  | "toolNotCompanion"
  | "cantonAnswers"
  | "memoryOptIn"
  | "trainingConsent"
  | "publicFunding"
  | "votingAdvice"
  | "alwaysDisclose";

export type AgreementItem = {
  key: AgreementItemKey;
  share: number;
  groups: Partial<Record<GroupKey, number>>;
};

// Table 6: the nine questions where the same answer leads in every AI-use,
// age and language group. Pool items were shown to a random subset and use
// coarser age and language groups.
export const AGREEMENT_ITEMS: AgreementItem[] = [
  {
    key: "swissGovernance",
    share: 90.7,
    groups: {
      daily: 93.1,
      lessThanDaily: 92.2,
      under45: 96.0,
      age45plus: 86.9,
      de: 89.7,
      en: 88.1,
      frIt: 100,
    },
  },
  {
    key: "keepBuilding",
    share: 78.5,
    groups: {
      daily: 78.8,
      lessThanDaily: 84.1,
      under45: 80.6,
      age45to64: 80.6,
      age65plus: 72.4,
      de: 73.2,
      fr: 87.1,
      it: 89.3,
      en: 83.1,
    },
  },
  {
    key: "toolNotCompanion",
    share: 78.2,
    groups: {
      daily: 80.3,
      lessThanDaily: 79.3,
      under45: 87.1,
      age45to64: 75.8,
      age65plus: 65.1,
      de: 74.1,
      fr: 85.8,
      it: 76.6,
      en: 82.1,
    },
  },
  {
    key: "cantonAnswers",
    share: 76.3,
    groups: {
      daily: 79.9,
      lessThanDaily: 64.3,
      under45: 80.4,
      age45plus: 73.3,
      de: 76.1,
      en: 81.1,
      frIt: 64.8,
    },
  },
  {
    key: "memoryOptIn",
    share: 73.0,
    groups: {
      daily: 67.4,
      lessThanDaily: 84.1,
      under45: 71.9,
      age45to64: 70.2,
      age65plus: 78.3,
      de: 74.7,
      fr: 68.9,
      it: 62.9,
      en: 72.3,
    },
  },
  {
    key: "trainingConsent",
    share: 70.6,
    groups: {
      daily: 67.1,
      lessThanDaily: 78.8,
      under45: 62.7,
      age45plus: 76.4,
      de: 74.3,
      en: 69.3,
      frIt: 63.7,
    },
  },
  {
    key: "publicFunding",
    share: 66.8,
    groups: {
      daily: 64.5,
      lessThanDaily: 80.5,
      under45: 67.8,
      age45to64: 68.4,
      age65plus: 62.7,
      de: 68.0,
      fr: 67.2,
      it: 68.3,
      en: 64.5,
    },
  },
  {
    key: "votingAdvice",
    share: 61.5,
    groups: {
      daily: 59.3,
      lessThanDaily: 66.2,
      under45: 65.8,
      age45to64: 60.4,
      age65plus: 55.1,
      de: 58.2,
      fr: 68.8,
      it: 68.0,
      en: 63.1,
    },
  },
  {
    key: "alwaysDisclose",
    share: 59.2,
    groups: {
      daily: 53.5,
      lessThanDaily: 70.0,
      under45: 54.4,
      age45plus: 62.8,
      de: 62.3,
      en: 55.9,
      frIt: 57.9,
    },
  },
];

export type SharedGoalKey =
  "humanInLoans" | "dataLocal" | "noFunderInfluence" | "citizensFinalSay";

// Section 5.5, Table 8 and the pre-print post: a shared goal (combined share)
// split between two ways of reaching it. The second option is the combined
// share minus the first, rounded.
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

export type DifferenceKey =
  "testAi" | "collaborate" | "contribute" | "privacyWorry" | "italianPriority";

// Section 5.3: the clearest substantive differences between groups.
export const GROUP_DIFFERENCES: {
  key: DifferenceKey;
  a: { group: GroupKey; share: number };
  b: { group: GroupKey; share: number };
}[] = [
  {
    key: "testAi",
    a: { group: "daily", share: 68 },
    b: { group: "lessThanDaily", share: 40 },
  },
  {
    key: "collaborate",
    a: { group: "daily", share: 35.1 },
    b: { group: "lessThanDaily", share: 49.4 },
  },
  {
    key: "contribute",
    a: { group: "under45", share: 41 },
    b: { group: "age65plus", share: 14 },
  },
  {
    key: "privacyWorry",
    a: { group: "under45", share: 44.0 },
    b: { group: "age45plus", share: 22.9 },
  },
  {
    key: "italianPriority",
    a: { group: "it", share: 85 },
    b: { group: "en", share: 25 },
  },
];

// Section 5.4.
export const DISAGREEMENT = {
  medianDisagreement: 46,
  betweenGroupShare: 0.8,
  chanceShare: 0.5,
};

// Section 5.1 and Table 1.
export const SAMPLE = {
  sessionsStarted: 1826,
  analysed: 1314,
  completedAllTopics: 1094,
  cantons: 26,
  languages: 5,
  statementsAnalysed: 538,
  suggestedQuestions: 105,
};

export type SampleGapKey = "dailyAiUse" | "age65plus" | "zurichRegion";

export const SAMPLE_GAPS: {
  key: SampleGapKey;
  sample: number;
  population: number;
}[] = [
  { key: "dailyAiUse", sample: 70.5, population: 17 },
  { key: "age65plus", sample: 9, population: 24 },
  { key: "zurichRegion", sample: 30, population: 18 },
];
