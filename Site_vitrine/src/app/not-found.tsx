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
