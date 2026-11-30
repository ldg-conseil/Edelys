import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { site } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CursorHalo } from "@/components/ui/CursorHalo";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Edelys Coiffure — L'architecture du cheveu | La Ferté-Alais",
    template: "%s | Edelys Coiffure",
  },
  description:
    "Salon de coiffure haut de gamme et Carecoach officiel Kérastase à La Ferté-Alais. Coupe, couleur, balayage et rituels de soin sur-mesure, pour toute la famille.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: site.name,
    url: "/",
    title: "Edelys Coiffure — L'architecture du cheveu",
    description:
      "Salon de coiffure haut de gamme et Carecoach officiel Kérastase à La Ferté-Alais. Coupe, couleur, balayage et rituels de soin sur-mesure.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Edelys Coiffure — L'architecture du cheveu",
    description:
      "Salon de coiffure haut de gamme et Carecoach officiel Kérastase à La Ferté-Alais.",
    images: ["/opengraph-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      suppressHydrationWarning
      className={`${cormorant.variable} ${montserrat.variable} antialiased`}
    >
      <body className="bg-grain font-sans min-h-screen flex flex-col transition-colors duration-500 overflow-x-hidden">
        {/* ── Lien d'évitement clavier (WCAG 2.4.1) ── */}
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:bg-peche focus:text-charcoal focus:rounded-full focus:px-5 focus:py-3 text-eyebrow"
        >
          Aller au contenu
        </a>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <CursorHalo />
          <Header />
          <div id="contenu" className="flex-grow flex flex-col">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
