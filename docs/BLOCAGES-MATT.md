# Poulet Express — blocages et décisions de Matt (2026-12-10) — signé Taktak

Statut : **NON FINALISÉ à 100 %**. Rien n’est déployé. Aucun achat, aucun envoi externe client, aucun mode test.
PR du clone : #2 (non fusionnée, branche `taktak/clone-ppp-poulet-express`). PR #3 (autre agent, brouillon) : storefront trilingue/auth, ne pas fusionner sans Matt.

## Fait et vérifié (local)
- `tsc` sans erreur · `vitest` 280 réussis / 14 ignorés (bases PostgreSQL) · `node --test tests/catalogue.test.mjs` 4 réussis · `eslint` 0 erreur · `vite build` node-server réussi.
- Serveur de production local : 14 pages (/, /menu, /offers, /rewards, /order, /contact, /about, /franchise, /careers, /marques, /locations, /around-the-web, /support, /faq) répondent 200 sur l’hôte pouletexpress.ca; le texte rendu ne contient plus PPP, pizzeria, Hochelaga, Montréal-Nord, Sainte-Catherine, rôtisserie, « boisson », ni 24/7.
- Retiré : histoire inventée (accueil, /about, /around-the-web, FAQ), fil social PPP, logo/icône PPP Pizzeria (remplacés par un monogramme « PE » provisoire), photos de substitution (remplacées par « PHOTO À VENIR »).
- Données : 450-999-4999 · 6280 Somerled (NDG) · 5839 Jean-Talon E (Saint-Léonard) · 11 h–23 h · « breuvage » · commandes `PE-`.

## Ce que Matt doit fournir
1. Logo officiel (aucun fichier trouvé) · 2. vraies photos de la marque · 3. clés LIVE Clover du marchand, `DATABASE_URL` (PostgreSQL sur Coolify) et jetons admin · 4. domaine pouletexpress.ca (achat réservé à Matt) · 5. liens Google, réseaux, Uber Eats, Skip vérifiés · 6. textes de marque (à propos, offres, récompenses) et règles réelles des offres/rewards.

## Ce que Matt doit décider
1. **Prix** : le site affiche le prix d’affiche v3 (= prix Clover, ramassage). Les relevés du dépôt notent l’ordre « ramassage ×1,15, livraison ×1,20 »; la v3 dit plateforme = affiche ×1,20 et succursale = affiche. Les autres marques appliquent ×1,20/×1,15 aux menus Uber/DoorDash seulement. Aucun multiplicateur n’est codé : à trancher (le changer exige aussi de modifier les prix dans Clover).
2. **Poutine Steak** : 9,00 $ sur le site; v3 = 7,56 $ (succursale) / 10,80 $ (plateforme), article « sans match ».
3. **Palette** : thème CSS hérité de PPP, à valider ou remplacer.
4. **Portée du menu** : le site expose le menu maître v3 complet (pizzas, shawarma, etc.); le rail « marque » (10 plats poulet) vient du code, pas d’une fiche vérifiée. Confirmer les plats de Poulet Express.
5. **Statut DoorDash** magasin 32501399 (« Active (closed) »).
6. **Revenu Québec** : transmission de la facturation obligatoire. 7. **Synchronisation 6280/6284** (O’Crêpe) et numéros fiscaux.
8. **Dépôt public pppmtl** : contient des courriels de facture (signalé par un autre agent) — non copiés ici; à traiter.
9. **Concurrent** : Freakin’ Poulet (6530 Somerled) identifié via annuaires seulement; son site n’a pas été consulté, aucune comparaison rapportée.

## Notes
Le Drive connecté est maintenant le compte promohavana.ca : le dossier Poulet Express et le catalogue v3 n’y sont plus trouvables; la v3 a été lue le 2026-12-06 et le dépôt (data/catalogue-v3.json) en garde la copie.

## Décisions de Matt — 2026-12-10 : « Fais-les toutes, demande-moi-les pas » (corrigé 2e ronde BMBD)

- **Clover : créer les 19 articles v3 manquants (nº 4–22)** (marchand du réseau On2GO.CA, YJ4W50YPJQSQ1). Vérifié le 2026-12-10 sur l’instantané Clover du dépôt (178 articles) : les 22 articles sont ABSENTS — mais seuls 19 se créent : 8 sous-marins 14" (pepperoni 16,00 $ / shawarma 17,50 $ / shish taouk 17,50 $ / steak 16,75 $ / poulet 16,75 $ / gyros 16,75 $ / tacos 16,75 $ / végétarienne 16,00 $), 2 brochettes (poulet et porc, 5,00 $ ; Assiette 15,99 $ / Duo (2) 21,99 $), gâteau entier 58,95 $, cheesecake entier 60,00 $, 7 extras (sauce 1,50 $ / extra garniture salades 3,50 $ / extra sauce burgers 1,00 $ / extra pizza fromage 3,99 $ / garniture 2,00 $ / viande 3,99 $ / substitution petite poutine 4,00 $).
- **Les 3 promos emporter (nº 1–3) NE SE CRÉENT PAS dans Clover** : pizza large 14" 16,99 $ / repas familial 40,99 $ / super familial 59,99 $ — téléphone seulement, restent affichées sur le site.
- **Les 3 bols Choix du Chef sont DÉJÀ dans Clover — ne pas les recréer** : grecque 10,99 $ (S4ER0SF250TRM), César 8,99 $ (GK36S0FD949R4), régulière 6,99 $ (GC1HT080BVSXA). Règle de Matt : bols = promotions / marketing, HORS menu en ligne (ne peuvent pas être achetés en ligne ; menu en ligne = 195 sur 198). Leurs prix Clover diffèrent des prix cités pour BMBD (8,16 $ / 10,49 $) — ne pas toucher sans vérification.
- **Règles site** : 3 promos = téléphone seulement (affichées sur le site, mode ramassage possible) ; 3 bols = marketing hors menu en ligne ; les 19 autres = en ligne.
- **Gâteau Oréo : RESTE À 7,99 $ — rien à corriger dans Clover.** La v3 aligne les gâteaux à 7,99 $ (les 7 autres gâteaux sont à 7,99 $, cheesecakes 8,25 $) et Clover a déjà 7,99 $ (article 9PZ89C9Y5VJA0). L’ancienne consigne « 7,99 $ → 8,00 $ dans Clover » est ANNULÉE (2e ronde BMBD, 2026-12-10). Une consigne initiale erronée (créer les 22 + corriger l’Oréo) a été envoyée au navigateur puis CORRIGÉE avant toute création — vérifier dans son rapport qu’aucune promo n’a été créée et que l’Oréo n’a pas été touché.
- **Logo et photos : librairie ChatGPT de takatak.ca@gmail.com uniquement** — jamais les vieilles photos de Canva. Aucun logo Poulet Express trouvé dans Drive ni en local le 2026-12-10 — en attente de la mission d’extraction de la librairie (déjà lancée).
- **Exécution** : tâche navigateur Clover lancée le 2026-12-10 (compte takatak.ca@gmail.com) — vérifier l’inventaire en direct d’abord (anti-doublon), créer les 19. Le marchand et le catalogue sont partagés : les 19 créés une fois servent Po Poulet, Poulet Express et BMBD. IDs Clover à consigner à son retour.
- **Déploiement (bloqué, noté une fois)** : domaine pouletexpress.ca = achat réservé à Matt ; cible Coolify Poulet Express + PostgreSQL LIVE + clés Clover LIVE + DATABASE_URL = développeur de Matt / propriétaire. Aucune clé lue ni copiée ici.
- **Clover — BLOQUÉ 2026-12-10 ~02:08 EST** : connexion au tableau de bord Clover (takatak.ca@gmail.com) bloquée par le code à 6 chiffres de l’application d’authentification — mot de passe accepté, étape du code non complétée (2 tentatives). RIEN créé ni modifié (aucun des 19, aucune promo, Oréo intact à 7,99 $). Il faut le code actuel de Matt (ou qu’il le tape dans l’onglet ouvert) ; la tâche reprend ensuite : vérifier l’inventaire en direct, créer les 19 (nº 4–22), sans doublon.

## Mise à jour 2026-12-10 (fin d'avant-midi, Taktak)
- CI de la PR #2 : l'échec « Typecheck, lint… » venait d'eslint/prettier sur les .mjs de main (`eslint .`); corrigé et poussé; `tsc`, vitest et node:test passent en local. À reconfirmer sur GitHub après le push.
- Déploiement : pouletexpress.ca répond 502 (aucun hébergement); toujours bloqué — domaine, Coolify, PostgreSQL LIVE, clés Clover (création des 19 articles bloquée par le code 2FA).
- Concurrent : voir docs/ANALYSE-CONCURRENT-2026-12-10.md (comparaison prix/menu/expérience incomplète : site de Freakin' Poulet introuvable).

## Mise à jour 2026-12-10 6 h (Taktak)
- Analyse du concurrent complétée à partir de la page Uber Eats (prix, 16 catégories, offres) : docs/ANALYSE-CONCURRENT-2026-12-10.md. Son site propre reste introuvable.
- État LIVE revérifié : pouletexpress.ca répond toujours 502; PR #2 ouverte, fusionnable, CI verte. Blocages inchangés (2FA Clover, clés, DATABASE_URL, domaine, logo/photos, décisions de Matt).

---

## Audit du site construit — 2026-12-10 (Taktak)

**Fait et vérifié (build de production servi localement, 21 pages internes, toutes en 200, aucun lien interne brisé) :**
- Aucun reste de « PPP », pizzeria, « boisson », 24/7, Hochelaga, Montréal-Nord, anciens téléphones dans le texte rendu.
- Corrigé : la page /locations/saint-leonard affichait « Heures non confirmées » ; elle affiche maintenant « Ouvert tous les jours, de 11 h à 23 h. ».
- Corrigé : le « Bol Choix du Chef » n'est plus mentionné dans la description/mots-clés de la marque (décision de Matt : bols = promotions, hors menu en ligne ; aucun des 3 ids Clover des bols n'est relié à un article du site, donc non commandables en ligne).
- Contrôles locaux : tsc propre, vitest 280 réussis / 14 ignorés (tests PostgreSQL), eslint 0 erreur, build Nitro réussi.

**Toujours bloqué / à décider par Matt (non résolu volontairement) :** Poutine Steak (9,00 $ site vs 7,56 $ succursale / 10,80 $ plateforme) ; ramassage ×1,15 ou prix d'affiche ; création des 19 articles Clover (code 2FA) ; logo officiel et vraies photos (images actuelles = « PHOTO À VENIR ») ; clés Clover LIVE, DATABASE_URL, jetons admin, domaine pouletexpress.ca (502, rien de déployé), liens officiels ; statut DoorDash 32501399 (« Active (closed) ») ; portée du menu affiché (le site expose tout le menu v3, pizza et sous-marins compris) ; 3 promos téléphone seulement (pizza 14" 16,99 $, familial 40,99 $, super familial 59,99 $) : elles figurent encore dans la catégorie « Promos » avec un bouton Ajouter — décision de présentation à confirmer ; Revenu Québec, synchro 6280/6284 ; courriels de factures dans le dépôt public pppmtl (non copiés ici).

— Taktak

---

## Contrôle du 2026-12-15 (Taktak) — avant / pendant / après

**Avant :** PR #2 ouverte, non fusionnée, tête 6d038db. Blocages du 2026-12-10 inchangés.

**Pendant (relu en direct) :**
- CI de la PR #2 sur 6d038db : verte (typecheck/lint/tests/build, PostgreSQL, catalogue). Branche déjà à jour avec main ; aucun commentaire ni revue sur la PR.
- Nouveau : la PR #4 (brouillon, autre agent, branche clone-pppmtl-2026-12-14) propose un clone exact de pppmtl avec la marque « Poulet Poulet », SITE_URL https://pouletexpress.on2go.ca, livraison 5,00 $ et 72 emplacements partagés. Son texte cite Matt (2026-12-14 21:51 EST) et un « merge pré-approuvé » pour CETTE PR après CI verte. Aucun oui documenté ne vise la PR #2.
- Lecture seule : https://pouletexpress.on2go.ca répond 200 (/healthz, /menu, /locations aussi), marque « Poulet Poulet », 193 articles, NDG et Saint-Léonard. C'est un autre déploiement que cette PR ; je ne l'ai ni créé ni modifié. pouletexpress.ca répond toujours 502.

**Après :** aucune fusion, aucun déploiement, aucun code 2FA, aucun achat, aucun envoi externe. Rien inventé.

**Décision requise de Matt (NOUVEAU conflit) :** nom de marque et base de code. La PR #2 (copie rebrandée « Poulet Express », menu v3 complet) et la PR #4 (clone pppmtl « Poulet Poulet ») se contredisent. Matt doit dire laquelle est la référence ; l'autre sera fermée. Je ne fusionne ni l'une ni l'autre sans son oui explicite.

**Toujours bloqué :** Poutine Steak (9,00 $ vs 7,56 / 10,80 $) ; ramassage ×1,15 ou prix d'affiche ; 19 articles Clover (2FA) ; logo et vraies photos ; clés Clover LIVE, DATABASE_URL, jetons admin ; domaine pouletexpress.ca ; liens officiels ; DoorDash 32501399 ; portée du menu ; Revenu Québec ; synchro 6280/6284 ; courriels de factures du dépôt public pppmtl.

— Taktak
