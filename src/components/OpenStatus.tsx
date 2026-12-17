"use client";

import { useEffect, useState } from "react";
import { hours, phoneHours } from "@/content";

function toMin(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}
const short = (t: string) => t.replace(/^0/, "");

// Time in Laren, whatever the visitor's own time zone is.
function nowInLaren() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Amsterdam",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, min: Number(get("hour")) * 60 + Number(get("minute")) };
}

export type Status = { state: "open" | "phone" | "closed"; text: string };

export function statusAt(day: number, min: number): Status {
  const today = hours.find((h) => h.day === day);
  if (today?.blocks) {
    for (const [o, c] of today.blocks) {
      if (min >= toMin(o) && min < toMin(c)) return { state: "open", text: `Nu open, tot ${short(c)} uur` };
    }
    const phoneOpen = min >= toMin(phoneHours.from) && min < toMin(phoneHours.to);
    if (phoneOpen) {
      const next = today.blocks.find(([o]) => toMin(o) > min);
      return { state: "phone", text: `Telefonisch bereikbaar, praktijk weer open om ${short(next?.[0] ?? "")} uur` };
    }
    if (min < toMin(phoneHours.from)) return { state: "closed", text: `Gesloten, vandaag bereikbaar vanaf ${short(phoneHours.from)} uur` };
  }
  for (let i = 1; i <= 7; i++) {
    const next = hours.find((h) => h.day === (day + i) % 7);
    if (next?.blocks) {
      const when = i === 1 ? "morgen" : next.label.toLowerCase();
      return { state: "closed", text: `Gesloten, ${when} bereikbaar vanaf ${short(phoneHours.from)} uur` };
    }
  }
  return { state: "closed", text: "Gesloten" };
}

export function useStatus() {
  const [s, setS] = useState<Status | null>(null);
  useEffect(() => {
    const tick = () => {
      const n = nowInLaren();
      setS(statusAt(n.day, n.min));
    };
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return s;
}

const dot = { open: "bg-mint", phone: "bg-amber-400", closed: "bg-alert" };

export function OpenStatus({ className = "" }: { className?: string }) {
  const s = useStatus();
  return (
    <span className={`inline-flex min-h-6 items-center gap-2 ${className}`} aria-live="polite">
      <span aria-hidden className={`size-2 shrink-0 rounded-full ${s ? dot[s.state] : "bg-current opacity-30"}`} />
      <span>{s?.text ?? "Openingstijden"}</span>
    </span>
  );
}
