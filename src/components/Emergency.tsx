"use client";

import { emergency, practice } from "@/content";
import { useStatus } from "./OpenStatus";

// Shows the right number first: the practice while the phone is answered, the emergency clinic otherwise.
export function Emergency() {
  const s = useStatus();
  const practiceFirst = s ? s.state !== "closed" : true;

  const practiceCard = (
    <a
      href={practice.phoneHref}
      className="group flex flex-col gap-2 rounded-2xl bg-white p-6 text-ink transition-transform hover:scale-[1.02]"
    >
      <span className="text-sm text-ink-soft">Tijdens openingstijden, werkdagen 8:30 tot 18:00</span>
      <span className="display text-2xl">{practice.phone}</span>
      <span className="text-ink-soft">{practice.name}</span>
    </a>
  );
  const clinicCard = (
    <a
      href={emergency.clinicHref}
      className="flex flex-col gap-2 rounded-2xl bg-white p-6 text-ink transition-transform hover:scale-[1.02]"
    >
      <span className="text-sm text-ink-soft">Avond, nacht en weekend</span>
      <span className="display text-2xl">{emergency.clinicPhone}</span>
      <span className="text-ink-soft">
        {emergency.clinic}, {emergency.clinicPlace}
      </span>
    </a>
  );

  return (
    <section id="spoed" className="bg-alert text-white">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-16 md:grid-cols-[1fr_1.4fr] md:px-8">
        <div className="flex flex-col gap-4">
          <h2 className="display h-section">Spoed met uw dier?</h2>
          <p className="max-w-[44ch] text-lg text-white/90">
            Bel eerst, dan weten wij dat u eraan komt. {practiceFirst ? "Nu belt u ons direct." : "De praktijk is nu dicht: bel de spoedkliniek."}
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {practiceFirst ? (
            <>
              {practiceCard}
              {clinicCard}
            </>
          ) : (
            <>
              {clinicCard}
              {practiceCard}
            </>
          )}
          <p className="text-white/90 sm:col-span-2">
            Of buiten openingstijden de {emergency.alt} in {emergency.altPlace}:{" "}
            <a href={emergency.altHref} className="font-semibold underline underline-offset-4">
              {emergency.altPhone}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
