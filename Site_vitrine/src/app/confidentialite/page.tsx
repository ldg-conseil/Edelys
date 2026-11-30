import { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { LegalSection } from "@/components/sections/LegalSection";
import { Em } from "@/components/ui/Typography";
import { site, legal, isFilled } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description:
    "Politique de confidentialité d'Edelys Coiffure : données collectées, finalités, durées de conservation et vos droits RGPD (accès, rectification, effacement).",
  alternates: { canonical: "/confidentialite" },
};

const ConfidentialitePage = () => {
  return (
    <main className="flex-1">
      <PageHeader
        number="07"
        eyebrow="Vos données"
        watermark="§"
        lines={[
          <span key="l1">Politique de</span>,
          <Em key="l2">confidentialité.</Em>,
        ]}
        lead={
          <p>
            {site.name} accorde une grande importance à la protection de vos
            données personnelles. Cette politique décrit, conformément au
            Règlement général sur la protection des données (RGPD) et à la loi
            Informatique et Libertés, quelles données nous collectons et
            comment nous les utilisons.
          </p>
        }
      />

      <div className="max-w-[1400px] mx-auto px-6 md:px-10 pb-24 md:pb-36 flex flex-col gap-14 md:gap-16">
        <LegalSection number="01" title="Responsable du traitement">
          <p>
            Le responsable du traitement est {legal.company}
            {isFilled(legal.legalForm) && <> ({legal.legalForm})</>},{" "}
            {site.address.street}, {site.address.zip} {site.address.city}.
          </p>
          <p>
            Contact : {isFilled(legal.email) ? `${legal.email} — ` : ""}
            {site.phone}
          </p>
        </LegalSection>

        <LegalSection number="02" title="Données collectées">
          <p>
            Selon la manière dont vous interagissez avec nous, nous pouvons
            être amenés à traiter les données suivantes :
          </p>
          <ul className="list-disc list-inside space-y-2 marker:text-peche dark:marker:text-laiton">
            <li>
              Données d&apos;identification et de contact (nom, prénom,
              téléphone, e-mail) lorsque vous nous contactez ou prenez
              rendez-vous ;
            </li>
            <li>
              Informations relatives à votre prise de rendez-vous, gérées par
              notre partenaire de réservation en ligne Planity ;
            </li>
            <li>
              Données de navigation strictement nécessaires au fonctionnement
              du site (adresse IP, type de navigateur, pages consultées).
            </li>
          </ul>
          <p>
            Aucune donnée bancaire n&apos;est collectée par le site. Aucune
            donnée dite « sensible » (santé, origine, opinions…) n&apos;est
            volontairement collectée.
          </p>
        </LegalSection>

        <LegalSection number="03" title="Finalités et bases légales">
          <p>Vos données sont traitées pour :</p>
          <ul className="list-disc list-inside space-y-2 marker:text-peche dark:marker:text-laiton">
            <li>
              répondre à vos demandes de contact et de conseil (base :
              intérêt légitime et mesures précontractuelles) ;
            </li>
            <li>
              gérer vos rendez-vous et votre suivi client (base : exécution du
              contrat de prestation) ;
            </li>
            <li>
              assurer le bon fonctionnement et la sécurité du site (base :
              intérêt légitime).
            </li>
          </ul>
        </LegalSection>

        <LegalSection number="04" title="Durées de conservation">
          <p>
            Les données de contact sont conservées au maximum 3 ans après le
            dernier échange. Les données liées à une prestation (historique de
            rendez-vous) sont conservées 5 ans, durée usuelle de prescription
            en matière de responsabilité civile. Au-delà, elles sont
            supprimées ou anonymisées.
          </p>
        </LegalSection>

        <LegalSection number="05" title="Destinataires des données">
          <p>
            Vos données ne sont ni vendues ni cédées à des tiers. Elles
            peuvent être traitées par :
          </p>
          <ul className="list-disc list-inside space-y-2 marker:text-peche dark:marker:text-laiton">
            <li>l&apos;équipe du salon {site.name} ;</li>
            <li>
              notre hébergeur {legal.host.name} (serveurs situés hors Union
              européenne, encadrés par des garanties appropriées) ;
            </li>
            <li>
              notre plateforme de prise de rendez-vous en ligne (Planity), pour
              la seule gestion de vos rendez-vous.
            </li>
          </ul>
        </LegalSection>

        <LegalSection number="06" title="Sécurité">
          <p>
            Nous mettons en œuvre des mesures techniques et organisationnelles
            appropriées (hébergement sécurisé HTTPS, accès restreint) pour
            protéger vos données contre toute perte, divulgation ou
            modification non autorisée.
          </p>
        </LegalSection>

        <LegalSection number="07" title="Vos droits">
          <p>
            Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de
            rectification, d&apos;effacement, de limitation, d&apos;opposition et de
            portabilité de vos données personnelles.
          </p>
          <p>
            Pour exercer ces droits, contactez-nous à l&apos;adresse{" "}
            {legal.email} ou par téléphone au {site.phone}, en justifiant de
            votre identité. Nous répondons dans un délai d&apos;un mois.
          </p>
          <p>
            Si vous estimez, après nous avoir contactés, que vos droits ne sont
            pas respectés, vous pouvez introduire une réclamation auprès de la{" "}
            <a
              href="https://www.cnil.fr"
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline"
            >
              CNIL
            </a>
            .
          </p>
        </LegalSection>

        <LegalSection number="08" title="Cookies">
          <p>
            Ce site n&apos;utilise aucun cookie publicitaire ni traceur de
            mesure d&apos;audience. Seuls des cookies strictement nécessaires à
            son fonctionnement technique peuvent être déposés, sans
            consentement requis.
          </p>
        </LegalSection>

        <LegalSection number="09" title="Mise à jour de cette politique">
          <p>
            Cette politique peut être amenée à évoluer. Sa date de dernière
            mise à jour est indiquée en haut de page. Nous vous invitons à la
            consulter régulièrement.
          </p>
          <p className="text-charcoal/60 dark:text-grege/60 text-xs">
            Dernière mise à jour : juillet 2026.
          </p>
        </LegalSection>
      </div>
    </main>
  );
};

export default ConfidentialitePage;
