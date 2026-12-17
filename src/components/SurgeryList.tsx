"use client";

import { useState } from "react";
import { surgeon } from "@/content";

export function SurgeryList() {
  const [open, setOpen] = useState(0);
  return (
    <ul className="flex flex-col gap-2">
      {surgeon.groups.map((g, i) => {
        const isOpen = open === i;
        return (
          <li key={g.title} className="rounded-2xl bg-white/10">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
            >
              <span className="font-semibold">{g.title}</span>
              <span className="text-sm text-white/70">{g.items.length} behandelingen</span>
            </button>
            <div className="acc" data-open={isOpen}>
              <div>
                <ul className="grid gap-x-8 gap-y-2 px-6 pb-6 text-white/85 sm:grid-cols-2">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span aria-hidden className="mt-[9px] size-1.5 shrink-0 rounded-full bg-mint" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
