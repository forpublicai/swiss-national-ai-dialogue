"use client";

import { useEffect } from "react";

const BUILD_ID = process.env.NEXT_PUBLIC_DEPLOYMENT_ID;

const MIN_CHECK_GAP_MS = 60_000;
const POLL_MS = 15 * 60_000;
const LONG_ABSENCE_MS = 30 * 60_000;

function isInterviewActive(): boolean {
  if (new URLSearchParams(window.location.search).has("q")) return true;
  const el = document.activeElement;
  if (!el) return false;
  return (
    el.tagName === "TEXTAREA" ||
    el.tagName === "INPUT" ||
    (el as HTMLElement).isContentEditable
  );
}

export function VersionRefresher() {
  useEffect(() => {
    if (!BUILD_ID) return;

    let lastCheck = 0;
    let hiddenAt = 0;

    const check = async (longAbsence: boolean) => {
      const now = Date.now();
      if (now - lastCheck < MIN_CHECK_GAP_MS) return;
      lastCheck = now;
      try {
        const res = await fetch("/api/version", { cache: "no-store" });
        if (!res.ok) return;
        const { id } = (await res.json()) as { id: string | null };
        if (!id || id === BUILD_ID) return;
        if (longAbsence || !isInterviewActive()) window.location.reload();
      } catch {
        // Offline / parse error / server hiccup — never surfaced, retried later.
      }
    };

    const wasLongAbsence = () =>
      hiddenAt > 0 && Date.now() - hiddenAt > LONG_ABSENCE_MS;

    const onVisibility = () => {
      if (document.visibilityState !== "visible") {
        hiddenAt = Date.now();
        return;
      }
      void check(wasLongAbsence());
    };

    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) void check(wasLongAbsence());
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("pageshow", onPageShow);
    const poll = window.setInterval(() => {
      if (document.visibilityState === "visible") void check(false);
    }, POLL_MS);

    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pageshow", onPageShow);
      window.clearInterval(poll);
    };
  }, []);

  return null;
}
