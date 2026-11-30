import { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/PageHeader";
import { LegalSection } from "@/components/sections/LegalSection";
import { Em } from "@/components/ui/Typography";
import { site, legal, isFilled } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description:
    "Mentions légales du site d'Edelys Coiffure à La Ferté-Alais : éditeur du site, hébergement, propriété intellectuelle, données personnelles et cookies.",
  alternates: { canonical: "/mentions-legales" },
};

const MentionsLegalesPage = () => {
  return (
    <main className="flex-1">
      <PageHeader
        number="06"
        eyebrow="Informations légales"
        watermark="§"
        lines={[
          <span key="l1">Mentions</span>,
          <Em key="l2">légales.</Em>,
        ]}
        lead={
          <p>
            Conformément aux articles 6-III et 19 de la Loi n° 2004-575 du
            21 juin 2004 pour la Confiance dans l&apos;économie numérique, nous
            vous communiquons les informations suivantes.
          </p>
        }
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-24 md:pb-36 flex flex-col gap-14 md:gap-16">
        <LegalSection number="01" title="Éditeur du site">
          <p>
            <strong className="font-medium text-charcoal dark:text-creme">
              {legal.company}
            </strong>
            {isFilled(legal.legalForm) && <> — {legal.legalForm}</>}
            <br />
            {site.address.street}, {site.address.zip} {site.address.city}
            {isFilled(legal.siret) && (
              <>
                <br />
                SIRET : {legal.siret}
              </>
            )}
            {isFilled(legal.tva) && (
              <>
                <br />
                N° TVA intracommunautaire : {legal.tva}
              </>
            )}
          </p>
          <p>
            Téléphone :{" "}
            <a href={site.phoneHref} className="link-underline">
              {site.phone}
            </a>
            {isFilled(legal.email) && (
              <>
                <br />
                E-mail : {legal.email}
              </>
            )}
          </p>
          <p>Directeur de la publication : {legal.publicationDirector}.</p>
        </LegalSection>

        <LegalSection number="02" title="Hébergement">
          <p>
            Le site est hébergé par {legal.host.name}, {legal.host.address} —{" "}
            <a
              href={legal.host.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              {legal.host.url.replace("https://", "")}
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection number="03" title="Propriété intellectuelle">
          <p>
            L&apos;ensemble des contenus présents sur ce site (textes,
            photographies, logo, identité visuelle, structure et mise en page)
            est la propriété exclusive de {site.name}, sauf mention contraire.
          </p>
          <p>
            Toute reproduction, représentation, modification ou exploitation,
            totale ou partielle, sans autorisation écrite préalable est
            interdite et constituerait une contrefaçon sanctionnée par les
            articles L. 335-2 et suivants du Code de la propriété
            intellectuelle.
          </p>
        </LegalSection>

        <LegalSection number="04" title="Données personnelles">
          <p>
            Les informations relatives au traitement de vos données
            personnelles sont détaillées dans notre{" "}
            <Link href="/confidentialite" className="link-underline">
              Politique de confidentialité
            </Link>
            .
          </p>
        </LegalSection>

        <LegalSection number="05" title="Cookies">
          <p>
            Ce site n&apos;utilise aucun cookie publicitaire ni traceur de
            réseaux sociaux. Seuls des cookies strictement nécessaires au
            fonctionnement technique du site peuvent être déposés sur votre
            appareil.
          </p>
        </LegalSection>

        <LegalSection number="06" title="Crédits">
          <p>
            Photographies du salon, de l&apos;équipe et des prestations :
            réalisées pour {site.name}. Logo et identité visuelle : création
            originale {site.name}. Textes et maquettes : {site.name}.
          </p>
        </LegalSection>

        <LegalSection number="07" title="Droit applicable et litiges">
          <p>
            Le présent site est soumis au droit français. En cas de litige, et
            à défaut de résolution amiable, les tribunaux français seront seuls
            compétents.
          </p>
        </LegalSection>
      </div>
    </main>
  );
};

export default MentionsLegalesPage;
