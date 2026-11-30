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

/* Vrai si la valeur légale est renseignée, faux si c'est encore un placeholder « [à compléter] » */
export const isFilled = (value: string): boolean => !value.includes("[");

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
