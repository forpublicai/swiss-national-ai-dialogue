"use client";

import { useEffect, useState } from "react";

import { SnadDialogue } from "./conversation/SnadDialogue";
import { SwissDevPanel } from "./landing/SwissDevPanel";
import { SnadResults } from "./results/SnadResults";
import type { SnadOnboarding, SnadSessionPayload } from "../types";

const VIEW_PARAM = "view";
const DIALOGUE_VIEW = "dialogue";

function urlWithDialogueView(on: boolean): string {
  const url = new URL(window.location.href);
  if (on) url.searchParams.set(VIEW_PARAM, DIALOGUE_VIEW);
  else url.searchParams.delete(VIEW_PARAM);
  return url.toString();
}

function locationWantsDialogue(): boolean {
  return (
    new URLSearchParams(window.location.search).get(VIEW_PARAM) ===
    DIALOGUE_VIEW
  );
}

export function SnadRoot({
  initialView,
  initialSession,
  practice,
  onboarding,
}: {
  initialView: "landing" | "dialogue";
  initialSession: SnadSessionPayload | null;
  practice: boolean;
  onboarding: SnadOnboarding;
}) {
  const [view, setView] = useState<"landing" | "dialogue">(initialView);
  const showLanding = view === "landing";

  const enterDialogue = () => {
    window.history.pushState(
      window.history.state,
      "",
      urlWithDialogueView(true),
    );
    setView("dialogue");
  };
  const goHome = () => {
    window.history.pushState(
      window.history.state,
      "",
      urlWithDialogueView(false),
    );
    setView("landing");
  };

  useEffect(() => {
    if (locationWantsDialogue()) {
      if (initialSession !== null && initialSession.status !== "completed") {
        setView("dialogue");
      } else {
        window.history.replaceState(
          window.history.state,
          "",
          urlWithDialogueView(false),
        );
      }
    }
    const onPopState = () => {
      setView(locationWantsDialogue() ? "dialogue" : "landing");
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [initialSession]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <>
      <main className={showLanding ? undefined : "hidden"}>
        <SnadResults onEnter={enterDialogue} />
      </main>
      <div className={showLanding ? "hidden" : "contents"}>
        <SnadDialogue
          initialSession={initialSession}
          practice={practice}
          onboarding={onboarding}
          active={!showLanding}
          onHome={goHome}
        />
      </div>
      {process.env.NODE_ENV !== "production" && <SwissDevPanel />}
    </>
  );
}
