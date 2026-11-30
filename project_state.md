# PROJECT STATE: Edelys Coiffure - Digital Transformation
> **Dernière mise à jour :** 2026-07-02 | **Version :** V0.4 (en cours) | **Statut Global :** Finalisation pré-prod sur `feature/finalisation-prod` — preview Vercel en revue, merge sur `main` après validation client (« ok prod »)

---

## 1. VISION & OBJECTIFS
* **Client :** Salon de coiffure "Edelys Coiffure" (Premium, Ambassadrice Kérastase).
* **Objectif global :** Créer un site vitrine moderne et mettre en place une stratégie de community management.

---

## 2. WORKFLOW & STRATÉGIE GIT
* **Collaboration :** Développement itératif "Homme-IA" (Vibe Coding) + Validation Client.
* **Branche active :** `main`
* **Gestion des Branches :** 
  * La branche principale (`main`) représente la version de production.
  * Tous les développements se font sur des branches `feature/<description>`.
* **Cycle de vie :** Des *Releases* taguées à chaque grande étape.

---

## 3. ARCHITECTURE TECHNIQUE
* **Stack Web :** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Lucide React, Framer Motion.
* **Hébergement & CI/CD :** Vercel (Déploiement automatique depuis GitHub).
* **Backend / BDD :** Supabase (prévu pour la V1).

---

## 4. DIRECTION ARTISTIQUE (Source of Truth)
> 📍 **Fichiers de référence :**
> - `Direction_Artistique/Edelys Coiffure - Identite (autonome).html` — 3 directions de design
> - `Direction_Artistique/charte_graphique_v0.md`

### 4.1 Palette chromatique
| Couleur | Hex | Usage |
|---------|-----|-------|
| Pêche Cuivrée (Rose Gold) | `#E8A382` | Accent principal |
| Noir Charcoal | `#1A1A1A` | Texte, fonds sombres |
| Crème | `#FAFAF7` | Fond clair |
| Grège | `#EAE5DF` | Neutre, texte secondaire |
| Or Laiton | `#D4AF37` | Accent métallique, mode sombre |

### 4.2 Typographies
* **Titres :** Cormorant Garamond (serif, light, italiques)
* **Texte :** Montserrat (sans-serif, light à medium)

### 4.3 Thèmes
* **☀️ Atelier Clinique (1b)** — clair, épuré, grille éditoriale, fond crème, texte charcoal, accents pêche
* **🌙 Clair-Obscur Éditorial (1a)** — sombre, cinématographique, fond `#0E0C0A`, accents or laiton/rose gold

### 4.4 Éléments éditoriaux
* Numérotation (01, 02, 03…) en préfixe des titres
* Ligne décorative `rule-accent` (or/pêche)
* Grain/texture adaptatif par thème
* Bordures fines, coins légèrement arrondis

---

## 5. HISTORIQUE & LOG STRATÉGIQUE
* **28/06/2026 :** Initialisation du repo et rédaction de la Charte Graphique V0.
* **29/06/2026 :** Initialisation du projet Next.js avec les design tokens. UI Kit + Page d'Accueil. Release **V0.1**.
* **29/06/2026 :** Création des pages annexes (À Propos, Équipe, Prestations, Contact) + header dropdown. Commit `feat(site): add about/team/services pages + header improvements`.
* **01/07/2026 :** Refonte design complète — intégration des directions 1a (Clair-Obscur) et 1b (Atelier Clinique). Nouveaux tokens CSS, composants éditoriaux, double thème fonctionnel, menu header optimisé. Release **V0.2**.
* **01/07/2026 (soir) :** Génération des 4 portraits d'équipe depuis la photo source (`scripts/crop-team.js` → `public/images/team/`). Corrections ESLint (0 erreur, 0 warning). Mise à jour des fichiers de contexte. Release **V0.2.1**.
* **02/07/2026 :** Refonte graphique complète « Atelier Éditorial » (branche `feature/refonte-studio`) — hero typographique avec révélations masquées, chapitres numérotés (01–05), index éditorial des prestations, chapitre Kérastase en clair-obscur, galerie N&B→couleur, marquee, menu plein écran, curseur Halo Doré, footer wordmark monumental. Carte des prestations façon menu de maison. Correction des portraits d'équipe (les crops V0.2.1 cadraient le plafond — recadrage centré sur les visages). Photos réelles intégrées avec noms sémantiques. Vérification visuelle Chrome headless (light + dark), build & lint OK.
* **02/07/2026 :** Merge de `feature/refonte-studio` dans `main` (PR #3). Suppression définitive des fichiers `recovery-codes.txt` exposés publiquement (`Direction_Artistique/Ressources/` et `Site_vitrine/public/images/`) — **ces codes doivent être considérés comme compromis et régénérés côté fournisseur**, ils restent visibles dans l'historique git. Retouche manuelle des 4 portraits d'équipe (`public/images/team/*.jpg`). Release **V0.3**.
* **02/07/2026 (finalisation pré-prod) :** Branche `feature/finalisation-prod`. **Pages légales** : `/mentions-legales` + `/confidentialite` (style éditorial, composant `LegalSection`) — infos légales en placeholders `[à compléter]` (forme juridique, SIRET, TVA, e-mail) et URL prod `site.url` à confirmer par le client. **SEO** : `metadataBase`, title template `%s | Edelys Coiffure`, OpenGraph/Twitter, canonical par page, `sitemap.ts`, `robots.ts`, `opengraph-image.png` 1200×630 + `icon.svg` + `favicon.ico` générés via `scripts/gen-brand-assets.js` (polices charte OFL dans `scripts/fonts/` + `fonts.conf`), page 404 éditoriale. Lint 0 erreur, build OK (14 routes statiques). Workflow validé : dev local → push branche → preview Vercel → validation → merge `main` = prod.
* **02/07/2026 (kit d'audit GLM) :** Préparation d'un kit d'audit front/DA pour le modèle GLM dans `Prompts/audit-front-ux/` : `prompt.md` (rôle DA/UX + grille d'analyse + format de sortie P0/P1/P2), `contexte-projet.md` (fiche charte/stack), `README.md` (mode d'emploi), `shoot.js` (script Playwright) et **44 captures réelles** du site (`captures/`, desktop 1440px + mobile 390px, thèmes light/dark, 8 pages, ~3,3 Mo en JPG).
* **30/11/2026 :** Audit de sécurité complet + correctifs (PR #5 mergée) : montée Next.js 16.2.9 → 16.4.6 (`npm audit` à 0 vuln), en-têtes HTTP de sécurité (CSP, etc.), CI durcie (actions épinglées par SHA, `npm ci`, gate `npm audit`), `.gitignore` racine, Dependabot. Fusion de `feature/finalisation-prod` dans `main`, branches mergées supprimées. **Purge de `recovery-codes.txt` de tout l'historique git** après révocation des codes côté fournisseur : réécriture `git filter-repo` + push `--force-with-lease` sur toutes les refs (main = `fae70ad`, arbre identique). Reste à faire manuellement : ticket support GitHub pour purger vues raw/caches + refs `refs/pull/*` des anciens commits, activer Secret Scanning / Push Protection dans les Settings.

---

## 6. ROADMAP & BACKLOG
- [x] Initialiser le projet Next.js et configurer Tailwind/Fonts
- [x] Lier le projet à Vercel pour le déploiement continu
- [x] Développer les composants réutilisables UI (Boutons, Navigation, Footer, Logo)
- [x] Construire la page d'accueil avec les animations Framer Motion
- [x] Construire les pages annexes (À Propos, Équipe, Prestations, Contact)
- [x] Intégrer la charte graphique (directions 1a & 1b, design tokens, thèmes clair/sombre)
- [x] Générer les portraits de l'équipe (script crop-team.js → public/images/team/)
- [x] ESLint : 0 erreur, 0 warning
- [x] Refonte graphique complète « Atelier Éditorial » (charte + portail de marque)
- [x] Ajouter les images réelles du salon (photos d'ambiance)
- [ ] Renseigner les vraies infos légales dans `Site_vitrine/src/lib/site.ts` (`legal.*`) et confirmer `site.url` (domaine prod) avant le merge
- [x] Révoquer les codes de récupération exposés (`recovery-codes.txt`) + purge de l'historique git (fait le 30/11/2026 : révocation côté fournisseur, `git filter-repo`, push `--force-with-lease`)
- [x] Créer les pages Mentions légales et Politique de confidentialité *(en preview sur `feature/finalisation-prod`)*
- [x] SEO de base : metadata/OG, sitemap, robots, favicon, page 404 *(en preview sur `feature/finalisation-prod`)*
- [ ] Audit et Stratégie Réseaux Sociaux (Étape 4)
- [ ] Optimisations SEO et performances (audit Lighthouse post-lancement)
- [ ] Intégration Supabase (V1)