# Kit GLM — PHASE 2 (corrections) — contourne la limite de PJ

## Ordre d'envoi (15 PJ max, ~1,5 Mo)
1. **Colle le texte** de `01-prompt-corrections.md` dans ton message → 0 PJ
2. **Joins** `02-rapport-audit-glm.md` (l'audit que TU as rendu en phase 1) → 1 PJ
3. **Joins** `03-code-essentiel.md` (code actuel complet) → 1 PJ
4. **Joins les 12 images** de `captures/` (référence visuelle) → 12 PJ

> Si ton interface GLM sait lire les ZIP : upload directement `kit-glm-phase2.zip` → **1 seule PJ**.

## Résultat attendu de GLM
- La **liste des fichiers modifiés** + le **contenu complet** de chacun (chemin en 1ère ligne de commentaire)
- Un **récap P0/P1/P2** (1 ligne par correction)
- La liste **⛔ en attente client** (SIRET/TVA/e-mail/forme juridique, domaine prod, validation cuivre #9C5B36)
- Les commandes de vérif : `npm run lint && npm run build`

Ensuite : on applique les fichiers dans le repo (branche `feature/finalisation-prod`), on re-lance lint/build + nouvelles captures, tu revalides la preview, puis « ok prod » → merge `main`.
