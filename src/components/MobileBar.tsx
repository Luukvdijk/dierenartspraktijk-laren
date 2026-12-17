import Link from "next/link";
import { practice } from "@/content";

// Phone only: call, route, appointment. The body has bottom padding so this never covers the footer.
export function MobileBar() {
  return (
    <nav
      aria-label="Snelle acties"
      className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <a href={practice.phoneHref} className="flex h-16 flex-col items-center justify-center gap-1 text-sm text-ink">
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
        </svg>
        Bellen
      </a>
      <a href={practice.routeHref} className="flex h-16 flex-col items-center justify-center gap-1 text-sm text-ink">
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </svg>
        Route
      </a>
      <Link href="/afspraak" className="flex h-16 flex-col items-center justify-center gap-1 bg-indigo text-sm text-white">
        <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="4" y="5" width="16" height="15" rx="2" />
          <path d="M4 10h16M9 3v4M15 3v4" />
        </svg>
        Afspraak
      </Link>
    </nav>
  );
}
