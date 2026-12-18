import { requireActivePartnerSession } from "../_lib/session";
import { SignOutButton } from "../_components/SignOutButton";

export const dynamic = "force-dynamic";

export default async function PartnerDashboardPage() {
  await requireActivePartnerSession();
  const { SnadDashboard } = await import(
    "@/deliberations/swiss-national-ai-dialogue/admin/Dashboard"
  );
  return (
    <main className="mx-auto max-w-[1400px] p-8">
      <div className="mb-2 flex justify-end">
        <SignOutButton />
      </div>
      <SnadDashboard surface="partner" />
    </main>
  );
}
