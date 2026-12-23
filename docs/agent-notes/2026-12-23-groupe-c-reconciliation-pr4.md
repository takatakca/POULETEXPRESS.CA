# Réconciliation PR #4 — groupe C (2026-12-23)

Matt 2026-12-23 09:35 EST : tout fusionner, PR zéro, déploiements inclus.
Intégration #5 fusionnée d'abord (a0b60116). Clone #4 dirty : 240 conflits add/add
(main contient déjà le clone via #2 + intégration #5).
Résolution : main gagne sur les fichiers communs, fichiers uniques du clone préservés
(docs, locations-72, données), sauf 20 fichiers src/tests du clone incompatibles avec
main (ES/hochelaga/receipt non portés dans le rebrand Poulet Express) retirés — ils
restent dans l'historique de la branche/PR #4. Images binaires : version main reprise
via update branch. Tests locaux : typecheck 0, tests 290 passés/15 skipped, lint 0
erreur, build OK.
— Taktak, 2026-12-23
