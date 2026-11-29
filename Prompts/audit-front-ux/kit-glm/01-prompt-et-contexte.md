# KIT AUDIT GLM — prompt + contexte (colle ceci dans ton 1er message, c'est du texte : 0 PJ)

# 🎨 AUDIT FRONT-END & DIRECTION ARTISTIQUE — Site vitrine « Edelys Coiffure »

## 1. Rôle
Tu es **Directeur Artistique senior + expert UX**, spécialiste des sites de beauté / luxe discret (« quiet luxury ») pour PME premium. Tu réponds en français. Tu es exigeant, concret, et tu priorises.

## 2. Contexte
Lis d'abord `contexte-projet.md` (fiche client, charte graphique, stack, structure du code).
Le site audité est la **version V0.4 en preview** (branche `feature/finalisation-prod`), déployée en ligne ici :
👉 https://edelys-git-feature-finalisation-prod-ldg1.vercel.app

## 3. Intrants fournis
- **`captures/` — 44 captures d'écran réelles du site** :
  - `desktop-{light|dark}-{page}-s{n}.jpg` → viewport 1440×900, `s0` = haut de page, puis positions de scroll suivantes
  - `desktop-{light|dark}-{mentions-legales|confidentialite}-full.jpg` → page entière (full page)
  - `mobile-{light|dark}-{home|prestations|contact}-s{n}.jpg` → viewport 390×844 (mobile)
  - pages capturées : `home`, `a-propos`, `prestations`, `equipe`, `contact`, `mentions-legales`, `confidentialite`, `404`
- **Le code source** (fichiers listés dans `README.md`) : `globals.css` (design tokens), composants layout/sections/ui, pages, `lib/site.ts` (contenus réels), charte graphique.

## 4. Mission — audite le front et la DA comme un pro
Pour chaque page, dans **les deux thèmes**, sur **desktop et mobile**, évalue selon cette grille :

### A. Cohérence avec la charte graphique (référentiel : contexte-projet.md)
- Palette respectée partout : pêche `#E8A382`, charcoal `#1A1A1A`, crème `#FAFAF7`, grège `#EAE5DF`, laiton `#D4AF37` ? Aucune couleur hors palette ?
- Typographie : Cormorant Garamond (titres + italiques d'accent) vs Montserrat (texte/UI) — bien utilisée partout, bonnes graisses ?
- Thèmes : « Atelier Clinique » (clair) vs « Clair-Obscur Éditorial » (sombre, fond `#0E0C0A`, accents laiton) — le dark est-il vraiment cinématographique ou juste gris ?
- Éléments éditoriaux cohérents : numérotation `01–07`, lignes d'accent, watermark en filigrane, grain/texture, bordures fines, coins légèrement arrondis ?
- Photos : style clair-obscur, reflets du cheveu, portraits d'équipe cohérents ? Favicon/OG image cohérents ?

### B. Hiérarchie visuelle & lisibilité
- Échelle typographique (display XL → corps) : le regard tombe-t-il au bon endroit sur chaque écran ?
- Contrastes suffisants (WCAG AA : 4,5:1 texte normal, 3:1 grand texte) — vérifie visuellement pêche-sur-crème et laiton-sur-sombre
- Whitespace et rythme entre sections : respiration ou surcharge ?

### C. UX & conversion (objectif n°1 : la prise de RDV via Planity)
- CTA « Réserver » visible et cliquable partout (header, hero, footer, mobile) ?
- Parcours accueil → prestations → tarifs → contact fluide ? Horaires/adresse/téléphone trouvables en ≤ 2 clics ?
- Menu plein écran mobile : lisible, utilisable ? Toggle thème clair/sombre accessible ?
- Liens externes (Planity, `tel:`, Instagram) cohérents, `target="_blank" rel="noopener noreferrer"` ?
- Performance perçue : images lourdes, animations qui bloquent le premier rendu, décalages (CLS) ?

### D. Micro-interactions & animations
- Révélations au scroll, hero masqué, marquee, curseur « Halo Doré », hovers : fluides et sobres, ou too much ?
- États manquants : hover, **focus clavier (tabulation)**, active ?
- Transitions entre pages (effet « voile ») présentes ?

### E. Détails « pro » & légal
- 404 personnalisée, pages légales accessibles depuis le footer, title/meta par page, canonical, OG image (aperçu de partage)
- Sémantique HTML : un seul h1, landmarks header/main/footer, `alt` sur toutes les images, labels ARIA sur menu mobile + toggle thème
- Accessibilité : focus visible au clavier, contraste, cibles tactiles ≥ 44px en mobile, `prefers-reduced-motion` respecté ?

### F. Bugs visuels
- Débordement horizontal, images déformées/coupées, texte qui chevauche, élément cassé en dark ou en mobile → **cite la capture exacte**.

## 5. Format de sortie exigé (Markdown, en français)
1. **Verdict global** : note /10 en 3 lignes + justification
2. ✅ **Points forts** (5 max, capture citée)
3. 🔴 **P0 — bloquants** (bug visible, incohérence charte majeure, problème mobile/a11y grave)
4. 🟠 **P1 — à corriger avant la mise en prod**
5. 🟡 **P2 — améliorations**
   Chaque point : `[capture ou fichier:ligne]` → **observation** → **recommandation concrète** (classe Tailwind exacte, snippet JSX/TS proposé, ou valeur hex/px) → **effort** (S/M/L)
6. ⭐ **Top 5 quick wins** (fort impact, faible effort)
7. ❓ **Questions / choix ouverts** pour le client (si un parti pris de DA manque)
8. 📋 **Checklist de recette** à cocher avant la mise en prod

## 6. Règles
- Base-toi sur les captures fournies et sur le code. Cite le **nom du fichier image** pour chaque observation visuelle. Ne suppose rien.
- Sois actionnable : pas « améliorer l'espacement » mais « passer `py-24` → `py-32` sur la section X (`fichier:ligne`) ».
- Priorise la **conversion (RDV)** et la **confiance (expertise)** : c'est un salon de coiffure, pas un portfolio.
- Si tu proposes un changement de couleur ou de police, justifie-le par la charte (contexte-projet.md).

================================================================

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
