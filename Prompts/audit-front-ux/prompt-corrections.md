# 🛠 PHASE 2 — CORRECTIONS — Site Edelys Coiffure (suite de ton audit)

## 1. Rôle
Tu es **développeur front-end senior**, expert Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS v4 + Framer Motion. Tu viens de réaliser l'audit ci-joint (`02-rapport-audit-glm.md`, verdict 7,5/10). Ta mission maintenant : **produire les corrections** de ton propre rapport.

## 2. Intrants fournis
- `02-rapport-audit-glm.md` — **ton** rapport d'audit (P0/P1/P2, quick wins, questions ouvertes)
- `03-code-essentiel.md` — le code source actuel, fichiers complets avec leurs chemins
- `captures/` — 12 captures de référence (desktop 1440px + mobile 390px, thèmes light/dark)
- La charte « Atelier Éditorial » est décrite dans le contexte de l'audit phase 1 : palette `#E8A382 / #1A1A1A / #FAFAF7 / #EAE5DF / #D4AF37`, Cormorant Garamond (titres) + Montserrat (UI), thèmes clair (Atelier Clinique) / sombre (Clair-Obscur `#0E0C0A` + laiton), éléments éditoriaux (numérotation, filigranes, grain, bordures fines).

## 3. Mission — périmètre des corrections
- 🔴 **P0 (obligatoires)** : P0.1 placeholders légaux, P0.2 contrastes WCAG AA, P0.3 focus clavier + skip-link, P0.4 `site.url` (voir consigne §4)
- 🟠 **P1 (obligatoires)** : P1.1 à P1.6
- ⭐ **quick wins** + 🟡 **P2 simples** : P2.1, P2.2, P2.3, P2.5, P2.6 si triviaux ; P2.4 = note d'audit seulement (ne change rien) ; **P2.7 (rideau de page `template.tsx`)** : inclus-le UNIQUEMENT si tu es sûr que la navigation ne casse pas — sinon mets-le en « reporté » avec la raison

## 4. Consignes techniques (à respecter impérativement)
- Stack : Next.js 16 App Router, React 19, TS strict, Tailwind CSS **v4**, Framer Motion, next-themes (thème sombre = classe `.dark` sur `<html>`, déjà en place via `@variant dark` dans `globals.css`). **Aucune nouvelle dépendance.**
- Toute modif doit fonctionner en **clair ET sombre** (`dark:` variants).
- Tailwind v4 : nouveaux utilitaires via `@utility` dans `globals.css` si besoin ; tokens via `@theme`.
- Le code doit passer **`npm run lint` (0 erreur 0 warning)** et **`npm run build`**.
- Accessibilité : WCAG AA (4,5:1 texte normal, 3:1 grand texte), `focus-visible` sur tous les interactifs, ARIA sur menu mobile + toggle thème, `prefers-reduced-motion` respecté (`useReducedMotion()` de framer-motion).
- **P0.2 contraste** : en thème clair, réserve la pêche `#E8A382` aux fonds/boutons/lignes décoratives. Pour les accents **textuels** en clair (`Em` des titres, eyebrows pêche), ajoute le token `--color-cuivre: #9C5B36` dans `@theme` et utilise `text-cuivre` (≈5,4:1 sur crème) — flague « à valider par le client » dans ton récap. En sombre, garde le laiton `#D4AF37` (contraste OK sur `#0E0C0A`). Remonte `text-charcoal/40|45` → `/60` et `text-creme/35|40` → `/60` là où c'est du texte.
- **P0.1 placeholders légaux** : on n'a pas encore les vraies valeurs → rends chaque ligne conditionnelle dans les pages légales : n'affiche « SIRET : … » que si la valeur ne contient pas `[`. Garde les placeholders dans `site.ts` (à remplir avant prod).
- **P0.4** : ne change PAS `site.url` (domaine à confirmer par le client) — liste-le dans « en attente client ».
- **P1.2** : hero — délais réduits en mobile, `useReducedMotion()` désactive rideau + masques si `prefers-reduced-motion`.
- **P1.3** : menu mobile — focus sur le 1er lien à l'ouverture, Échap ferme, retour du focus sur le burger à la fermeture.
- **P1.5** : ThemeToggle — placeholder SSR `aria-hidden tabIndex={-1}`, cible ≥ 44×44 px, `aria-pressed` + `aria-label` dynamique.
- **P2.6** : `sizes` de l'image hero en mobile → source ≥ 780 px de large.
- Ne touche pas au contenu éditorial (textes marketing) sauf P2.3.
- Garde le style du code existant : composants fonctionnels, commentaires-bannière en français, nommage en place.

## 5. Format de sortie exigé (Markdown, en français)
1. **Liste des fichiers modifiés** (chemins relatifs depuis `Site_vitrine/`)
2. Pour **chaque fichier modifié** : son **contenu complet** dans un bloc de code, avec le chemin en 1ère ligne de commentaire (ex. `// Site_vitrine/src/components/layout/Header.tsx`). **Fichiers complets uniquement, pas de diffs partiels.** Si un fichier est créé (ex. `template.tsx`), marque-le « NOUVEAU ».
3. **Récap des changements** : 1 ligne par point P0/P1/P2 traité
4. **⛔ En attente client (bloquant prod)** : `legal.*` (forme juridique, SIRET, TVA, e-mail), `site.url` (domaine final), validation du cuivre `#9C5B36` comme accent textuel clair
5. **Vérifications à lancer** : `cd Site_vitrine && npm run lint && npm run build`, + ce qu'il faut re-vérifier visuellement (thèmes, mobile, clavier)
6. **Reporté volontairement** et pourquoi (ex. P2.7)

## 6. Règles
- Ne casse rien : si une reco est risquée, applique la version minimale sûre et explique en 1 ligne.
- Un seul nouveau token couleur max (`--color-cuivre`) ; sinon réutilise des opacités existantes.
- Si tu découvres un bug non listé en lisant le code, corrige-le et ajoute-le au récap (marqué « bonus »).
- Réponds en français, sois chirurgical.
