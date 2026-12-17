import type { Metadata } from "next";
import { emergency, practice } from "@/content";
import { AppointmentForm } from "@/components/AppointmentForm";
import { HoursTable } from "@/components/HoursTable";

export const metadata: Metadata = {
  title: "Afspraak maken",
  description: "Vraag online een afspraak aan bij Dierenartspraktijk Laren. We bellen u binnen een werkdag terug.",
};

export default async function Afspraak({ searchParams }: { searchParams: Promise<{ reden?: string }> }) {
  const { reden } = await searchParams;
  const defaultReason = reden === "orthopedisch" ? "Orthopedisch advies bij Franc Viehoff" : reden === "recept" ? "Herhaalrecept" : "";
  return (
    <section className="mx-auto grid max-w-[1200px] gap-12 px-4 py-12 md:grid-cols-[1.4fr_1fr] md:px-8 md:py-16">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <h1 className="display h-section">Afspraak maken</h1>
          <p className="max-w-[52ch] text-lg text-ink-soft">
            Vul in waarvoor u komt, dan bellen we u binnen een werkdag terug om een tijd af te spreken. Liever direct bellen? Dat kan op werkdagen vanaf
            8:30 uur.
          </p>
        </div>
        <AppointmentForm defaultReason={defaultReason} />
      </div>
      <aside className="flex flex-col gap-8">
        <div className="flex flex-col gap-2 rounded-3xl bg-alert p-8 text-white">
          <h2 className="display text-xl">Is het spoed?</h2>
          <p className="text-white/90">Wacht dan niet op een terugbelverzoek.</p>
          <a href={practice.phoneHref} className="text-lg font-semibold underline underline-offset-4">
            Overdag: {practice.phone}
          </a>
          <a href={emergency.clinicHref} className="text-lg font-semibold underline underline-offset-4">
            Buiten openingstijden: {emergency.clinicPhone}
          </a>
        </div>
        <div className="flex flex-col gap-4 rounded-3xl bg-sky p-8">
          <h2 className="display text-xl">Openingstijden</h2>
          <HoursTable />
        </div>
      </aside>
    </section>
  );
}
