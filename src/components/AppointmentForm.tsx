"use client";

import { useRef, useState } from "react";
import { practice } from "@/content";

const reasons = [
  "Consult (ziek of klachten)",
  "Vaccinatie of controle",
  "Gebitsbehandeling",
  "Orthopedisch advies bij Franc Viehoff",
  "Operatie bespreken",
  "Herhaalrecept",
  "Anders",
];
const animals = ["Hond", "Kat", "Konijn", "Knaagdier", "Anders"];
const parts = ["Ochtend", "Middag", "Maakt niet uit"];

type Errors = Partial<Record<"name" | "phone" | "email" | "animal" | "reason", string>>;

function check(form: FormData, field?: keyof Errors): Errors {
  const e: Errors = {};
  const v = (k: string) => String(form.get(k) ?? "").trim();
  if (!v("name")) e.name = "Vul uw naam in.";
  if (!/^[+0-9][0-9 ()-]{8,}$/.test(v("phone"))) e.phone = "Vul een telefoonnummer in waarop we u kunnen terugbellen.";
  if (v("email") && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email"))) e.email = "Dit e-mailadres klopt niet.";
  if (!v("animal")) e.animal = "Kies een diersoort.";
  if (!v("reason")) e.reason = "Kies waarvoor u komt.";
  return field ? { [field]: e[field] } : e;
}

const fieldClass =
  "h-12 w-full rounded-xl border bg-white px-4 outline-none transition-colors focus:border-indigo aria-[invalid=true]:border-alert";

export function AppointmentForm({ defaultReason = "" }: { defaultReason?: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [shake, setShake] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const onBlur = (field: keyof Errors) => () => {
    if (!formRef.current) return;
    const fe = check(new FormData(formRef.current), field);
    setErrors((prev) => ({ ...prev, [field]: fe[field] }));
  };

  const onSubmit = (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const e = check(new FormData(ev.currentTarget));
    setErrors(e);
    const first = Object.keys(e).find((k) => e[k as keyof Errors]);
    if (first) {
      setShake(first);
      setTimeout(() => setShake(null), 320);
      ev.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    // Concept: nothing is sent.
    setState("sending");
    setTimeout(() => setState("done"), 900);
  };

  if (state === "done") {
    return (
      <div className="reveal flex flex-col gap-4 rounded-3xl bg-mint-soft p-8" role="status">
        <h2 className="display text-2xl">Bedankt, uw aanvraag is binnen</h2>
        <p className="text-ink-soft">
          We bellen u binnen een werkdag terug om de afspraak vast te zetten. Gaat het om spoed? Bel dan direct{" "}
          <a href={practice.phoneHref} className="font-semibold text-indigo underline underline-offset-4">
            {practice.phone}
          </a>
          .
        </p>
        <p className="text-sm text-ink-soft">Dit is een concept: er is niets verstuurd.</p>
      </div>
    );
  }

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${k}-err`} className="text-sm text-alert">
        {errors[k]}
      </p>
    ) : null;
  const a = (k: keyof Errors) => ({
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `${k}-err` : undefined,
    onBlur: onBlur(k),
  });

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <fieldset className="flex flex-col gap-4">
        <legend className="display mb-4 text-xl">Uw dier</legend>
        <div className={`flex flex-col gap-2 ${shake === "animal" ? "shake" : ""}`}>
          <span className="font-semibold">Diersoort</span>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-describedby={errors.animal ? "animal-err" : undefined}>
            {animals.map((x) => (
              <label key={x} className="cursor-pointer">
                <input type="radio" name="animal" value={x} className="peer sr-only" onChange={onBlur("animal")} />
                <span className="inline-flex h-10 items-center rounded-full border border-line px-4 transition-colors peer-checked:border-indigo peer-checked:bg-indigo peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-indigo">
                  {x}
                </span>
              </label>
            ))}
          </div>
          {err("animal")}
        </div>
        <label className="flex flex-col gap-2">
          <span className="font-semibold">
            Naam van uw dier <span className="font-normal text-ink-soft">(niet verplicht)</span>
          </span>
          <input name="petName" className={`${fieldClass} border-line`} autoComplete="off" />
        </label>
        <label className={`flex flex-col gap-2 ${shake === "reason" ? "shake" : ""}`}>
          <span className="font-semibold">Waarvoor komt u?</span>
          <select name="reason" defaultValue={defaultReason} className={`${fieldClass} border-line`} {...a("reason")}>
            <option value="" disabled>
              Kies een reden
            </option>
            {reasons.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
          {err("reason")}
        </label>
        <div className="flex flex-col gap-2">
          <span className="font-semibold">Liefst op</span>
          <div className="flex flex-wrap gap-2">
            {parts.map((p, i) => (
              <label key={p} className="cursor-pointer">
                <input type="radio" name="part" value={p} defaultChecked={i === 2} className="peer sr-only" />
                <span className="inline-flex h-10 items-center rounded-full border border-line px-4 transition-colors peer-checked:border-indigo peer-checked:bg-indigo peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-indigo">
                  {p}
                </span>
              </label>
            ))}
          </div>
        </div>
        <label className="flex flex-col gap-2">
          <span className="font-semibold">
            Toelichting <span className="font-normal text-ink-soft">(niet verplicht)</span>
          </span>
          <textarea name="note" rows={4} className="w-full rounded-xl border border-line px-4 py-3 outline-none focus:border-indigo" />
        </label>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="display mb-4 text-xl">Uw gegevens</legend>
        <label className={`flex flex-col gap-2 ${shake === "name" ? "shake" : ""}`}>
          <span className="font-semibold">Naam</span>
          <input name="name" autoComplete="name" className={`${fieldClass} border-line`} {...a("name")} />
          {err("name")}
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={`flex flex-col gap-2 ${shake === "phone" ? "shake" : ""}`}>
            <span className="font-semibold">Telefoon</span>
            <input name="phone" type="tel" autoComplete="tel" className={`${fieldClass} border-line`} {...a("phone")} />
            {err("phone")}
          </label>
          <label className={`flex flex-col gap-2 ${shake === "email" ? "shake" : ""}`}>
            <span className="font-semibold">
              E-mail <span className="font-normal text-ink-soft">(niet verplicht)</span>
            </span>
            <input name="email" type="email" autoComplete="email" className={`${fieldClass} border-line`} {...a("email")} />
            {err("email")}
          </label>
        </div>
      </fieldset>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" disabled={state === "sending"} className="btn btn-indigo disabled:opacity-60">
          {state === "sending" ? "Versturen..." : "Afspraak aanvragen"}
        </button>
        <p className="text-sm text-ink-soft">We bellen u binnen een werkdag terug.</p>
      </div>
    </form>
  );
}
