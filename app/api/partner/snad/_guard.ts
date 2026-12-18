import type { PartnerClaim } from "@/lib/partner/session";

export async function snadKeyStillActive(claim: PartnerClaim): Promise<boolean> {
  if (!claim.keyId) return false;
  const { isAccessKeyActive } = await import(
    "@/deliberations/swiss-national-ai-dialogue/server/access-keys"
  );
  return isAccessKeyActive(claim.keyId);
}
