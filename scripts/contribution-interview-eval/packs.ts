import {
  closingEditSystemPrompt,
  closingReplySystemPrompt,
  directorNote,
  editTranscriptTurn,
  otherEditSystemPrompt,
  otherReplySystemPrompt,
} from "@/deliberations/swiss-national-ai-dialogue/interviewer-prompts";
import { LANGUAGE_NAME } from "@/deliberations/swiss-national-ai-dialogue/server/constants";
import type { SnadChatTurn } from "@/deliberations/swiss-national-ai-dialogue/types";

import type { Scenario } from "./fixtures";

export type TurnContext = {
  scenario: Scenario;
  messages: SnadChatTurn[];
  // The contribution before this turn's capture pass.
  currentDraft: string | null;
  // The contribution after it, and whether it moved.
  nextDraft: string | null;
  changedThisTurn: boolean;
};

export type PromptPack = {
  name: string;
  editSystem(context: TurnContext): string;
  editUser(context: TurnContext): string;
  replySystem(context: TurnContext): string;
  director(context: TurnContext): string;
};

const noun = (scenario: Scenario) =>
  scenario.mode === "other" ? ("answer" as const) : ("quote" as const);

const replyState = (context: TurnContext) => ({
  draft: context.nextDraft,
  changedThisTurn: context.changedThisTurn,
  messages: context.messages,
});

export const production: PromptPack = {
  name: "production",
  editSystem: ({ scenario, currentDraft }) =>
    scenario.mode === "other"
      ? otherEditSystemPrompt({
          locale: scenario.locale,
          question: scenario.question,
          options: scenario.options,
          currentAnswer: currentDraft,
        })
      : closingEditSystemPrompt({ locale: scenario.locale, currentDraft }),
  editUser: ({ scenario, messages }) =>
    editTranscriptTurn({
      messages,
      language: LANGUAGE_NAME[scenario.locale],
      noun: noun(scenario),
    }),
  replySystem: ({ scenario }) =>
    scenario.mode === "other"
      ? otherReplySystemPrompt({
          locale: scenario.locale,
          question: scenario.question,
          options: scenario.options,
        })
      : closingReplySystemPrompt({
          locale: scenario.locale,
          canton: scenario.canton,
          question: scenario.question,
        }),
  director: (context) =>
    directorNote(
      replyState(context),
      noun(context.scenario),
      context.scenario.question,
    ),
};

export const candidate: PromptPack = {
  ...production,
  name: "candidate",
};

export const PACKS: PromptPack[] = [production, candidate];
