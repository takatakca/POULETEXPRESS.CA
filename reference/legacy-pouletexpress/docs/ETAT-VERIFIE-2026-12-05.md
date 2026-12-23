# Poulet Express — État vérifié au 2026-12-05

Signé : Taktak. Sources lues le 2026-12-05 : dépôt (1 commit, `fcee335`), dossier Drive « Poulet Express », fiche maître Drive « 00 — Po Poulet », fichier Drive `COMPANY-INFORMATION.md`, calendrier `poulet-express.md`, extraits Revenu Québec, feuille de prix à emporter.

Règles de travail en vigueur : aucun achat ; aucun envoi externe sans l'oui de Matt par item ; LIVE seulement (jamais de mode test) ; aucun WordPress ; MongoDB interdit (PostgreSQL sur Coolify seulement).

## 1. Ce qui est vérifié

| Sujet | État | Source |
|---|---|---|
| Dépôt | README + `COMPANY-INFORMATION.md` (v3), aucun code, 0 issue, 0 PR, branche `main` seule | GitHub |
| Marque | Poulet Express, 15e des 18 franchises, courriel de marque `pouletmtl@gmail.com` | COMPANY-INFORMATION |
| Téléphone | +1 450-999-4999 (tous les restaurants) | COMPANY-INFORMATION |
| Inscription Revenu Québec | Deux demandes transmises le 2026-11-03 par Pierre Lévesque : NDG (réf. 000479987) et Saint-Léonard (réf. 000489982), en vigueur 2026-11-01 | Drive, extraits de confirmation |
| Facturation obligatoire (restauration) | Revenu Québec indique que l'entreprise y est assujettie : il reste à transmettre les renseignements sur les établissements (service en ligne ou formulaire VD-350.52.A) | Drive, extrait NDG |
| Calendrier de contenu janvier 2027 | 31 posts, importé dans `contenu/2027-01-calendrier.md`, validé par `scripts/valider_calendrier.py` (31 posts, 0 erreur, 9 tests) | Drive `poulet-express.md` |
| Feuille de prix à emporter | Existe sur Drive (2026-11-28), interne : « ne pas afficher, ne pas publier ». Non copiée dans ce dépôt public | Drive |

## 2. Conflits non tranchés (règle du groupe : en cas de conflit, STOP et demander à Matt)

1. **Code postal Hochelaga** : le README dit `H1W 3E4`, `COMPANY-INFORMATION.md` dit `H1W 2E6`. Rien n'a été modifié.
2. **Hochelaga lui-même** : la fiche maître Po Poulet classe 3583 Sainte-Catherine E « DO-NOT-USE comme emplacement actuel » (pause ou fermé, non tranché). Le README Poulet Express le liste pourtant comme emplacement. Les inscriptions Revenu Québec de Poulet Express ne couvrent que NDG et Saint-Léonard.
3. **Heures à NDG** : `COMPANY-INFORMATION.md` v3 (2026-10-31) limite l'exception 16:00–3:00 à PPP NDG ; la fiche maître Po Poulet rapporte une règle de Pierre du 2026-11-05 : mêmes heures par local, donc NDG = 16:00–3:00 pour toutes les marques. Le README affiche 11:00–23:00 pour tous. À trancher avant toute publication d'heures NDG.
4. **Numéro civique NDG** : 6280 contre 6284 (O'Crêpe), noté « non résolu » dans la fiche maître. Le README et les inscriptions fiscales utilisent 6280.
5. **Copie périmée** : le fichier Drive `COMPANY-INFORMATION.md` contient un amendement du 2026-10-31 (soir) absent de ce dépôt (section « Numéros fiscaux »). Je ne l'ai pas copié : le dépôt est public et Matt n'a pas dit de publier des numéros fiscaux ici. Décision de Matt : synchroniser ou non.
6. **Prix à emporter** : la feuille interne indique « prix DoorDash − 30 % » ; `COMPANY-INFORMATION.md` indique prix affiché en succursale, livraison × 1,20, ramassage DoorDash × 1,15. Pas forcément contradictoires (ramassage direct contre plateformes), mais à confirmer avant d'afficher quoi que ce soit.

## 3. Blocages (rien n'a été fait, faute d'autorisation)

| Blocage | Pourquoi | Qui |
|---|---|---|
| Domaine `pouletexpress.ca` | « À commander » : achat interdit sans Matt | Matt |
| Transmission des établissements (facturation obligatoire) à Revenu Québec | Démarche externe officielle, à approuver et à faire par le titulaire | Matt / Pierre |
| Publication des 31 posts de janvier | Envoi externe : besoin de l'oui de Matt par item, plus `{{ADRESSE}}`, `{{TEL}}`, `{{LIEN}}` à remplir par Page (liens Uber Eats / DoorDash du registre `registre-liens-commande.md`, absent du dépôt) | Matt |
| Visuels des posts | Canva FoodHub ou photo réelle : non produits ici | Matt |
| Site pouletexpress.ca | Pas de domaine, pas de menu v3 ni de photos dans le dépôt : rien à construire sans inventer | Matt |

## 4. Fait dans la PR

- `contenu/2027-01-calendrier.md` : copie fidèle du calendrier Drive (UTF-8 propre, 31 posts).
- `scripts/valider_calendrier.py` : contrôle du calendrier (jours/dates, un post par jour, marqueurs, aucun prix, aucune mention Noël, 24/7 ou numéro en dur, offre « Spécial Bol −50 % » sur les posts Bol).
- `tests/test_valider_calendrier.py` : 9 tests, dont les cas d'échec.
- Cette note, et un lien dans le README. Aucun fait d'entreprise du README ni de `COMPANY-INFORMATION.md` n'a été modifié.

Commande de vérification : `python3 -I -m unittest discover -s tests && python3 -I scripts/valider_calendrier.py contenu/2027-01-calendrier.md`

## 5. Prochaines étapes proposées (aucune lancée)

1. Matt tranche les conflits 1 à 4 ; on corrige alors README et fichier maître en une seule passe.
2. Matt donne l'oui par item pour publier le calendrier, après remplissage des marqueurs par Page.
3. Matt commande le domaine ; ensuite seulement, site au standard du groupe (menu catalogue maître v3, alerte fraude « appel en cours »), hébergé sur Coolify, PostgreSQL si une base est nécessaire, sans WordPress.

— Taktak
