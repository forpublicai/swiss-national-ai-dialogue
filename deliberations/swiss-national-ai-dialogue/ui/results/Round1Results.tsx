"use client";

import { ArrowUpRight, Mail } from "lucide-react";
import { motion } from "motion/react";
import type { ReactNode } from "react";

import { useSwissLocale } from "../../i18n";
import { RESULTS_COPY } from "../../results-strings";
import { CONTACT_EMAIL, PAPER_URL } from "../../results/round-1";
import { CommonGroundChart, SharedGoalsChart } from "./ResultsCharts";

const REVEAL = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-64px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
};

function Finding({
  index,
  title,
  summary,
  chart,
}: {
  index: number;
  title: string;
  summary: string;
  chart: ReactNode;
}) {
  return (
    <motion.div
      {...REVEAL}
      className="border-border grid gap-6 border-t pt-10 lg:grid-cols-[5fr_7fr] lg:gap-14 lg:pt-14"
    >
      <div className="flex flex-col gap-4">
        <span className="font-display text-primary text-base font-semibold">
          {String(index).padStart(2, "0")}
        </span>
        <h3 className="font-display text-foreground text-balance text-[clamp(1.5rem,3.2vw,2.25rem)] font-bold leading-[1.1] tracking-[-0.02em]">
          {title}
        </h3>
        <p className="text-foreground/75 text-base leading-relaxed">
          {summary}
        </p>
      </div>
      {chart}
    </motion.div>
  );
}

export function Round1Results() {
  const copy = RESULTS_COPY[useSwissLocale()];
  return (
    <section
      id="results"
      className="bg-background border-border w-full border-t"
    >
      <div className="mx-auto flex w-full max-w-[600px] flex-col gap-12 px-4 py-16 lg:max-w-[1280px] lg:gap-14 lg:px-8 lg:py-24">
        <motion.div {...REVEAL} className="flex flex-col items-start gap-4">
          <p className="text-muted-foreground flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em]">
            <span aria-hidden className="bg-primary size-2 shrink-0" />
            {copy.eyebrow}
          </p>
          <h2 className="font-display text-foreground max-w-[22ch] text-balance text-[clamp(1.875rem,4.5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.02em]">
            {copy.title}
          </h2>
          <p className="text-muted-foreground max-w-[60ch] text-sm leading-relaxed lg:text-base">
            {copy.caveat}
          </p>
        </motion.div>

        <Finding
          index={1}
          title={copy.commonGround.title}
          summary={copy.commonGround.summary}
          chart={<CommonGroundChart copy={copy} />}
        />
        <Finding
          index={2}
          title={copy.sharedGoals.title}
          summary={copy.sharedGoals.summary}
          chart={<SharedGoalsChart copy={copy} />}
        />

        <motion.div
          {...REVEAL}
          className="border-border flex flex-col items-start gap-5 border-t pt-10 lg:pt-14"
        >
          <p className="text-foreground/75 max-w-[64ch] text-base leading-relaxed">
            {copy.round2}
          </p>
          <div className="flex flex-wrap gap-3">
            <a
              href={PAPER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-base font-bold transition-colors hover:bg-[var(--button-primary-hover-bg)]"
            >
              {copy.readPaper}
              <ArrowUpRight className="size-5" aria-hidden />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}?subject=Swiss%20National%20AI%20Dialogue`}
              className="border-foreground text-foreground hover:bg-foreground hover:text-background inline-flex items-center gap-2 rounded-lg border-2 px-6 py-3 text-base font-bold transition-colors"
            >
              <Mail className="size-5" aria-hidden />
              {copy.contact}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
