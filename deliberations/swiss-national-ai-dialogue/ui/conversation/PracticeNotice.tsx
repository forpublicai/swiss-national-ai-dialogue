"use client";

import { Info } from "lucide-react";

import { useSwissLocale } from "../../i18n";
import { RESULTS_COPY } from "../../results-strings";

export function PracticeNotice({ onResults }: { onResults: () => void }) {
  const copy = RESULTS_COPY[useSwissLocale()].practice;
  return (
    <div
      role="note"
      data-testid="practice-notice"
      className="mx-auto mt-2 flex w-full max-w-[600px] items-start gap-2 px-4 text-xs leading-snug lg:max-w-[1280px] lg:px-8"
    >
      <Info className="text-primary mt-px size-3.5 shrink-0" aria-hidden />
      <p className="text-foreground/80">
        {copy.notice}{" "}
        <button
          type="button"
          onClick={onResults}
          className="text-foreground font-semibold underline underline-offset-2"
        >
          {copy.seeResults}
        </button>
      </p>
    </div>
  );
}
