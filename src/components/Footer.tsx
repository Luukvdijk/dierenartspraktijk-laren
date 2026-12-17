import Link from "next/link";
import { emergency, practice, usefulLinks } from "@/content";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-16 md:grid-cols-3 md:px-8">
        <div className="flex flex-col gap-4">
          <Logo light />
          <p className="text-white/70">
            {practice.street}
            <br />
            {practice.city}
          </p>
          <p className="flex flex-col gap-1">
            <a href={practice.phoneHref} className="hover:text-mint">
              {practice.phone}
            </a>
            <a href={`mailto:${practice.email}`} className="hover:text-mint">
              {practice.email}
            </a>
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="font-semibold">Spoed buiten openingstijden</h2>
          <p className="text-white/70">
            {emergency.clinic}
            <br />
            <a href={emergency.clinicHref} className="text-white hover:text-mint">
              {emergency.clinicPhone}
            </a>
          </p>
          <p className="text-white/70">
            {emergency.alt} {emergency.altPlace}
            <br />
            <a href={emergency.altHref} className="text-white hover:text-mint">
              {emergency.altPhone}
            </a>
          </p>
        </div>
        <details className="group flex flex-col gap-4">
          <summary className="cursor-pointer list-none font-semibold">
            Nuttige adressen <span className="text-white/60 group-open:hidden">(toon)</span>
          </summary>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {usefulLinks.map((l) => (
              <li key={l.name} className="flex justify-between gap-4">
                <span className="text-white/70">{l.name}</span>
                <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="shrink-0 tabular-nums hover:text-mint">
                  {l.phone}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-between gap-4 px-4 py-6 text-sm text-white/60 md:px-8">
          <span>© {new Date().getFullYear()} {practice.name}</span>
          <span>
            Concept door <Link href="https://www.luukvandijk.com" className="underline underline-offset-4 hover:text-white">Luuk van Dijk</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
