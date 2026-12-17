import Image from "next/image";
import Link from "next/link";
import { diagnostics, emergency, hero, narcoseSteps, practice, reviews, services, surgeon, team } from "@/content";
import { OpenStatus } from "@/components/OpenStatus";
import { Emergency } from "@/components/Emergency";
import { Faq } from "@/components/Faq";
import { HoursTable } from "@/components/HoursTable";
import { SurgeryList } from "@/components/SurgeryList";

function Stars() {
  return (
    <span aria-hidden className="flex gap-0.5 text-mint">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 1.5l2.6 5.5 6 .7-4.4 4.1 1.2 6-5.4-3-5.4 3 1.2-6L1.4 7.7l6-.7z" />
        </svg>
      ))}
    </span>
  );
}

export default function Home() {
  const years = new Date().getFullYear() - practice.since;
  const teamPhotos: Record<string, string> = { "Jan Mulder": "/img/da.jpg" };

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-4 pt-12 pb-16 md:grid-cols-[1.15fr_1fr] md:px-8 md:pt-16 md:pb-24">
        <div className="reveal flex flex-col gap-8">
          <OpenStatus className="w-fit rounded-full bg-sky px-4 py-2 text-sm text-ink-soft" />
          <div className="flex flex-col gap-4">
            <h1 className="display h-hero">{hero.title}</h1>
            <p className="max-w-[52ch] text-lg text-ink-soft">{hero.intro}</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/afspraak" className="btn btn-indigo">
              Afspraak maken
            </Link>
            <a href={practice.phoneHref} className="btn btn-line text-indigo">
              Bel {practice.phone}
            </a>
          </div>
          <p className="text-ink-soft">
            Spoed buiten openingstijden?{" "}
            <a href={emergency.clinicHref} className="font-semibold text-alert underline underline-offset-4">
              Bel {emergency.clinicPhone}
            </a>
          </p>
        </div>

        <div className="reveal relative mx-auto w-full max-w-[440px] [animation-delay:120ms]">
          <div className="overflow-hidden rounded-[32px] bg-mint-soft p-2">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              width={480}
              height={640}
              priority
              sizes="(min-width: 768px) 440px, 100vw"
              className="aspect-[3/4] w-full rounded-[24px] object-cover"
            />
          </div>
          <a
            href={reviews.url}
            className="absolute -bottom-6 left-4 flex max-w-[280px] flex-col gap-2 rounded-2xl bg-white p-4 shadow-[0_12px_40px_-12px_rgb(21_23_58/0.25)] transition-transform hover:scale-[1.02] md:-left-12"
          >
            <span className="flex items-center gap-2">
              <Stars />
              <span className="text-sm font-semibold">
                {reviews.score} op Google
              </span>
            </span>
            <span className="text-sm text-ink-soft">&ldquo;Neemt altijd rustig de tijd en de liefde voor dieren is echt te zien.&rdquo;</span>
          </a>
        </div>
      </section>

      {/* Care */}
      <section id="zorg" className="bg-sky">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-4 py-16 md:px-8 md:py-24">
          <div className="grid gap-4 md:grid-cols-2 md:items-end">
            <h2 className="display h-section max-w-[18ch]">Alles voor uw huisdier onder één dak</h2>
            <p className="text-lg text-ink-soft">
              Al {years} jaar op &apos;t Paadje. Van de jaarlijkse vaccinatie tot een knieoperatie: de meeste zorg krijgt uw dier gewoon in Laren.
            </p>
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <li key={s.title} className="flex flex-col gap-2 rounded-3xl bg-white p-8">
                <span className="text-sm tabular-nums text-indigo">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display text-xl">{s.title}</h3>
                <p className="text-ink-soft">{s.body}</p>
              </li>
            ))}
          </ul>

          <div className="grid items-center gap-8 rounded-3xl bg-white p-2 md:grid-cols-[1fr_1.3fr]">
            <Image
              src="/img/operatie1.jpg"
              alt="Röntgen en narcoseapparatuur in de behandelkamer"
              width={300}
              height={225}
              sizes="(min-width: 768px) 460px, 100vw"
              className="aspect-[4/3] w-full rounded-[16px] object-cover"
            />
            <div className="flex flex-col gap-4 p-6 md:p-8">
              <h3 className="display text-2xl">Onderzoek dat we zelf doen</h3>
              <dl className="grid gap-4 sm:grid-cols-2">
                {diagnostics.map((d) => (
                  <div key={d.title} className="flex flex-col gap-1">
                    <dt className="font-semibold">{d.title}</dt>
                    <dd className="text-sm text-ink-soft">{d.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Surgery */}
      <section id="chirurgie" className="bg-night text-white">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-4 py-16 md:grid-cols-[0.9fr_1.1fr] md:px-8 md:py-24">
          <div className="flex flex-col gap-8">
            <div className="overflow-hidden rounded-[32px] bg-white/10 p-2">
              <Image
                src={surgeon.image}
                alt={surgeon.imageAlt}
                width={549}
                height={661}
                sizes="(min-width: 768px) 480px, 100vw"
                className="aspect-[5/6] w-full rounded-[24px] object-cover"
              />
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h2 className="display h-section">Specialistische chirurgie, gewoon in Laren</h2>
              <p className="text-lg text-white/80">
                {surgeon.name}, {surgeon.role.toLowerCase()}.
              </p>
              {surgeon.body.map((p) => (
                <p key={p} className="text-white/80">
                  {p}
                </p>
              ))}
            </div>
            <SurgeryList />
            <Link href="/afspraak?reden=orthopedisch" className="btn btn-mint w-fit">
              Orthopedisch advies aanvragen
            </Link>
          </div>
        </div>
      </section>

      {/* Anaesthesia */}
      <section className="mx-auto flex max-w-[1200px] flex-col gap-12 px-4 py-16 md:px-8 md:py-24">
        <div className="grid gap-4 md:grid-cols-2 md:items-end">
          <h2 className="display h-section max-w-[16ch]">Zo zorgen we voor uw dier onder narcose</h2>
          <p className="text-lg text-ink-soft">
            Gebitsreiniging, sterilisatie of een tumoroperatie: elke ingreep onder narcose gaat bij ons in dezelfde zes stappen.
          </p>
        </div>
        <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {narcoseSteps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2 border-t-2 border-mint pt-4">
              <span className="display text-xl text-indigo">{i + 1}</span>
              <h3 className="text-lg font-semibold">{s.title}</h3>
              <p className="text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Team */}
      <section id="team" className="bg-mint-soft">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-12 px-4 py-16 md:px-8 md:py-24">
          <h2 className="display h-section">Bekende gezichten</h2>
          <ul className="grid gap-8 md:grid-cols-3">
            {team.map((m) => (
              <li key={m.name} className="flex flex-col gap-4">
                <div className="overflow-hidden rounded-[32px] bg-white p-2">
                  <Image
                    src={teamPhotos[m.name] ?? m.image}
                    alt={m.imageAlt}
                    width={480}
                    height={640}
                    sizes="(min-width: 768px) 360px, 100vw"
                    className="aspect-[4/5] w-full rounded-[24px] object-cover"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="display text-xl">{m.name}</h3>
                  <p className="text-sm text-indigo">{m.role}</p>
                  <p className="text-ink-soft">{m.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto flex max-w-[1200px] flex-col gap-12 px-4 py-16 md:px-8 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="display h-section">Wat baasjes zeggen</h2>
            <p className="flex items-center gap-2 text-ink-soft">
              <Stars /> {reviews.score} uit 5, {reviews.count} reviews op Google
            </p>
          </div>
          <a href={reviews.url} className="btn btn-line text-indigo">
            Alle reviews
          </a>
        </div>
        <ul className="grid gap-4 md:grid-cols-3">
          {reviews.items.map((r) => (
            <li key={r.name} className="flex flex-col justify-between gap-8 rounded-3xl border border-line p-8">
              <blockquote className="text-lg">&ldquo;{r.text}&rdquo;</blockquote>
              <p className="text-sm text-ink-soft">
                <span className="font-semibold text-ink">{r.name}</span> · Google, {r.when}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Practical */}
      <section id="praktisch" className="bg-sky">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-4 py-16 md:grid-cols-2 md:px-8 md:py-24">
          <div className="flex flex-col gap-8">
            <h2 className="display h-section">Praktisch</h2>
            <div className="flex flex-col gap-4 rounded-3xl bg-white p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="display text-xl">Openingstijden</h3>
                <OpenStatus className="text-sm text-ink-soft" />
              </div>
              <HoursTable />
            </div>
            <div className="flex flex-col gap-4 rounded-3xl bg-white p-2">
              <iframe
                title={`Kaart: ${practice.name}, ${practice.street} in Laren`}
                src={practice.mapEmbed}
                loading="lazy"
                className="aspect-[16/10] w-full rounded-[16px] border-0"
              />
              <div className="flex flex-wrap items-center justify-between gap-4 px-6 pb-6">
                <p>
                  <span className="font-semibold">{practice.street}</span>
                  <br />
                  <span className="text-ink-soft">{practice.city}</span>
                </p>
                <a href={practice.routeHref} className="btn btn-indigo">
                  Route plannen
                </a>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <h3 className="display text-2xl">Veelgestelde vragen</h3>
              <Faq />
            </div>
            <Image
              src="/img/pui.jpg"
              alt="De ingang van de praktijk aan 't Paadje, met een hond op de houten deur"
              width={360}
              height={270}
              sizes="(min-width: 768px) 560px, 100vw"
              className="aspect-[4/3] w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      <Emergency />
    </>
  );
}
