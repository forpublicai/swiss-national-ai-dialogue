import { NextResponse } from "next/server";

import { verifyPartnerSession } from "./auth";
import type { PartnerClaim } from "./session";

export function withPartnerSession<Args extends unknown[]>(
  slug: string,
  handler: (...args: Args) => Promise<Response>,
  revalidate?: (claim: PartnerClaim) => Promise<boolean>,
): (...args: Args) => Promise<Response> {
  return async (...args: Args) => {
    const claim = await verifyPartnerSession();
    if (!claim || claim.slug !== slug) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    if (revalidate && !(await revalidate(claim))) {
      return NextResponse.json({ error: "unauthorized" }, { status: 401 });
    }
    return handler(...args);
  };
}
