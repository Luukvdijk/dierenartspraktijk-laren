import type { Metadata, Viewport } from "next";
import "@fontsource-variable/figtree";
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";

export const metadata: Metadata = {
  title: {
    default: "Dierenartspraktijk Laren | Dierenarts Jan Mulder voor Laren, Blaricum en Eemnes",
    template: "%s | Dierenartspraktijk Laren",
  },
  description:
    "Dierenarts in Laren sinds 1997. Consulten, onderzoek, gebitsbehandeling, operaties en specialistische orthopedische chirurgie voor honden, katten, konijnen en knaagdieren. Maak online een afspraak.",
  // Concept only: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <body className="pb-[calc(4rem+env(safe-area-inset-bottom))] md:pb-0">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-full focus:bg-indigo focus:px-4 focus:py-2 focus:text-white"
        >
          Naar de inhoud
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
      </body>
    </html>
  );
}
