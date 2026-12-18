import { getMapQuotes } from "./server/contributions";
import {
  hydrateOwnedSession,
  loadOnboardingCopy,
  loadSnadCantonCounts,
  loadSnadParticipantCount,
} from "./server/sessions";
import { ROUND_1_CANTON_COUNTS, ROUND_1_QUOTES } from "./results/round-1-wall";
import { SnadRoot } from "./ui/SnadRoot";

const ROUND_1_TOTAL = ROUND_1_CANTON_COUNTS.reduce(
  (sum, { count }) => sum + count,
  0,
);

function withRound1(live: { canton: string; count: number }[]) {
  const counts = new Map(
    ROUND_1_CANTON_COUNTS.map(({ canton, count }) => [canton, count]),
  );
  live.forEach(({ canton, count }) =>
    counts.set(canton, (counts.get(canton) ?? 0) + count),
  );
  return [...counts].map(([canton, count]) => ({ canton, count }));
}

const displayOr = <T,>(load: Promise<T>, fallback: T): Promise<T> =>
  load.catch((error: unknown) => {
    console.error("[snad] landing display data failed, degrading", error);
    return fallback;
  });

export async function SnadPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const [
    { view },
    initialSession,
    participantCount,
    cantonCounts,
    quotes,
    onboarding,
  ] = await Promise.all([
    searchParams,
    hydrateOwnedSession(),
    displayOr(loadSnadParticipantCount(), 0),
    displayOr(loadSnadCantonCounts(), []),
    displayOr(getMapQuotes(), []),
    loadOnboardingCopy(),
  ]);
  const initialView =
    view === "dialogue" &&
    initialSession !== null &&
    initialSession.status !== "completed"
      ? ("dialogue" as const)
      : ("landing" as const);
  return (
    <SnadRoot
      initialView={initialView}
      initialSession={initialSession}
      participantCount={ROUND_1_TOTAL + participantCount}
      cantonCounts={withRound1(cantonCounts)}
      quotes={[...quotes, ...ROUND_1_QUOTES]}
      onboarding={onboarding}
    />
  );
}
