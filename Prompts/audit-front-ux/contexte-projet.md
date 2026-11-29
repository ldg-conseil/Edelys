# FICHE PROJET — Edelys Coiffure (contexte pour l'audit front/DA)

## 1. Client & positionnement
- **Client** : salon de coiffure « Edelys Coiffure », 2 Rue Eugène Millet, 91590 La Ferté-Alais — tél. 01 69 90 39 59
- **Segment** : moyen/haut de gamme, salon partenaire & ambassadeur **Kérastase** (Carecoach officiel)
- **Positionnement** : « quiet luxury » — expertise scientifique + moment de déconnexion
- **Cible** : 70 % femmes / 30 % hommes, clientèle exigeante en quête de précision clinique
- **Promesse** : « L'architecture du cheveu »
- **Tone of voice** : élégant, déférent, précis — vocabulaire du soin profond, de la structure, de l'architecture du cheveu
- **Objectif business du site** : prise de RDV en ligne (Planity : https://www.planity.com/edelys-coiffure-91590-la-ferte-alais), appel, visite salon. Instagram : @edelyscoiffure91

## 2. Charte graphique (source of truth : `Direction_Artistique/charte_graphique_v0.md`)

### Palette
| Couleur | Hex | Usage |
|---|---|---|
| Pêche Cuivrée (Rose Gold) | `#E8A382` | accent principal, boutons, surbrillances |
| Noir Charcoal | `#1A1A1A` | texte, fonds sombres |
| Crème | `#FAFAF7` | fond clair principal |
| Grège | `#EAE5DF` | neutre, bordures, texte secondaire |
| Or Laiton | `#D4AF37` | accent métallique (surtout thème sombre, hover) |

### Typographie
- **Titres** : Cormorant Garamond (serif, light, italiques pour les accents)
- **Texte/UI** : Montserrat (sans-serif, light → medium)

### Deux thèmes (next-themes, classe `.dark` sur `<html>`)
- ☀️ **Atelier Clinique** (clair) : fond crème, texte charcoal, accents pêche — pur, clinique, grille éditoriale
- 🌙 **Clair-Obscur Éditorial** (sombre) : fond `#0E0C0A`, accents laiton/rose gold — cinématographique, exclusif

### Éléments éditoriaux attendus
- Numérotation des chapitres `01, 02, 03…` en préfixe des titres
- Ligne décorative fine (or/pêche), watermark géant en filigrane (ex. lettre ou `§`, `404`)
- Grain/texture (léger en clair, plus présent en sombre), bordures fines `border-…/10–15`, coins légèrement arrondis (`rounded-sm`)
- Boutons pilule (`rounded-full`), CTA rempli pêche avec effet de remplissage au hover (`btn-fill`)
- Curseur personnalisé « Halo Doré » (desktop uniquement)

### Photographie
Clair-obscur, reflets/brillance du cheveu, ambiance cosy du salon, portraits d'équipe professionnels et cohérents chromatiquement.

## 3. Stack & architecture
- **Stack** : Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + next-themes + Lucide React
- **App** : `Site_vitrine/` — déploiement Vercel (prod = branche `main`, preview = branches feature)
- **Design tokens** : `Site_vitrine/src/app/globals.css` (`@theme` : couleurs, fonts ; variables CSS par thème clair/sombre dans `:root` / `.dark` ; utilitaires `@utility` : `text-display-xl/lg/md`, `text-eyebrow`, `btn-fill`, `link-underline`, `bg-grain`, `img-zoom`, `text-stroke-number`…)
- **Données** : `Site_vitrine/src/lib/site.ts` (adresse, horaires, téléphone, Planity, Instagram, infos légales `legal.*`)

### Pages (routes)
`/`, `/a-propos`, `/prestations`, `/equipe`, `/contact`, `/mentions-legales`, `/confidentialite`, 404 (`not-found.tsx`), + `sitemap.ts`, `robots.ts`, `opengraph-image.png`, `icon.svg`

### Composants clés
- layout : `Header.tsx` (nav + menu plein écran mobile + toggle thème), `Footer.tsx` (wordmark monumental, liens légaux), `PageHeader.tsx` (en-tête éditorial avec masque)
- sections home : `HeroEditorial`, `SalonChapter`, `ServicesChapter`, `KerastaseChapter`, `GalleryChapter`, `TeamChapter`, `TestimonialBand`
- ui : `Button`, `Typography` (Eyebrow/Heading/Em/Text), `Reveal` (fade-up + MaskReveal), `Marquee`, `CursorHalo`, `ThemeToggle`, `LegalSection`

## 4. État actuel
- Version **V0.4 en preview** (branche `feature/finalisation-prod`) : pages légales + SEO faits, refonte « Atelier Éditorial » en V0.3
- Lint 0 erreur, build OK, 14 routes statiques
- ⚠️ Placeholders à compléter avant prod : `legal.*` (forme juridique, SIRET, TVA, e-mail) et `site.url` dans `site.ts`

## 5. Ce qu'on attend de l'audit
Un rapport priorisé (P0/P1/P2) avec recommandations concrètes (code Tailwind/JSX), focalisé sur : cohérence charte, beauté perçue, fluidité UX, conversion RDV, mobile, accessibilité — voir `prompt.md` pour le format exact.
