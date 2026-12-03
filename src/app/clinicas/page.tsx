import { requireUser } from "@/lib/auth/session";
import { AppShell } from "@/components/app-shell";
import { ClinicExperienceDemo } from "@/components/clinic-experience-demo";

export const dynamic = "force-dynamic";

export default async function ClinicExperiencePage() {
  const user = await requireUser();

  return (
    <AppShell user={user} active="/clinicas">
      <ClinicExperienceDemo />
    </AppShell>
  );
}
