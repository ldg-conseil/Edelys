# Kit léger pour GLM (contourne la limite de PJ)

## Ordre d'envoi (13 PJ max, ~2 Mo au total)
1. **Colle le texte** de `01-prompt-et-contexte.md` dans ton 1er message → 0 PJ
2. **Joins les 12 images** de `captures/` → 12 PJ (~0,9 Mo)
3. **Joins** `02-code-essentiel.md` (tout le code clé condensé : design tokens, layout, header/footer, hero, carte des prestations, 404, données) → 1 PJ

> Si ton interface GLM sait lire les ZIP : upload directement `kit-glm-leger.zip` → 1 seule PJ.

## Captures choisies (12) — ce qui couvre tout l'audit
- home clair/sombre (haut + milieu) : hero, chapitres, animations
- prestations clair/sombre : la carte des tarifs (conversion)
- équipe, contact, 404, mentions légales (full) : desktop 1440px
- home mobile clair + sombre (390px) : responsive

## Preview en ligne (si GLM peut consulter des liens)
https://edelys-git-feature-finalisation-prod-ldg1.vercel.app

## Rappel : résultat attendu
Rapport Markdown : verdict /10, points forts, P0/P1/P2 avec reco concrètes (fichier:ligne, classes Tailwind, snippets), top 5 quick wins, questions ouvertes, checklist de recette. (Détail dans 01-prompt-et-contexte.md)
