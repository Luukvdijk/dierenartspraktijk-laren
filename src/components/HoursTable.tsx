import { hours, phoneHours } from "@/content";

const short = (t: string) => t.replace(/^0/, "");

export function HoursTable() {
  return (
    <div className="flex flex-col gap-4">
      <table className="w-full">
        <caption className="sr-only">Openingstijden</caption>
        <tbody>
          {hours.map((h) => (
            <tr key={h.day} className="border-b border-line last:border-0">
              <th scope="row" className="py-2 pr-4 text-left font-normal text-ink-soft">
                {h.label}
              </th>
              <td className="py-2 text-right tabular-nums">
                {h.blocks ? h.blocks.map(([o, c]) => `${short(o)} tot ${short(c)}`).join(" en ") : <span className="text-ink-soft">Gesloten</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="text-sm text-ink-soft">
        Telefonisch bereikbaar op werkdagen van {short(phoneHours.from)} tot {short(phoneHours.to)} uur. Alleen op afspraak, geen inloopspreekuur.
      </p>
    </div>
  );
}
