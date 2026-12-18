"use client";

import { useEffect } from "react";

import { initializeAmplitude } from "@/lib/analytics/amplitude";
import {
  canWeTrackAnalytics,
  hasConsentDecision,
  onConsentChange,
} from "@/lib/analytics/cookies";

export function AmplitudeProvider() {
  useEffect(() => {
    const consentRequired =
      typeof document !== "undefined" &&
      document.querySelector('[data-cookie-consent="required"]') !== null;

    if (!consentRequired) {
      initializeAmplitude();
      return;
    }

    const initIfAllowed = () => {
      if (hasConsentDecision() && canWeTrackAnalytics()) initializeAmplitude();
    };
    initIfAllowed();
    return onConsentChange(initIfAllowed);
  }, []);
  return null;
}
