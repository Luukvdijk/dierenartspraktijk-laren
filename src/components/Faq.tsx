"use client";

import { useId, useMemo, useState } from "react";
import { faq } from "@/content";

export function Faq() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<number | null>(0);
  const searchId = useId();

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return faq
      .map((f, i) => ({ ...f, i }))
      .filter((f) => !term || f.q.toLowerCase().includes(term) || f.a.toLowerCase().includes(term));
  }, [q]);

  return (
    <div className="flex flex-col gap-4">
      <label htmlFor={searchId} className="sr-only">
        Zoek in de veelgestelde vragen
      </label>
      <input
        id={searchId}
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Zoek, bijvoorbeeld: medicijnen, spoed, operatie"
        className="h-12 rounded-full border border-line bg-white px-6 outline-none focus:border-indigo"
      />
      <ul className="divide-y divide-line rounded-2xl border border-line bg-white">
        {list.map((f) => {
          const isOpen = open === f.i || q.trim() !== "";
          return (
            <li key={f.i}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(open === f.i ? null : f.i)}
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-semibold"
              >
                {f.q}
                <span aria-hidden className={`text-xl text-indigo transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}>
                  +
                </span>
              </button>
              <div className="acc" data-open={isOpen}>
                <div>
                  <p className="px-6 pb-6 text-ink-soft">{f.a}</p>
                </div>
              </div>
            </li>
          );
        })}
        {list.length === 0 && <li className="px-6 py-4 text-ink-soft">Geen vraag gevonden. Bel ons gerust: 035 531 5358.</li>}
      </ul>
    </div>
  );
}
