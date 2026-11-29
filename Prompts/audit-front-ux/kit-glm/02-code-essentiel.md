
=== FICHIER: Site_vitrine/src/lib/site.ts ===

~~~~
/* ============================================================
   DONNÉES DU SALON — source unique pour tout le site
   ============================================================ */

export const site = {
  name: "Edelys Coiffure",
  tagline: "L'architecture du cheveu",
  city: "La Ferté-Alais",
  /** URL publique du site (prod) — à confirmer avant mise en production (domaine custom ?) */
  url: "https://edelys.vercel.app",
  address: {
    street: "2 Rue Eugène Millet",
    zip: "91590",
    city: "La Ferté-Alais",
  },
  phone: "01 69 90 39 59",
  phoneHref: "tel:+33169903959",
  planityUrl: "https://www.planity.com/edelys-coiffure-91590-la-ferte-alais",
  instagram: {
    handle: "@edelyscoiffure91",
    url: "https://instagram.com/edelyscoiffure91",
  },
  rating: { score: "4,9", count: 643 },
  hours: [
    { days: "Lundi", slots: "14h00 – 19h00" },
    { days: "Mardi – Vendredi", slots: "9h30 – 12h00 · 13h30 – 19h00" },
    { days: "Samedi", slots: "9h00 – 12h00 · 13h00 – 17h00" },
    { days: "Dimanche", slots: "Fermé" },
  ],
} as const;

export const navigation = [
  { label: "Le Salon", href: "/a-propos" },
  { label: "Prestations", href: "/prestations" },
  { label: "L'Équipe", href: "/equipe" },
  { label: "Contact", href: "/contact" },
] as const;

/* ============================================================
   INFORMATIONS LÉGALES — à compléter par le client avant la mise en prod
   ============================================================ */

export const legal = {
  company: "Edelys Coiffure",
  legalForm: "[forme juridique à compléter — ex. Entreprise individuelle, SARL…]",
  siret: "[SIRET à compléter]",
  tva: "[n° TVA intracommunautaire à compléter]",
  email: "[e-mail de contact à compléter]",
  publicationDirector: "Alisson, responsable du salon",
  host: {
    name: "Vercel Inc.",
    address: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
    url: "https://vercel.com",
  },
} as const;
~~~~

=== FICHIER: Site_vitrine/src/app/globals.css ===

~~~~
@import "tailwindcss";

/* ── Stratégie Dark Mode : classe .dark sur <html> (next-themes) ── */
@variant dark (&:where(.dark, .dark *));

/* ============================================================
   EDELYS COIFFURE — Design Tokens · « Atelier Éditorial »
   Direction 1b · Atelier Clinique (clair)
   Direction 1a · Clair-Obscur Éditorial (sombre)
   ============================================================ */

@theme {
  /* ── Palette Principale (commune aux deux thèmes) ── */
  --color-peche:       #E8A382;   /* Pêche Cuivrée / Rose Gold */
  --color-peche-light: #F4CCBB;
  --color-charcoal:    #1A1A1A;   /* Noir éditorial */
  --color-creme:       #FAFAF7;   /* Fond clair */
  --color-grege:       #EAE5DF;   /* Neutre chaud */
  --color-laiton:      #D4AF37;   /* Or Laiton · accents métalliques */
  --color-laiton-dim:  #B8972E;

  /* ── Thème Sombre · Clair-Obscur ── */
  --color-cinema-bg:     #0E0C0A; /* Fond cinématographique (quasi noir, chaud) */
  --color-cinema-card:   #161310; /* Carte sombre */
  --color-cinema-border: rgba(212, 175, 55, 0.10);

  /* ── Polices ── */
  --font-serif: var(--font-cormorant);
  --font-sans:  var(--font-montserrat);

  /* ── Courbes d'animation de la charte ── */
  --ease-edelys: cubic-bezier(0.215, 0.61, 0.355, 1);
  --ease-curtain: cubic-bezier(0.7, 0, 0.3, 1);
}

@layer base {
  /* ============================================================
     THÈME CLAIR · Atelier Clinique
     ============================================================ */
  :root {
    --background: var(--color-creme);
    --foreground: var(--color-charcoal);
    --muted:      rgba(26, 26, 26, 0.55);
    --faint:      rgba(26, 26, 26, 0.38);
    --accent:     var(--color-peche);
    --accent-alt: var(--color-laiton);
    --border:     rgba(26, 26, 26, 0.10);
    --card:       rgba(255, 255, 255, 0.72);
    --paper:      #F4EFE9;   /* panneau grège, papier de chapitre */
    --stroke-text: rgba(26, 26, 26, 0.14);
    --shadow-md:  0 4px 16px rgba(26, 26, 26, 0.06);
    --shadow-lg:  0 12px 40px rgba(26, 26, 26, 0.08);
  }

  /* ============================================================
     THÈME SOMBRE · Clair-Obscur Éditorial
     ============================================================ */
  .dark {
    --background: var(--color-cinema-bg);
    --foreground: var(--color-grege);
    --muted:      rgba(234, 229, 223, 0.55);
    --faint:      rgba(234, 229, 223, 0.35);
    --accent:     var(--color-laiton);
    --accent-alt: var(--color-peche);
    --border:     rgba(234, 229, 223, 0.12);
    --card:       var(--color-cinema-card);
    --paper:      #14110E;
    --stroke-text: rgba(234, 229, 223, 0.18);
    --shadow-md:  0 4px 20px rgba(0, 0, 0, 0.4);
    --shadow-lg:  0 12px 48px rgba(0, 0, 0, 0.5);
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    background-color: var(--background);
    color: var(--foreground);
    font-feature-settings: "kern" 1, "liga" 1, "calt" 1;
  }

  /* ── Grain / Texture (clair : quasi invisible · sombre : cinéma) ── */
  .bg-grain {
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.025'/%3E%3C/svg%3E");
  }
  .dark .bg-grain,
  .bg-grain-cinema {
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilterDark'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilterDark)' opacity='0.07'/%3E%3C/svg%3E");
  }

  /* ── Scrollbar éditoriale ── */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb {
    background: var(--color-peche);
    border-radius: 3px;
  }
  .dark ::-webkit-scrollbar-thumb {
    background: var(--color-laiton-dim);
  }

  /* ── Sélection ── */
  ::selection {
    background: var(--color-peche);
    color: var(--color-charcoal);
  }
  .dark ::selection {
    background: var(--color-laiton);
    color: var(--color-charcoal);
  }
}

/* ============================================================
   UTILITAIRES ÉDITORIAUX
   ============================================================ */

/* ── Échelle display : titres de chapitres surdimensionnés ── */
@utility text-display-xl {
  font-family: var(--font-serif);
  font-weight: 300;
  font-size: clamp(3rem, 9.5vw, 8.5rem);
  line-height: 0.98;
  letter-spacing: -0.02em;
}

@utility text-display-lg {
  font-family: var(--font-serif);
  font-weight: 300;
  font-size: clamp(2.5rem, 6.5vw, 5.5rem);
  line-height: 1.02;
  letter-spacing: -0.015em;
}

@utility text-display-md {
  font-family: var(--font-serif);
  font-weight: 300;
  font-size: clamp(1.9rem, 4vw, 3.25rem);
  line-height: 1.08;
}

/* ── Micro-label Montserrat (méta éditoriale) ── */
@utility text-eyebrow {
  font-family: var(--font-sans);
  font-size: 0.625rem;
  font-weight: 600;
  letter-spacing: 0.32em;
  text-transform: uppercase;
}

/* ── Numéro de chapitre géant, détouré ── */
@utility text-stroke-number {
  font-family: var(--font-serif);
  font-weight: 300;
  -webkit-text-stroke: 1px var(--stroke-text);
  -webkit-text-fill-color: transparent;
  color: transparent;
  user-select: none;
}

/* ── Texte vertical (rails de méta) ── */
@utility text-vertical {
  writing-mode: vertical-rl;
}

/* ── Ligne décorative accent ── */
@utility rule-accent {
  width: 40px;
  height: 1px;
  background: var(--accent);
}

/* ── Lien souligné animé (charte · link-edelys-underline) ── */
@utility link-underline {
  position: relative;
  padding-bottom: 4px;

  &::after {
    content: "";
    position: absolute;
    width: 100%;
    height: 1px;
    bottom: 0;
    left: 0;
    background-color: var(--accent);
    transform: scaleX(0);
    transform-origin: bottom right;
    transition: transform 0.4s var(--ease-edelys);
  }

  &:hover::after {
    transform: scaleX(1);
    transform-origin: bottom left;
  }
}

/* ── Bouton principal : remplissage vertical (charte · btn-edelys-main) ── */
@utility btn-fill {
  position: relative;
  overflow: hidden;
  isolation: isolate;
  transition:
    color 0.4s var(--ease-edelys),
    transform 0.4s var(--ease-edelys),
    box-shadow 0.4s var(--ease-edelys),
    border-color 0.4s var(--ease-edelys);

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background-color: var(--btn-fill-color, var(--foreground));
    z-index: -1;
    transform: translateY(101%);
    transition: transform 0.4s var(--ease-edelys);
  }

  &:hover {
    transform: translateY(-2px);
  }

  &:hover::after {
    transform: translateY(0);
  }
}

/* ── Images : zoom doux & N&B vers couleur (charte) ── */
@utility img-zoom {
  & img {
    transition: transform 0.8s var(--ease-edelys);
  }
  &:hover img {
    transform: scale(1.06);
  }
}

@utility img-reveal-color {
  & img {
    filter: grayscale(100%) contrast(1.05);
    transition: filter 0.8s var(--ease-edelys), transform 0.8s var(--ease-edelys);
  }
  &:hover img {
    filter: grayscale(0%) contrast(1);
    transform: scale(1.03);
  }
}

/* ── Marquee éditorial ── */
@keyframes marquee-scroll {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

@utility animate-marquee {
  animation: marquee-scroll 36s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .animate-marquee {
    animation: none;
  }
}

/* ── Halo doré (curseur, desktop uniquement) ── */
@utility cursor-halo {
  pointer-events: none;
  position: fixed;
  z-index: 90;
  width: 36px;
  height: 36px;
  border-radius: 9999px;
  border: 1px solid var(--accent);
  opacity: 0.5;
  mix-blend-mode: normal;
}
~~~~

=== FICHIER: Site_vitrine/src/app/layout.tsx ===

~~~~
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
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <CursorHalo />
          <Header />
          <div className="flex-grow flex flex-col">{children}</div>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
~~~~

=== FICHIER: Site_vitrine/src/components/ui/Typography.tsx ===

~~~~
import React from "react";

/* ============================================================
   TYPOGRAPHIE ÉDITORIALE
   Cormorant Garamond (display) · Montserrat (méta & corps)
   ============================================================ */

// ── EYEBROW : méta de chapitre (n° + rubrique) ──────────────

interface EyebrowProps extends React.HTMLAttributes<HTMLParagraphElement> {
  number?: string;
}

export const Eyebrow: React.FC<EyebrowProps> = ({
  number,
  children,
  className = "",
  ...props
}) => (
  <p
    className={`text-eyebrow flex items-center gap-4 text-charcoal/60 dark:text-grege/60 ${className}`}
    {...props}
  >
    {number && (
      <span className="text-peche dark:text-laiton font-serif text-base font-normal tracking-normal leading-none">
        {number}
      </span>
    )}
    {number && <span className="w-8 h-px bg-charcoal/20 dark:bg-grege/20" />}
    <span>{children}</span>
  </p>
);

// ── HEADINGS ────────────────────────────────────────────────

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  level?: HeadingLevel;
}

export const Heading: React.FC<HeadingProps> = ({
  level = 2,
  children,
  className = "",
  ...props
}) => {
  const Tag = `h${level}` as React.ElementType;

  const sizeClasses: Record<HeadingLevel, string> = {
    1: "text-display-xl",
    2: "text-display-lg",
    3: "text-display-md",
    4: "font-serif font-light text-2xl md:text-3xl leading-snug",
    5: "font-serif font-light text-xl md:text-2xl leading-snug",
    6: "font-serif font-normal text-lg md:text-xl leading-snug",
  };

  return (
    <Tag
      className={`text-charcoal dark:text-creme ${sizeClasses[level]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
};

/** Mot mis en exergue dans un titre (italique, accent) */
export const Em: React.FC<React.HTMLAttributes<HTMLElement>> = ({
  children,
  className = "",
  ...props
}) => (
  <em className={`italic font-normal text-peche dark:text-laiton ${className}`} {...props}>
    {children}
  </em>
);

// ── TEXT ────────────────────────────────────────────────────

type TextVariant = "body" | "lead" | "caption" | "overline" | "label";

interface TextProps extends React.HTMLAttributes<HTMLParagraphElement> {
  variant?: TextVariant;
}

export const Text: React.FC<TextProps> = ({
  variant = "body",
  children,
  className = "",
  ...props
}) => {
  const variantClasses: Record<TextVariant, string> = {
    body: "font-sans text-sm md:text-[15px] text-charcoal/70 dark:text-grege/70 leading-[1.9] font-light",
    lead: "font-serif text-xl md:text-2xl text-charcoal/85 dark:text-grege/85 leading-relaxed font-light",
    caption: "font-sans text-xs text-charcoal/45 dark:text-grege/45 leading-relaxed",
    overline:
      "text-eyebrow text-peche dark:text-laiton",
    label:
      "text-eyebrow text-charcoal/55 dark:text-grege/55",
  };

  return (
    <p className={`${variantClasses[variant]} ${className}`} {...props}>
      {children}
    </p>
  );
};
~~~~

=== FICHIER: Site_vitrine/src/components/ui/Reveal.tsx ===

~~~~
"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

/* ============================================================
   RÉVÉLATIONS AU SCROLL — charte Edelys
   reveal-fade-up · reveal-mask-text (masque révélateur)
   ============================================================ */

const EASE = [0.215, 0.61, 0.355, 1] as const;
const EASE_CSS = "cubic-bezier(0.215, 0.61, 0.355, 1)";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  /** Décalage vertical initial en px */
  y?: number;
  className?: string;
  once?: boolean;
}

/** Fondu vers le haut, déclenché à l'entrée dans le viewport */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delay = 0,
  y = 28,
  className = "",
  once = true,
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once, margin: "-80px" }}
    transition={{ duration: 0.9, delay, ease: EASE }}
    className={className}
  >
    {children}
  </motion.div>
);

/** Révélation par masque : chaque ligne monte depuis son propre cadre */
interface MaskRevealProps {
  lines: React.ReactNode[];
  delay?: number;
  stagger?: number;
  className?: string;
  lineClassName?: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
}

export const MaskReveal: React.FC<MaskRevealProps> = ({
  lines,
  delay = 0,
  stagger = 0.12,
  className = "",
  lineClassName = "",
  as: Tag = "div",
}) => {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <Tag ref={ref as React.Ref<never>} className={className}>
      {lines.map((content, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <span
            className={`block will-change-transform ${lineClassName}`}
            style={{
              transform: inView ? "translateY(0%)" : "translateY(110%)",
              transition: `transform 1s ${EASE_CSS} ${delay + i * stagger}s`,
            }}
          >
            {content}
          </span>
        </span>
      ))}
    </Tag>
  );
};
~~~~

=== FICHIER: Site_vitrine/src/components/ui/Button.tsx ===

~~~~
import React from "react";
import { LucideIcon } from "lucide-react";

/* ============================================================
   BOUTONS — Charte Edelys (btn-edelys-main / btn-edelys-tag)
   Pill · remplissage vertical au survol · micro-typographie
   ============================================================ */

type ButtonVariant = "solid" | "outline" | "dark";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      variant = "solid",
      size = "md",
      icon: Icon,
      iconPosition = "right",
      fullWidth = false,
      className = "",
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "btn-fill group/btn inline-flex items-center justify-center gap-3 rounded-full font-sans font-semibold uppercase tracking-[0.18em] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peche dark:focus-visible:ring-laiton focus-visible:ring-offset-2 focus-visible:ring-offset-creme dark:focus-visible:ring-offset-cinema-bg disabled:opacity-50 disabled:pointer-events-none";

    const sizeClasses: Record<ButtonSize, string> = {
      sm: "text-[9px] px-6 py-3",
      md: "text-[10px] px-8 py-4",
      lg: "text-[11px] px-10 py-5",
    };

    /* --btn-fill-color pilote la couleur du voile de remplissage (::after) */
    const variantClasses: Record<ButtonVariant, string> = {
      solid:
        "bg-peche text-charcoal hover:text-creme dark:hover:text-charcoal [--btn-fill-color:var(--color-charcoal)] dark:[--btn-fill-color:var(--color-creme)] hover:shadow-[0_10px_20px_rgba(232,163,130,0.25)]",
      outline:
        "border border-charcoal/20 dark:border-grege/25 text-charcoal/80 dark:text-grege/80 hover:text-charcoal dark:hover:text-charcoal hover:border-peche dark:hover:border-laiton [--btn-fill-color:var(--color-peche)] dark:[--btn-fill-color:var(--color-laiton)]",
      dark:
        "bg-charcoal text-creme dark:bg-creme dark:text-charcoal hover:text-charcoal dark:hover:text-charcoal [--btn-fill-color:var(--color-peche)] dark:[--btn-fill-color:var(--color-laiton)]",
    };

    const widthClass = fullWidth ? "w-full" : "";

    return (
      <button
        ref={ref}
        className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${widthClass} ${className}`}
        {...props}
      >
        {Icon && iconPosition === "left" && (
          <Icon className="w-3.5 h-3.5 transition-transform duration-500 group-hover/btn:-translate-x-0.5" />
        )}
        <span>{children}</span>
        {Icon && iconPosition === "right" && (
          <Icon className="w-3.5 h-3.5 transition-transform duration-500 group-hover/btn:translate-x-0.5" />
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
~~~~

=== FICHIER: Site_vitrine/src/components/ui/CursorHalo.tsx ===

~~~~
"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/* ============================================================
   HALO DORÉ — curseur personnalisé de la charte
   Desktop uniquement (pointer: fine), non bloquant
   ============================================================ */

export function CursorHalo() {
  const [enabled, setEnabled] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 260, damping: 28, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 260, damping: 28, mass: 0.6 });

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduced.matches) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX - 18);
      y.set(e.clientY - 18);
      setEnabled(true);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="cursor-halo hidden md:block border-laiton/60"
      style={{ x: springX, y: springY, top: 0, left: 0 }}
    />
  );
}
~~~~

=== FICHIER: Site_vitrine/src/components/layout/Header.tsx ===

~~~~
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { site, navigation } from "@/lib/site";

const EASE = [0.215, 0.61, 0.355, 1] as const;

/* ── Wordmark typographique ── */
const Wordmark = ({ onNavigate }: { onNavigate?: () => void }) => (
  <Link
    href="/"
    onClick={onNavigate}
    className="group flex flex-col leading-none z-[70] relative"
  >
    <span className="font-serif text-2xl md:text-[26px] font-light tracking-wide text-charcoal dark:text-creme transition-colors duration-500">
      Edelys
    </span>
    <span className="text-eyebrow text-[8px] mt-1 text-peche dark:text-laiton">
      Coiffure
    </span>
  </Link>
);

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Bloquer le scroll quand le menu plein écran est ouvert */
  useEffect(() => {
    document.documentElement.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [isMenuOpen]);

  const solid = isScrolled || !isHomePage || isMenuOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        solid && !isMenuOpen
          ? "bg-creme/85 dark:bg-cinema-bg/85 backdrop-blur-xl border-b border-charcoal/[0.07] dark:border-cinema-border py-4"
          : "bg-transparent py-6 md:py-8"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-10 flex items-center justify-between">
        <Wordmark onNavigate={() => setIsMenuOpen(false)} />

        {/* ── Navigation desktop : liens soulignés animés ── */}
        <nav className="hidden lg:flex items-center gap-10">
          {navigation.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`link-underline text-eyebrow text-[9px] transition-colors duration-300 ${
                pathname === link.href
                  ? "text-peche dark:text-laiton"
                  : "text-charcoal/70 hover:text-charcoal dark:text-grege/70 dark:hover:text-creme"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* ── Actions ── */}
        <div className="flex items-center gap-3 md:gap-5">
          <ThemeToggle />
          <a
            href={site.planityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex btn-fill items-center gap-2.5 rounded-full bg-peche text-charcoal hover:text-creme dark:hover:text-charcoal [--btn-fill-color:var(--color-charcoal)] dark:[--btn-fill-color:var(--color-creme)] text-[9px] font-sans font-semibold uppercase tracking-[0.18em] px-6 py-3"
          >
            <span>Réserver</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>

          {/* ── Déclencheur menu (mobile + tablette) ── */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMenuOpen}
            className="lg:hidden relative z-[70] flex flex-col items-end justify-center gap-[7px] w-10 h-10"
          >
            <span
              className={`block h-px bg-charcoal dark:bg-creme transition-all duration-500 ${
                isMenuOpen ? "w-7 rotate-45 translate-y-[4px]" : "w-7"
              }`}
            />
            <span
              className={`block h-px bg-charcoal dark:bg-creme transition-all duration-500 ${
                isMenuOpen ? "w-7 -rotate-45 -translate-y-[4px]" : "w-5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* ── Menu plein écran ── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.7, 0, 0.3, 1] }}
            className="fixed inset-0 z-[60] bg-creme dark:bg-cinema-bg bg-grain lg:hidden flex flex-col"
          >
            <div className="flex-1 flex flex-col justify-center px-8 pt-24">
              <p className="text-eyebrow text-[9px] text-peche dark:text-laiton mb-8">
                Menu — {site.city}
              </p>
              <nav className="flex flex-col gap-2">
                {navigation.map((link, i) => (
                  <div key={link.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{ y: "110%", transition: { duration: 0.3 } }}
                      transition={{ duration: 0.8, delay: 0.15 + i * 0.08, ease: EASE }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMenuOpen(false)}
                        className={`flex items-baseline gap-4 font-serif font-light text-5xl leading-[1.15] transition-colors duration-300 ${
                          pathname === link.href
                            ? "text-peche dark:text-laiton italic"
                            : "text-charcoal dark:text-creme"
                        }`}
                      >
                        <span className="font-sans text-[10px] tracking-[0.3em] text-charcoal/35 dark:text-grege/35">
                          0{i + 1}
                        </span>
                        {link.label}
                      </Link>
                    </motion.div>
                  </div>
                ))}
              </nav>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="px-8 pb-10 flex flex-col gap-6"
            >
              <a
                href={site.planityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fill inline-flex items-center justify-center gap-3 rounded-full bg-peche text-charcoal hover:text-creme dark:hover:text-charcoal [--btn-fill-color:var(--color-charcoal)] dark:[--btn-fill-color:var(--color-creme)] text-[10px] font-sans font-semibold uppercase tracking-[0.18em] px-8 py-4"
              >
                <span>Réserver sur Planity</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <div className="flex items-end justify-between border-t border-charcoal/10 dark:border-grege/10 pt-5">
                <p className="font-sans text-xs font-light text-charcoal/50 dark:text-grege/50 leading-relaxed">
                  {site.address.street}
                  <br />
                  {site.address.zip} {site.address.city}
                </p>
                <a
                  href={site.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-eyebrow text-[9px] text-charcoal/60 dark:text-grege/60"
                >
                  Instagram
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
~~~~

=== FICHIER: Site_vitrine/src/components/layout/Footer.tsx ===

~~~~
import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site, navigation } from "@/lib/site";

/* ============================================================
   FOOTER — papier sombre, wordmark monumental
   ============================================================ */

export const Footer = () => {
  return (
    <footer className="relative bg-charcoal dark:bg-black text-creme overflow-hidden mt-auto">
      <div className="bg-grain-cinema absolute inset-0 pointer-events-none" />

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10 pt-20 md:pt-28 pb-10">
        {/* ── Invitation ── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 pb-16 md:pb-24 border-b border-creme/10">
          <div>
            <p className="text-eyebrow text-[9px] text-laiton mb-6">
              Prendre rendez-vous
            </p>
            <p className="font-serif font-light text-4xl md:text-6xl leading-[1.05] max-w-xl">
              Offrez à vos cheveux{" "}
              <em className="italic text-peche">un moment d&apos;exception.</em>
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 shrink-0">
            <a
              href={site.planityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-fill inline-flex items-center gap-3 rounded-full bg-peche text-charcoal hover:text-charcoal [--btn-fill-color:var(--color-laiton)] text-[10px] font-sans font-semibold uppercase tracking-[0.18em] px-9 py-4"
            >
              <span>Réserver sur Planity</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={site.phoneHref}
              className="link-underline text-eyebrow text-[9px] text-creme/60 ml-2"
            >
              {site.phone}
            </a>
          </div>
        </div>

        {/* ── Colonnes ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12 py-14 md:py-20">
          <div className="col-span-2 md:col-span-1">
            <p className="font-serif text-2xl font-light leading-none">Edelys</p>
            <p className="text-eyebrow text-[8px] text-peche mt-2">Coiffure</p>
            <p className="font-sans text-xs font-light text-creme/50 leading-[1.9] mt-6 max-w-[240px]">
              Salon mixte & familial, ambassadeur Kérastase.
              L&apos;architecture du cheveu au cœur de {site.city}.
            </p>
          </div>

          <div>
            <p className="text-eyebrow text-[9px] text-creme/40 mb-6">Navigation</p>
            <ul className="flex flex-col gap-3">
              {navigation.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="link-underline font-sans text-[13px] font-light text-creme/70 hover:text-creme transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-eyebrow text-[9px] text-creme/40 mb-6">Horaires</p>
            <ul className="flex flex-col gap-3">
              {site.hours.map((h) => (
                <li key={h.days} className="font-sans text-[13px] font-light">
                  <span className="text-creme/70">{h.days}</span>
                  <br />
                  <span className="text-creme/40 text-xs">{h.slots}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-eyebrow text-[9px] text-creme/40 mb-6">Contact</p>
            <address className="not-italic font-sans text-[13px] font-light text-creme/70 leading-[1.9]">
              {site.address.street}
              <br />
              {site.address.zip} {site.address.city}
            </address>
            <a
              href={site.phoneHref}
              className="block font-sans text-[13px] font-light text-creme/70 hover:text-laiton transition-colors mt-3"
            >
              {site.phone}
            </a>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline inline-block text-eyebrow text-[9px] text-creme/60 mt-5"
            >
              {site.instagram.handle}
            </a>
          </div>
        </div>

        {/* ── Wordmark monumental ── */}
        <div aria-hidden className="select-none pointer-events-none overflow-hidden -mx-6 md:-mx-10">
          <p className="font-serif font-light text-center leading-[0.8] text-[18vw] tracking-tight text-creme/[0.06] translate-y-[12%]">
            Edelys
          </p>
        </div>

        {/* ── Barre inférieure ── */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-creme/10">
          <p className="font-sans text-[11px] font-light text-creme/35">
            © {new Date().getFullYear()} {site.name} — Tous droits réservés
          </p>
          <div className="flex items-center gap-8">
            <Link
              href="/mentions-legales"
              className="font-sans text-[11px] font-light text-creme/35 hover:text-creme/70 transition-colors"
            >
              Mentions légales
            </Link>
            <Link
              href="/confidentialite"
              className="font-sans text-[11px] font-light text-creme/35 hover:text-creme/70 transition-colors"
            >
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
~~~~

=== FICHIER: Site_vitrine/src/components/layout/PageHeader.tsx ===

~~~~
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Reveal, MaskReveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Typography";

/* ============================================================
   EN-TÊTE DE PAGE — chapitre éditorial des pages intérieures
   ============================================================ */

interface PageHeaderProps {
  number?: string;
  eyebrow: string;
  /** Lignes du titre, révélées par masque */
  lines: React.ReactNode[];
  lead?: React.ReactNode;
  /** Filigrane décoratif (une lettre ou un chiffre) */
  watermark?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  number,
  eyebrow,
  lines,
  lead,
  watermark,
}) => (
  <header className="relative pt-36 md:pt-48 pb-14 md:pb-20 overflow-hidden">
    {watermark && (
      <div
        aria-hidden
        className="hidden md:block absolute -right-8 -top-8 text-stroke-number text-[16rem] lg:text-[22rem] leading-none pointer-events-none"
      >
        {watermark}
      </div>
    )}

    <div className="relative max-w-[1400px] mx-auto px-6 md:px-10">
      <Reveal y={16}>
        <Eyebrow number={number}>{eyebrow}</Eyebrow>
      </Reveal>

      <MaskReveal
        as="h1"
        className="text-display-xl text-charcoal dark:text-creme mt-8"
        delay={0.15}
        lines={lines}
      />

      {lead && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
          className="font-sans font-light text-sm md:text-[15px] leading-[1.9] text-charcoal/65 dark:text-grege/65 max-w-lg mt-8"
        >
          {lead}
        </motion.div>
      )}
    </div>
  </header>
);
~~~~

=== FICHIER: Site_vitrine/src/components/sections/HeroEditorial.tsx ===

~~~~
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Star } from "lucide-react";
import { MaskReveal } from "@/components/ui/Reveal";
import { Em } from "@/components/ui/Typography";
import { site } from "@/lib/site";

const EASE = [0.215, 0.61, 0.355, 1] as const;

export const HeroEditorial = () => {
  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-28 pb-24 md:pt-32">
      {/* ── Rideau d'entrée · Voile de Crème ── */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: "-100%" }}
        transition={{ duration: 1.1, ease: [0.7, 0, 0.3, 1], delay: 0.15 }}
        className="absolute inset-0 z-30 bg-grege dark:bg-cinema-card pointer-events-none"
      />

      {/* ── Monogramme EC en filigrane ── */}
      <div
        aria-hidden
        className="hidden lg:block absolute -right-16 top-1/2 -translate-y-1/2 text-stroke-number text-[38rem] leading-none pointer-events-none"
      >
        E
      </div>

      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-center">
          {/* ── Colonne éditoriale ── */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1, ease: EASE }}
              className="text-eyebrow text-[9px] md:text-[10px] text-charcoal/55 dark:text-grege/55 flex items-center gap-4 mb-8 md:mb-10"
            >
              <span className="w-10 h-px bg-peche dark:bg-laiton" />
              Salon de coiffure — {site.city}
            </motion.p>

            <MaskReveal
              as="h1"
              className="text-display-xl text-charcoal dark:text-creme"
              delay={1.1}
              lines={[
                <span key="l1">L&apos;architecture</span>,
                <span key="l2">
                  du <Em>cheveu.</Em>
                </span>,
              ]}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.5, ease: EASE }}
              className="font-sans font-light text-sm md:text-[15px] leading-[1.9] text-charcoal/65 dark:text-grege/65 max-w-md mt-8 md:mt-10"
            >
              Une équipe d&apos;expertes à votre écoute pour révéler la beauté
              unique de vos cheveux. Expertise clinique, soins Kérastase et
              moment de déconnexion absolue, au cœur de {site.city}.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.7, ease: EASE }}
              className="flex flex-wrap items-center gap-8 mt-10 md:mt-12"
            >
              <a
                href={site.planityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-fill inline-flex items-center gap-3 rounded-full bg-peche text-charcoal hover:text-creme dark:hover:text-charcoal [--btn-fill-color:var(--color-charcoal)] dark:[--btn-fill-color:var(--color-creme)] text-[10px] font-sans font-semibold uppercase tracking-[0.18em] px-9 py-4 hover:shadow-[0_10px_20px_rgba(232,163,130,0.25)]"
              >
                <span>Prendre rendez-vous</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <Link
                href="/a-propos"
                className="link-underline text-eyebrow text-[9px] text-charcoal/60 dark:text-grege/60"
              >
                Découvrir le salon
              </Link>
            </motion.div>
          </div>

          {/* ── Colonne image · Fig. 01 ── */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 1.3, ease: EASE }}
            className="lg:col-span-4 lg:col-start-9"
          >
            <div className="relative">
              {/* Cadre décalé */}
              <div
                aria-hidden
                className="absolute -inset-px translate-x-4 translate-y-4 border border-peche/40 dark:border-laiton/30 rounded-sm pointer-events-none"
              />
              <div className="img-zoom relative aspect-[3/4] overflow-hidden rounded-sm">
                <Image
                  src="/images/blond-creme.jpg"
                  alt="Blond crème réalisé au salon Edelys Coiffure"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
              {/* Badge Kérastase */}
              <div className="absolute top-5 -left-3 md:-left-5 bg-charcoal dark:bg-creme text-creme dark:text-charcoal text-[8px] font-sans font-semibold uppercase tracking-[0.25em] px-4 py-2.5 rotate-180 text-vertical">
                Carecoach Kérastase
              </div>
            </div>
            <div className="flex items-baseline justify-between mt-4">
              <p className="font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal/40 dark:text-grege/40">
                Fig. 01 — Blond crème glacé
              </p>
              <p className="font-serif italic text-sm text-peche dark:text-laiton">
                Notre signature
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Barre de méta inférieure ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.1 }}
        className="absolute bottom-0 left-0 right-0 z-10"
      >
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 py-5 border-t border-charcoal/10 dark:border-grege/10 flex items-center justify-between gap-6">
          <p className="hidden md:block font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal/40 dark:text-grege/40">
            {site.address.street}, {site.address.zip} {site.address.city}
          </p>
          <p className="flex items-center gap-2 font-sans text-[10px] tracking-[0.15em] uppercase text-charcoal/55 dark:text-grege/55">
            <Star className="w-3 h-3 fill-laiton text-laiton" />
            {site.rating.score}/5 — {site.rating.count} avis
          </p>
          <div className="flex items-center gap-3">
            <span className="font-sans text-[10px] tracking-[0.25em] uppercase text-charcoal/40 dark:text-grege/40">
              Défiler
            </span>
            <motion.span
              animate={{ scaleY: [0.3, 1, 0.3] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="block w-px h-8 origin-top bg-peche dark:bg-laiton"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};
~~~~

=== FICHIER: Site_vitrine/src/components/sections/ServicesChapter.tsx ===

~~~~
"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal, MaskReveal } from "@/components/ui/Reveal";
import { Eyebrow, Em } from "@/components/ui/Typography";
import { site } from "@/lib/site";

/* ── Index éditorial des prestations ── */
const services = [
  {
    name: "Coupe & Coiffage",
    detail: "Shampooing, coupe sur-mesure, brushing sublimateur",
    price: "26 – 52 €",
  },
  {
    name: "Couleur & Patine",
    detail: "Majirel, INOA sans ammoniaque, patines nuancées",
    price: "dès 62 €",
  },
  {
    name: "Balayage & Mèches",
    detail: "Forfaits mèches + brushing, jeux de lumière naturels",
    price: "72 – 125 €",
  },
  {
    name: "Rituels Kérastase",
    detail: "Diagnostic offert, Première, Chronologiste Caviar",
    price: "50 – 90 €",
  },
  {
    name: "Chignons & Mariage",
    detail: "Attaches élaborées, forfait mariée complet",
    price: "35 – 150 €",
  },
  {
    name: "Hommes & Enfants",
    detail: "Coupes hommes, ados, enfants et bébés",
    price: "13 – 29 €",
  },
];

export const ServicesChapter = () => {
  return (
    <section id="prestations" className="relative py-28 md:py-40 overflow-hidden">
      <div
        aria-hidden
        className="absolute -right-10 top-10 text-stroke-number text-[11rem] md:text-[17rem] leading-none pointer-events-none"
      >
        02
      </div>

      <div className="relative max-w-[1400px] mx-auto px-6 md:px-10">
        {/* ── En-tête de chapitre ── */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-24">
          <div>
            <Reveal>
              <Eyebrow number="02">La Carte</Eyebrow>
            </Reveal>
            <MaskReveal
              as="h2"
              className="text-display-lg text-charcoal dark:text-creme mt-8"
              delay={0.1}
              lines={[
                <span key="l1">
                  Le geste juste, <Em>au prix juste.</Em>
                </span>,
              ]}
            />
          </div>
          <Reveal delay={0.2}>
            <Link
              href="/prestations"
              className="link-underline text-eyebrow text-[9px] text-charcoal/60 dark:text-grege/60 whitespace-nowrap"
            >
              Consulter la carte complète
            </Link>
          </Reveal>
        </div>

        {/* ── Index des prestations ── */}
        <Reveal>
          <ul>
            {services.map((service, i) => (
              <li key={service.name}>
                <Link
                  href="/prestations"
                  className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[3rem_1fr_1fr_auto] items-baseline gap-x-4 md:gap-x-8 border-t last:border-b border-charcoal/10 dark:border-grege/10 py-7 md:py-9 transition-colors duration-500 hover:bg-white/60 dark:hover:bg-cinema-card/60 px-2 md:px-4 -mx-2 md:-mx-4"
                >
                  <span className="font-sans text-[10px] tracking-[0.2em] text-charcoal/35 dark:text-grege/35">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-serif font-light text-2xl md:text-4xl text-charcoal dark:text-creme leading-tight transition-all duration-500 group-hover:italic group-hover:text-peche dark:group-hover:text-laiton">
                    {service.name}
                  </h3>
                  <p className="hidden md:block font-sans font-light text-[13px] text-charcoal/50 dark:text-grege/50">
                    {service.detail}
                  </p>
                  <span className="flex items-baseline gap-4 justify-self-end">
                    <span className="font-serif italic text-lg md:text-xl text-charcoal/70 dark:text-grege/70 whitespace-nowrap">
                      {service.price}
                    </span>
                    <ArrowUpRight className="hidden md:block w-4 h-4 self-center text-peche dark:text-laiton opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* ── Note tarifaire + CTA ── */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mt-12 md:mt-16">
          <Reveal delay={0.1}>
            <p className="font-sans font-light text-xs text-charcoal/45 dark:text-grege/45 max-w-sm leading-relaxed">
              Tarifs indicatifs, variables selon la longueur et la densité du
              cheveu. Un devis précis vous est proposé au salon avant chaque
              prestation technique.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <a
              href={site.planityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-fill inline-flex items-center gap-3 rounded-full border border-charcoal/20 dark:border-grege/25 text-charcoal/80 dark:text-grege/80 hover:text-charcoal dark:hover:text-charcoal hover:border-peche dark:hover:border-laiton [--btn-fill-color:var(--color-peche)] dark:[--btn-fill-color:var(--color-laiton)] text-[10px] font-sans font-semibold uppercase tracking-[0.18em] px-9 py-4"
            >
              <span>Réserver un créneau</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
~~~~

=== FICHIER: Site_vitrine/src/components/sections/LegalSection.tsx ===

~~~~
import React from "react";
import { Reveal } from "@/components/ui/Reveal";

/* ============================================================
   SECTION DE PAGE LÉGALE — bloc numéroté, grille éditoriale
   ============================================================ */

interface LegalSectionProps {
  number: string;
  title: React.ReactNode;
  children: React.ReactNode;
}

export const LegalSection: React.FC<LegalSectionProps> = ({
  number,
  title,
  children,
}) => (
  <Reveal>
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 border-t border-charcoal/15 dark:border-grege/15 pt-8">
      <div className="lg:col-span-4 flex items-start gap-5">
        <span className="font-serif italic text-base text-peche dark:text-laiton pt-2">
          {number}
        </span>
        <h2 className="font-serif font-light text-2xl md:text-3xl leading-snug text-charcoal dark:text-creme">
          {title}
        </h2>
      </div>
      <div className="lg:col-span-7 lg:col-start-6 font-sans font-light text-sm md:text-[15px] leading-[1.9] text-charcoal/65 dark:text-grege/65 space-y-5">
        {children}
      </div>
    </section>
  </Reveal>
);
~~~~

=== FICHIER: Site_vitrine/src/app/not-found.tsx ===

~~~~
import { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Reveal } from "@/components/ui/Reveal";
import { Em } from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Page introuvable",
};

export default function NotFound() {
  return (
    <main className="flex-1">
      <PageHeader
        number="404"
        eyebrow="Erreur de parcours"
        watermark="404"
        lines={[
          <span key="l1">Cette page s&apos;est</span>,
          <Em key="l2">évaporée.</Em>,
        ]}
        lead={
          <p>
            Le lien que vous avez suivi n&apos;existe plus ou n&apos;a jamais
            existé. Pendant que vos cheveux sèchent, retournez à l&apos;accueil
            — ou découvrez nos prestations.
          </p>
        }
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-24 md:pb-36">
        <Reveal delay={0.2}>
          <div className="flex flex-wrap items-center gap-8">
            <Link
              href="/"
              className="btn-fill inline-flex items-center gap-3 rounded-full bg-peche text-charcoal hover:text-charcoal [--btn-fill-color:var(--color-laiton)] text-[10px] font-sans font-semibold uppercase tracking-[0.18em] px-9 py-4"
            >
              <span>Retour à l&apos;accueil</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/prestations"
              className="link-underline text-eyebrow text-[9px] text-charcoal/60 dark:text-grege/60"
            >
              Voir les prestations
            </Link>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
~~~~
