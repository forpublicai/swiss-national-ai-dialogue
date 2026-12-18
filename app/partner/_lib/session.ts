import { notFound, redirect } from "next/navigation";

import { requirePartnerSession, verifyPartnerSession } from "@/lib/partner/auth";
import type { PartnerClaim } from "@/lib/partner/session";

const SNAD_SLUG = "swiss-national-ai-dialogue";

async function keyStillActive(claim: PartnerClaim): Promise<boolean> {
  if (!claim.keyId) return false;
  const { isAccessKeyActive } = await import(
    "@/deliberations/swiss-national-ai-dialogue/server/access-keys"
  );
  return isAccessKeyActive(claim.keyId);
}

export async function requireActivePartnerSession(): Promise<PartnerClaim> {
  const claim = await requirePartnerSession();
  if (claim.slug !== SNAD_SLUG) notFound();
  if (!(await keyStillActive(claim))) redirect("/partner/login");
  return claim;
}

export async function hasActivePartnerSession(): Promise<boolean> {
  const claim = await verifyPartnerSession();
  if (!claim || claim.slug !== SNAD_SLUG) return false;
  return keyStillActive(claim);
}
