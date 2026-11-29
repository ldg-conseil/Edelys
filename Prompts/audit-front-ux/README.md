# 📦 Kit d'audit front/UX pour GLM — Edelys Coiffure

Ce dossier contient tout ce qu'il faut envoyer au modèle **GLM** pour auditer le front-end et la direction artistique du site (branche `feature/finalisation-prod`, V0.4 en preview).

## 📤 Ordre d'envoi à GLM (copier-coller / joindre dans cet ordre)

1. **`prompt.md`** — le prompt principal (rôle, grille d'analyse, format de sortie exigé)
2. **`contexte-projet.md`** — fiche projet + charte graphique + stack + structure
3. **Toutes les images de `captures/`** (44 fichiers `.jpg`) — captures réelles du site :
   - `desktop-{light|dark}-{page}-s{n}.jpg` = desktop 1440×900, `s0` = haut de page
   - `desktop-{light|dark}-{mentions-legales|confidentialite}-full.jpg` = page entière
   - `mobile-{light|dark}-{home|prestations|contact}-s{n}.jpg` = mobile 390×844
   - pages : home, a-propos, prestations, equipe, contact, mentions-legales, confidentialite, 404
4. **Le code source** (depuis la racine du repo), dans cet ordre de priorité :
   - `Site_vitrine/src/app/globals.css` (design tokens, thèmes, utilitaires)
   - `Site_vitrine/src/app/layout.tsx`
   - `Site_vitrine/src/components/layout/Header.tsx`, `Footer.tsx`, `PageHeader.tsx`
   - `Site_vitrine/src/components/sections/*.tsx` (HeroEditorial, SalonChapter, ServicesChapter, KerastaseChapter, GalleryChapter, TeamChapter, TestimonialBand, LegalSection)
   - `Site_vitrine/src/components/ui/*.tsx` (Button, Typography, Reveal, Marquee, CursorHalo, ThemeToggle)
   - `Site_vitrine/src/app/page.tsx` + `a-propos/`, `prestations/`, `equipe/`, `contact/`, `mentions-legales/`, `confidentialite/`, `not-found.tsx`
   - `Site_vitrine/src/lib/site.ts`
   - `Direction_Artistique/charte_graphique_v0.md`
   - `project_state.md`

👉 URL de la preview en ligne (si GLM peut consulter des liens) : https://edelys-git-feature-finalisation-prod-ldg1.vercel.app

## 🎯 Résultat attendu
Un rapport Markdown (format exigé dans `prompt.md`) : verdict /10, points forts, **P0 / P1 / P2** avec recommandations concrètes (classes Tailwind, snippets, `fichier:ligne`), top 5 quick wins, questions ouvertes, checklist de recette avant prod.

## 🔁 Régénérer les captures (si le site évolue)

```bash
cd Site_vitrine
npm i --no-save playwright
npm run build
npx next start -p 3100 &
SITE_URL=http://localhost:3100 NODE_PATH=$PWD/node_modules node ../Prompts/audit-front-ux/shoot.js
# les fichiers existants dans captures/ sont ignorés : supprimer captures/ pour tout refaire
```

`shot.js` utilise Chromium headless (playwright) ; dans un conteneur sans libs système, prévoir `LD_LIBRARY_PATH` + `FONTCONFIG_FILE` (voir historique de session).
