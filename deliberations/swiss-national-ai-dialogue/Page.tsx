import {
  hydrateOwnedSession,
  isPracticeMode,
  loadOnboardingCopy,
} from "./server/sessions";
import { SnadRoot } from "./ui/SnadRoot";

export async function SnadPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string }>;
}) {
  const [{ view }, initialSession, onboarding] = await Promise.all([
    searchParams,
    hydrateOwnedSession(),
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
      practice={isPracticeMode()}
      onboarding={onboarding}
    />
  );
}
