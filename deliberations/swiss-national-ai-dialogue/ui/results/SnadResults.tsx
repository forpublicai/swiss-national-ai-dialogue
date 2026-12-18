"use client";

import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/components/ui";

import { fill, useSwissLocale } from "../../i18n";
import { RESULTS_COPY, type ResultsCopy } from "../../results-strings";
import {
  CONTACT_EMAIL,
  DISAGREEMENT,
  PAPER_URL,
  SAMPLE,
} from "../../results/round-1";
import {
  ROUND_1_CANTON_COUNTS,
  ROUND_1_QUOTES,
} from "../../results/round-1-wall";
import { SwissQuoteMap } from "../canton/SwissQuoteMap";
import { SwissFlag } from "../landing/SwissFlag";
import { SwissFooter } from "../landing/SwissFooter";
import { SwissLanguageToggle } from "../landing/SwissLanguageToggle";
import { SwissWordmark } from "../landing/SwissWordmark";
import {
  AgreementChart,
  DifferencesChart,
  HeroBars,
  SampleGapChart,
  SharedGoalsChart,
} from "./ResultsCharts";

const COLUMN = "mx-auto w-full max-w-[600px] px-4 lg:max-w-[1280px] lg:px-8";

const REVEAL = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-64px" },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
};

const FINDINGS = [
  { id: "agreement", key: "agreement" },
  { id: "shared-goals", key: "sharedGoals" },
  { id: "differences", key: "differences" },
  { id: "disagreement", key: "disagreement" },
] as const;

const FINDING_QUOTES: Record<(typeof FINDINGS)[number]["key"], string> = {
  agreement:
    "I hope that it will provide strategic independence from the US while staying ecologically sustainable.",
  sharedGoals:
    "to have a reliable tool, as powerful as the main ones from today but with all the privacy and data protection from Switzerland",
  differences: "J'espère que l IA ne restera qu un outil",
  disagreement:
    "I hope that we can strike the right balance between usefulness and regulation of the AI for our citizens.",
};

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-muted-foreground flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em]">
      <span aria-hidden className="bg-primary size-2 shrink-0" />
      {children}
    </p>
  );
}

function PaperLink({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <a
      href={PAPER_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "bg-primary text-primary-foreground focus-visible:ring-ring inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-base font-bold transition-colors hover:bg-[var(--button-primary-hover-bg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        className,
      )}
    >
      {label}
      <ArrowUpRight className="size-5" aria-hidden />
    </a>
  );
}

function TryButton({
  label,
  onEnter,
  size = "lg",
  testId,
}: {
  label: string;
  onEnter: () => void;
  size?: "sm" | "lg";
  testId?: string;
}) {
  return (
    <button
      type="button"
      data-testid={testId}
      onClick={onEnter}
      className={cn(
        "border-foreground text-foreground hover:bg-foreground hover:text-background focus-visible:ring-ring group inline-flex items-center gap-2 rounded-lg border-2 font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        size === "lg" ? "px-6 py-3 text-base" : "px-3.5 py-1.5 text-sm",
      )}
    >
      {label}
      <ArrowRight
        className="size-4 transition-transform group-hover:translate-x-0.5"
        aria-hidden
      />
    </button>
  );
}

function Quote({
  text,
  canton,
  copy,
}: {
  text: string;
  canton: string;
  copy: ResultsCopy;
}) {
  return (
    <blockquote className="border-primary flex flex-col gap-2 border-l-4 pl-4">
      <p className="text-secondary text-lg font-medium leading-snug lg:text-xl">
        “{text}”
      </p>
      <footer className="text-muted-foreground text-xs font-semibold">
        {fill(copy.quoteBy, { canton })}
      </footer>
    </blockquote>
  );
}

function quoteFor(text: string) {
  return ROUND_1_QUOTES.find((quote) => quote.text === text)!;
}

function FindingSection({
  index,
  id,
  title,
  body,
  quote,
  chart,
  copy,
}: {
  index: number;
  id: string;
  title: string;
  body: string;
  quote: string;
  chart: ReactNode;
  copy: ResultsCopy;
}) {
  const { text, canton } = quoteFor(quote);
  return (
    <section id={id} className="border-border scroll-mt-6 border-t">
      <motion.div
        {...REVEAL}
        className={cn(
          COLUMN,
          "grid gap-8 py-14 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-20",
        )}
      >
        <div className="flex flex-col gap-5">
          <span className="font-display text-primary text-base font-semibold">
            {String(index).padStart(2, "0")}
          </span>
          <h2 className="font-display text-foreground text-balance text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.02em]">
            {title}
          </h2>
          <p className="text-foreground/75 text-base leading-relaxed">{body}</p>
          <Quote text={text} canton={canton ?? ""} copy={copy} />
        </div>
        {chart}
      </motion.div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="border-border flex flex-col gap-1 border-t pt-3">
      <span className="font-display text-foreground text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-none">
        {value}
      </span>
      <span className="text-muted-foreground text-sm leading-snug">
        {label}
      </span>
    </div>
  );
}

const number = (value: number) => value.toLocaleString("de-CH");

export function SnadResults({ onEnter }: { onEnter: () => void }) {
  const copy = RESULTS_COPY[useSwissLocale()];

  return (
    <MotionConfig reducedMotion="user">
      <header className="bg-background w-full py-3">
        <div className={cn(COLUMN, "flex items-center justify-between gap-3")}>
          <a href="/" className="flex items-center gap-2.5 rounded-md">
            <SwissFlag className="size-8 shrink-0" />
            <SwissWordmark />
          </a>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <TryButton
                label={copy.nav.tryDialogue}
                onEnter={onEnter}
                size="sm"
              />
            </div>
            <SwissLanguageToggle />
          </div>
        </div>
      </header>

      <section className="bg-background w-full">
        <div
          className={cn(
            COLUMN,
            "grid items-center gap-10 pb-16 pt-10 lg:grid-cols-[7fr_5fr] lg:gap-14 lg:pb-24 lg:pt-16",
          )}
        >
          <div className="flex flex-col items-start gap-6">
            <Eyebrow>{copy.hero.kicker}</Eyebrow>
            <h1 className="font-display text-foreground text-balance text-[clamp(2.25rem,6vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              {copy.hero.title}
            </h1>
            <p className="text-foreground/75 max-w-[52ch] text-base leading-relaxed lg:text-lg">
              {copy.hero.lead}
            </p>
            <div className="flex flex-wrap gap-3">
              <PaperLink label={copy.hero.readPaper} />
              <TryButton
                label={copy.hero.tryDialogue}
                onEnter={onEnter}
                testId="landing-cta"
              />
            </div>
          </div>
          <HeroBars
            copy={copy}
            keys={["swissGovernance", "keepBuilding", "cantonAnswers"]}
          />
        </div>
      </section>

      <section className="bg-card border-border w-full border-t">
        <motion.div
          {...REVEAL}
          className={cn(COLUMN, "flex flex-col gap-8 py-14 lg:py-20")}
        >
          <h2 className="font-display text-foreground text-[clamp(1.75rem,4vw,2.75rem)] font-bold tracking-[-0.02em]">
            {copy.findings.heading}
          </h2>
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {FINDINGS.map((finding, index) => (
              <li
                key={finding.id}
                className="border-foreground/80 flex flex-col gap-3 border-t-2 pt-4"
              >
                <span className="font-display text-primary text-3xl font-bold">
                  {index + 1}
                </span>
                <p className="text-foreground text-base font-bold leading-snug">
                  {copy.findings[finding.key].title}
                </p>
                <p className="text-foreground/75 text-sm leading-relaxed">
                  {copy.findings[finding.key].summary}
                </p>
                <a
                  href={`#${finding.id}`}
                  className="text-secondary mt-auto text-sm font-semibold underline underline-offset-4"
                >
                  {copy.findings.seeMore}
                </a>
              </li>
            ))}
          </ol>
        </motion.div>
      </section>

      <FindingSection
        index={1}
        id="agreement"
        title={copy.findings.agreement.title}
        body={copy.agreement.body}
        quote={FINDING_QUOTES.agreement}
        chart={<AgreementChart copy={copy} />}
        copy={copy}
      />
      <FindingSection
        index={2}
        id="shared-goals"
        title={copy.findings.sharedGoals.title}
        body={copy.sharedGoals.body}
        quote={FINDING_QUOTES.sharedGoals}
        chart={<SharedGoalsChart copy={copy} />}
        copy={copy}
      />
      <FindingSection
        index={3}
        id="differences"
        title={copy.findings.differences.title}
        body={copy.differences.body}
        quote={FINDING_QUOTES.differences}
        chart={<DifferencesChart copy={copy} />}
        copy={copy}
      />
      <FindingSection
        index={4}
        id="disagreement"
        title={copy.findings.disagreement.title}
        body={copy.disagreement.body}
        quote={FINDING_QUOTES.disagreement}
        chart={
          <div className="grid content-center gap-6 sm:grid-cols-3 lg:grid-cols-1">
            <Stat
              value={`${DISAGREEMENT.medianDisagreement}%`}
              label={copy.disagreement.median}
            />
            <Stat
              value={`${DISAGREEMENT.betweenGroupShare}%`}
              label={copy.disagreement.between}
            />
            <Stat
              value={`${DISAGREEMENT.chanceShare}%`}
              label={copy.disagreement.chance}
            />
          </div>
        }
        copy={copy}
      />

      <section className="bg-background border-border relative w-full overflow-hidden border-t">
        <motion.div
          {...REVEAL}
          className={cn(COLUMN, "flex flex-col gap-4 pt-14 lg:pt-20")}
        >
          <Eyebrow>{copy.voices.eyebrow}</Eyebrow>
          <h2 className="font-display text-foreground max-w-[22ch] text-balance text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.02em]">
            {copy.voices.title}
          </h2>
          <p className="text-foreground/75 max-w-[68ch] text-base leading-relaxed">
            {copy.voices.body}
          </p>
        </motion.div>
        <div className={cn(COLUMN, "flex flex-col gap-4 pb-14 pt-8 lg:pb-20")}>
          <SwissQuoteMap
            cantonCounts={ROUND_1_CANTON_COUNTS}
            quotes={ROUND_1_QUOTES}
          />
          <p className="text-muted-foreground max-w-[68ch] text-xs leading-relaxed">
            {copy.voices.mapNote}
          </p>
        </div>
      </section>

      <section className="bg-card border-border w-full border-t">
        <motion.div
          {...REVEAL}
          className={cn(
            COLUMN,
            "grid gap-10 py-14 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:py-20",
          )}
        >
          <div className="flex flex-col gap-6">
            <Eyebrow>{copy.sample.eyebrow}</Eyebrow>
            <h2 className="font-display text-foreground text-balance text-[clamp(1.75rem,3.6vw,2.5rem)] font-bold leading-[1.08] tracking-[-0.02em]">
              {copy.sample.title}
            </h2>
            <div className="grid grid-cols-2 gap-5">
              <Stat
                value={number(SAMPLE.sessionsStarted)}
                label={copy.sample.started}
              />
              <Stat
                value={number(SAMPLE.analysed)}
                label={copy.sample.analysed}
              />
              <Stat
                value={number(SAMPLE.completedAllTopics)}
                label={copy.sample.completed}
              />
              <Stat
                value={`${SAMPLE.cantons} · ${SAMPLE.languages}`}
                label={`${copy.sample.cantons} · ${copy.sample.languages}`}
              />
            </div>
            <p className="border-primary bg-primary/5 text-foreground rounded-md border-l-4 p-4 text-sm leading-relaxed">
              {copy.sample.caveat}
            </p>
          </div>
          <SampleGapChart copy={copy} />
        </motion.div>
      </section>

      <section className="bg-foreground text-background w-full">
        <motion.div
          {...REVEAL}
          className={cn(
            COLUMN,
            "grid gap-12 py-16 lg:grid-cols-2 lg:gap-16 lg:py-24",
          )}
        >
          <div className="flex flex-col items-start gap-5">
            <p className="text-background/70 flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em]">
              <span aria-hidden className="bg-primary size-2 shrink-0" />
              {copy.round2.eyebrow}
            </p>
            <h2 className="font-display text-balance text-[clamp(1.75rem,4vw,3rem)] font-bold leading-[1.06] tracking-[-0.02em]">
              {copy.round2.title}
            </h2>
            <p className="text-background/80 max-w-[56ch] text-base leading-relaxed">
              {copy.round2.body}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Swiss%20National%20AI%20Dialogue`}
                className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-base font-bold transition-colors hover:bg-[var(--button-primary-hover-bg)]"
              >
                <Mail className="size-5" aria-hidden />
                {copy.round2.contact}
              </a>
              <a
                href={PAPER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="border-background/60 hover:bg-background hover:text-foreground inline-flex items-center gap-2 rounded-lg border-2 px-6 py-3 text-base font-bold transition-colors"
              >
                {copy.hero.readPaper}
                <ArrowUpRight className="size-5" aria-hidden />
              </a>
            </div>
          </div>
          <div className="border-background/20 flex flex-col items-start gap-5 border-t pt-10 lg:border-l lg:border-t-0 lg:pl-16 lg:pt-0">
            <h3 className="font-display text-2xl font-bold">
              {copy.round2.tryTitle}
            </h3>
            <p className="text-background/80 max-w-[52ch] text-base leading-relaxed">
              {copy.round2.tryBody}
            </p>
            <button
              type="button"
              onClick={onEnter}
              className="bg-background text-foreground group inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-base font-bold"
            >
              {copy.hero.tryDialogue}
              <ArrowRight
                className="size-5 transition-transform group-hover:translate-x-0.5"
                aria-hidden
              />
            </button>
          </div>
        </motion.div>
      </section>

      <SwissFooter name="Swiss National AI Dialogue" />
    </MotionConfig>
  );
}
