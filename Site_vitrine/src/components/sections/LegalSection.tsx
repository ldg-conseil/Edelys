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
        <span className="font-serif italic text-base text-cuivre dark:text-laiton pt-2">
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
