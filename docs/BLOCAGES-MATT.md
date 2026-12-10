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

## Décisions de Matt — 2026-12-10 : « Fais-les toutes, demande-moi-les pas »

- **Clover : créer TOUS les articles v3 manquants** (marchand du réseau On2GO.CA, YJ4W50YPJQSQ1). Vérifié le 2026-12-10 sur l’instantané Clover du dépôt (178 articles) : les 22 articles sont ABSENTS — 3 promos emporter (pizza large 14" 16,99 $ / repas familial 40,99 $ / super familial 59,99 $), 8 sous-marins 14" (pepperoni 16,00 $ / shawarma 17,50 $ / shish taouk 17,50 $ / steak 16,75 $ / poulet 16,75 $ / gyros 16,75 $ / tacos 16,75 $ / végétarienne 16,00 $), 2 brochettes (poulet et porc, 5,00 $ ; Assiette 15,99 $ / Duo (2) 21,99 $), gâteau entier 58,95 $, cheesecake entier 60,00 $, 7 extras (sauce 1,50 $ / extra garniture salades 3,50 $ / extra sauce burgers 1,00 $ / extra pizza fromage 3,99 $ / garniture 2,00 $ / viande 3,99 $ / substitution petite poutine 4,00 $).
- **Les 3 bols Choix du Chef sont DÉJÀ dans Clover — ne pas les recréer** : grecque 10,99 $ (S4ER0SF250TRM), César 8,99 $ (GK36S0FD949R4), régulière 6,99 $ (GC1HT080BVSXA). Règle de Matt : bols = promotions / marketing, HORS menu en ligne (ne peuvent pas être achetés en ligne). Leurs prix Clover diffèrent des prix cités pour BMBD (8,16 $ / 10,49 $) — ne pas toucher sans vérification.
- **Règles site** : 3 promos = téléphone seulement (affichées sur le site, mode ramassage possible) ; 3 bols = marketing hors menu en ligne ; les 19 autres = en ligne.
- **Gâteau Oréo : 7,99 $ → 8,00 $ dans Clover** (même prix que les autres gâteaux ; article existant 9PZ89C9Y5VJA0).
- **Logo et photos : librairie ChatGPT de takatak.ca@gmail.com uniquement** — jamais les vieilles photos de Canva. Aucun logo Poulet Express trouvé dans Drive ni en local le 2026-12-10 — en attente de la mission d’extraction de la librairie (déjà lancée).
- **Exécution** : tâche navigateur Clover lancée le 2026-12-10 (compte takatak.ca@gmail.com) — vérifier l’inventaire en direct d’abord (anti-doublon), créer les 22 absents, corriger l’Oréo à 8,00 $. Le marchand et le catalogue sont partagés : les 22 créés une fois servent Po Poulet, Poulet Express et BMBD. IDs Clover à consigner à son retour.
- **Déploiement (bloqué, noté une fois)** : domaine pouletexpress.ca = achat réservé à Matt ; cible Coolify Poulet Express + PostgreSQL LIVE + clés Clover LIVE + DATABASE_URL = développeur de Matt / propriétaire. Aucune clé lue ni copiée ici.
