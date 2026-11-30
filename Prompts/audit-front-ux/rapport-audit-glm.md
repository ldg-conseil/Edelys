# 🎨 AUDIT FRONT-END & DIRECTION ARTISTIQUE — Edelys Coiffure (V0.4 preview)
> Rapport rendu par GLM (phase 1). Méthode : code de la branche `feature/finalisation-prod` (commit efeaaab) + analyse visuelle de 16 captures sur 44 (`Prompts/audit-front-ux/captures/`), couvrant home/prestations/contact/404 en light+dark, desktop+mobile ; pages légales et a-propos auditées via le code. Chaque observation cite capture ou `fichier:ligne`.

## 1. Verdict global : 7,5 /10
La direction artistique « Atelier Éditorial » est remarquablement exécutée : palette respectée à ~98 %, dark mode réellement cinématographique, grille éditoriale (numéros, filigranes, grain) cohérente sur tout le site. Mais le site n'est pas prêt pour la prod : mentions légales avec placeholders visibles `[SIRET à compléter]`, échecs WCAG AA sur les accents pêche-sur-crème et les textes « faint », et focus clavier invisible sur les CTA principaux. Ce sont des corrections rapides — rien ne remet en cause la DA.

## 2. ✅ Points forts
- Dark mode réellement cinématographique — fond `#0E0C0A` chaud, accents laiton, cadre doré décalé autour du portrait, grain plus présent : `desktop-dark-home-s0.jpg`, `desktop-dark-404-s0.jpg` (watermark « 404 » en filigrane détourné, très réussi).
- Hiérarchie du hero clair impeccable — `text-display-xl` dominant, eyebrow « Salon de coiffure — La Ferté-Alais », badge vertical « Carecoach Kérastase », légende « Fig. 01 » : `desktop-light-home-s0.jpg` (`HeroEditorial.tsx`).
- CTA « Réserver » omniprésent et correct — header (`Header.tsx:100`), hero (`HeroEditorial.tsx:97`), menu mobile (`Header.tsx:168`), panneau contact full-width (`contact/page.tsx:135`), footer (`Footer.tsx:31`), tous avec `target="_blank" rel="noopener noreferrer"`.
- Carte des prestations lisible et premium — prix alignés à droite, lignes fines, fourchettes « 26 – 41 € » claires : `desktop-light-prestations-s0.jpg`, `desktop-light-prestations-s1.jpg`.
- 404 et pages légales on-brand — « Cette page s'est évaporée. » + watermark, pages légales dans le footer (`Footer.tsx:135-140`), title/meta par page, `sitemap.ts`/`robots.ts`/OG présents.

## 3. 🔴 P0 — Bloquants

### P0.1 — Mentions légales avec placeholders visibles en prod
`[mentions-legales/page.tsx:41-56]` + `[confidentialite/page.tsx:39]` → `legal.legalForm`, `legal.siret`, `legal.tva`, `legal.email` (`site.ts:48-52`) rendent littéralement « SIRET : [SIRET à compléter] » en ligne. Obligation légale française non satisfaite + perte de confiance.
**Reco** : faire compléter par le client AVANT merge (SIRET, forme, TVA, e-mail). Supprimer tout affichage si vide : `{legal.siret && <p>SIRET : {legal.siret}</p>}`. Effort : S (donnée client dépendante).

### P0.2 — Échecs WCAG AA : pêche-sur-crème et textes « faint »
`[desktop-light-contact-s0.jpg]` texte gris clair peu contrasté ; `[desktop-dark-prestations-s0.jpg]` texte gris sur noir difficile.
Mesuré : pêche `#E8A382` sur crème `#FAFAF7` ≈ 2,0:1 (< 3:1 requis même en grand texte) — concerne `Em` italique du h1, « Notre signature », eyebrows pêche (`HeroEditorial.tsx:105, :143`). `text-charcoal/40–45` sur crème ≈ 2,4–2,9:1, `text-creme/35–40` sur footer sombre ≈ 2,5–2,9:1 (`Footer.tsx:73,103,124`, `contact/page.tsx:101`).
**Reco** :
- Accents texte en thème clair : réserver la pêche aux boutons/lignes/fonds ; pour le texte accentué, soit `text-charcoal` + `decoration-peche`, soit valider avec le client un cuivre foncé dérivé `#9C5B36` (≈ 5,4:1 sur crème) — voir §7.
- Passer tous les `text-charcoal/40|45` → `text-charcoal/60` et `text-creme/35|40` → `text-creme/60`. Effort : M.

### P0.3 — Navigation clavier cassée : aucun focus visible sur les CTA `<a>` + pas de skip-link
`[layout.tsx:63-70]` → pas de lien « Aller au contenu ». Tous les CTA « Réserver » sont des `<a>` bruts (`HeroEditorial.tsx:97`, `Header.tsx:100`, `Footer.tsx:31`, `not-found.tsx:41`) : seul `Button.tsx:28` a `focus-visible:ring-*`.
**Reco** : classe partagée (ex. `cta-edelys`) avec `focus-visible:ring-2 focus-visible:ring-peche dark:focus-visible:ring-laiton focus-visible:ring-offset-2 ...` appliquée aux CTA ; skip-link dans `layout.tsx` avant `<Header>` (`<a href="#main" className="sr-only focus:not-sr-only ...">Aller au contenu</a>` + `<main id="main">`). Effort : S/M.

### P0.4 — `site.url` erroné → canonical/OG/sitemap faux
`[site.ts:8]` → `url: "https://edelys.vercel.app"` alimente `metadataBase` (`layout.tsx:21`), canonical, OG et `sitemap.ts`.
**Reco** : obtenir le domaine final du client avant merge. Effort : S (donnée client dépendante).

## 4. 🟠 P1 — À corriger avant mise en prod
- **P1.1** Page contact : téléphone et horaires hors du premier écran desktop (`contact/page.tsx:71-96`) → remonter un mini-bandeau `tel:` cliquable sous le lead. Effort : S.
- **P1.2** Animations d'entrée du hero : 2,1 s avant lisibilité complète, sans `prefers-reduced-motion` (`HeroEditorial.tsx:32-36,46,56,68,160` ; `Reveal.tsx:70-80` n'utilise pas `useReducedMotion`) → réduire les délais mobile et brancher `useReducedMotion()` pour désactiver rideau/masques. Effort : M.
- **P1.3** Menu mobile : pas de piège de focus ni fermeture Échap (`Header.tsx:39-46,70-79`) → focus 1er lien à l'ouverture, `keydown` Escape ferme, retour focus au burger. Effort : S.
- **P1.4** Watermark invisible en thème clair (`--stroke-text: rgba(26,26,26,0.14)`, `globals.css:64`) → passer à `0.22`. Effort : S.
- **P1.5** ThemeToggle : bouton SSR inerte focusable, cible 36 px < 44 px, pas d'`aria-pressed` (`ThemeToggle.tsx:22-31,36`) → placeholder SSR `aria-hidden tabIndex={-1}`, cible ≥ 44 px, `aria-pressed` + label dynamique. Effort : S.
- **P1.6** Footer : Instagram en majuscules lu comme un e-mail (`Footer.tsx:104-108`) → afficher « Instagram — @edelyscoiffure91 » en `text-xs` normal-case. Effort : S.

## 5. 🟡 P2 — Améliorations
- **P2.1** Eyebrows `text-[8px]/[9px]` à la limite sur mobile → `text-[10px]` en mobile. Effort : S.
- **P2.2** 1er écran équipe = seulement le titre (vide sous `pt-48`, `PageHeader.tsx:29`) → réduire le padding ou ajouter une ligne d'accroche. Effort : S.
- **P2.3** `contact/page.tsx:154-156` : « 4,9/5 sur 643 avis » → « 4,9/5 — 643 avis Google ». Effort : S.
- **P2.4** `overflow-x-hidden` sur `<body>` (`layout.tsx:70`) masque les débordements horizontaux → auditer en recette avec `overflow-x: clip` retiré temporairement. Effort : S.
- **P2.5** `btn-fill` (`globals.css:177-194`) : ajouter `transition: transform` sous `prefers-reduced-motion: reduce` et désactiver `translateY(-2px)`. Effort : S.
- **P2.6** Image hero floue en mobile sombre → `sizes` mobile à une source ≥ 780 px (`HeroEditorial.tsx:126`). Effort : S.
- **P2.7** Effet « voile » entre pages prévu par la charte (`--ease-curtain` défini `globals.css:44` mais jamais utilisé) → `template.tsx` avec rideau clip-path. Effort : M.

## 6. ⭐ Top 5 quick wins
1. Compléter `legal.*` + `site.url` (`site.ts:8,48-52`) — lève 2 P0.
2. Classe `focus-visible` partagée sur les 5 CTA `<a>` — lève le P0 clavier.
3. `/40` → `/60` sur charcoal et creme dans footer/contact — +1 pt AA.
4. `--stroke-text` clair `0.14` → `0.22` (`globals.css:64`) — le filigrane réapparaît en clair.
5. Skip-link dans `layout.tsx` — a11y structurelle.

## 7. ❓ Questions / choix ouverts pour le client
- Accent texte en thème clair : pêche `#E8A382` échoue WCAG en texte. Valide-t-on un cuivre foncé dérivé `#9C5B36` (~5,4:1 sur crème) pour les accents textuels, en gardant `#E8A382` pour boutons/lignes ? (Mise à jour de `charte_graphique_v0.md` à prévoir.)
- Domaine final de prod — bloque canonical/OG/sitemap.
- Téléphone dans le hero (`HeroEditorial.tsx:163` affiche adresse + note Google, pas le n°) : veut-on un `tel:` cliquable en 1er écran ?
- Rideau d'entrée : garder l'effet « voile de crème » complet ou version raccourcie (< 0,6 s) priorité conversion ?

## 8. 📋 Checklist de recette avant mise en prod
- [ ] `legal.*` complétés et vérifiés sur `/mentions-legales` ET `/confidentialite` (2 thèmes)
- [ ] `site.url` = domaine final ; canonical + OG testés (Open Graph Debugger + `<head>` en prod)
- [ ] Tabulation complète au clavier (clair + sombre) : focus visible partout, ordre logique, menu mobile refermable via Échap
- [ ] Contraste vérifié (Lighthouse a11y ≥ 95, 0 erreur « contrast ratio ») sur les 8 pages × 2 thèmes
- [ ] iPhone 390 px : cibles ≥ 44 px (burger, toggle thème, liens footer), pas de scroll horizontal
- [ ] `prefers-reduced-motion: reduce` : rideau, marquee, révélations désactivés, contenu immédiatement lisible
- [ ] Planity : parcours complet CTA (header/hero/menu/footer/contact) depuis mobile
- [ ] `tel:01 69 90 39 59` testé depuis un mobile
- [ ] Instagram affiché correctement (`@edelyscoiffure91`, libellé clair)
- [ ] 404 testée (2 thèmes + mobile), watermark visible en clair
- [ ] `/sitemap.xml` et `robots.txt` vérifiés avec URLs finales ; favicon + OG image OK dans un partage WhatsApp/iMessage réel
- [ ] Lighthouse mobile : Performance ≥ 85, LCP hero < 2,5 s, CLS < 0,05
- [ ] Page légale full relue par le client avant publication

---
*Note de couverture : 16 captures sur 44 analysées visuellement en détail (limite d'outils de la session) ; les pages a-propos et légales full ont été auditées via le code source. Aucune couleur hors palette détectée : dark `#0E0C0A`/`#161310` + laiton, clair crème/grège + pêche, Cormorant Garamond light/italic en titres et Montserrat en UI partout — la charte est structurellement respectée ; les corrections proposées sont des ajustements de contraste et d'accessibilité, pas des partis-pris de DA.*
