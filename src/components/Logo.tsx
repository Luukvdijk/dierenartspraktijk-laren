import Image from "next/image";

// Their rabbit logo (logo.gif) in a circle, as on the current site, with the name set in the display font.
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/img/logo.gif"
        alt=""
        width={150}
        height={120}
        unoptimized
        className="size-10 shrink-0 rounded-full object-cover"
      />
      <span className="leading-tight">
        <span className={`display block text-lg ${light ? "text-white" : "text-ink"}`}>Dierenartspraktijk Laren</span>
        <span className={`block text-sm ${light ? "text-white/70" : "text-ink-soft"}`}>Jan Mulder</span>
      </span>
    </span>
  );
}
