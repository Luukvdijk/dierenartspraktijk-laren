import Link from "next/link";
import { practice } from "@/content";
import { Logo } from "./Logo";

const nav = [
  { href: "/#zorg", label: "Zorg" },
  { href: "/#chirurgie", label: "Chirurgie" },
  { href: "/#team", label: "Team" },
  { href: "/#praktisch", label: "Praktisch" },
  { href: "/#spoed", label: "Spoed" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-8 px-4 md:px-8">
        <Link href="/" aria-label={`${practice.name}, naar de homepage`} className="shrink-0">
          <Logo />
        </Link>
        <nav aria-label="Hoofdmenu" className="hidden items-center gap-8 lg:flex">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`transition-colors ${n.label === "Spoed" ? "font-semibold text-alert hover:text-ink" : "text-ink-soft hover:text-ink"}`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <a href={practice.phoneHref} className="hidden text-ink-soft hover:text-ink md:inline">
            {practice.phone}
          </a>
          <Link href="/afspraak" className="btn btn-indigo hidden !min-h-0 !py-2 md:inline-flex">
            Afspraak maken
          </Link>
        </div>
      </div>
    </header>
  );
}
