# Poulet Express — blocages et décisions de Matt (2026-12-10) — signé Taktak

Statut : **NON FINALISÉ à 100 %**. Rien n'est déployé. Aucun achat, aucun envoi externe client, aucun mode test.
PR du clone : #2 (non fusionnée, branche `taktak/clone-ppp-poulet-express`). PR #3 (autre agent, brouillon) : storefront trilingue/auth, ne pas fusionner sans Matt.

## Fait et vérifié (local)
- `tsc` sans erreur · `vitest` 280 réussis / 14 ignorés (bases PostgreSQL) · `node --test tests/catalogue.test.mjs` 4 réussis · `eslint` 0 erreur · `vite build` node-server réussi.
- Serveur de production local : 14 pages (/, /menu, /offers, /rewards, /order, /contact, /about, /franchise, /careers, /marques, /locations, /around-the-web, /support, /faq) répondent 200 sur l'hôte pouletexpress.ca; le texte rendu ne contient plus PPP, pizzeria, Hochelaga, Montréal-Nord, Sainte-Catherine, rôtisserie, « boisson », ni 24/7.
- Retiré : histoire inventée (accueil, /about, /around-the-web, FAQ), fil social PPP, logo/icône PPP Pizzeria (remplacés par un monogramme « PE » provisoire), photos de substitution (remplacées par « PHOTO À VENIR »).
- Données : 450-999-4999 · 6280 Somerled (NDG) · 5839 Jean-Talon E (Saint-Léonard) · 11 h–23 h · « breuvage » · commandes `PE-`.

## Ce que Matt doit fournir
1. Logo officiel (aucun fichier trouvé) · 2. vraies photos de la marque · 3. clés LIVE Clover du marchand, `DATABASE_URL` (PostgreSQL sur Coolify) et jetons admin · 4. domaine pouletexpress.ca (achat réservé à Matt) · 5. liens Google, réseaux, Uber Eats, Skip vérifiés · 6. textes de marque (à propos, offres, récompenses) et règles réelles des offres/rewards.

## Ce que Matt doit décider
1. **Prix** : le site affiche le prix d'affiche v3 (= prix Clover, ramassage). Les relevés du dépôt notent l'ordre « ramassage ×1,15, livraison ×1,20 »; la v3 dit plateforme = affiche ×1,20 et succursale = affiche. Les autres marques appliquent ×1,20/×1,15 aux menus Uber/DoorDash seulement. Aucun multiplicateur n'est codé : à trancher (le changer exige aussi de modifier les prix dans Clover).
2. **Poutine Steak** : 9,00 $ sur le site; v3 = 7,56 $ (succursale) / 10,80 $ (plateforme), article « sans match ».
3. **Palette** : thème CSS hérité de PPP, à valider ou remplacer.
4. **Portée du menu** : le site expose le menu maître v3 complet (pizzas, shawarma, etc.); le rail « marque » (10 plats poulet) vient du code, pas d'une fiche vérifiée. Confirmer les plats de Poulet Express.
5. **Statut DoorDash** magasin 32501399 (« Active (closed) »).
6. **Revenu Québec** : transmission de la facturation obligatoire. 7. **Synchronisation 6280/6284** (O'Crêpe) et numéros fiscaux.
8. **Dépôt public pppmtl** : contient des courriels de facture (signalé par un autre agent) — non copiés ici; à traiter.
9. **Concurrent** : Freakin' Poulet (6530 Somerled) identifié via annuaires seulement; son site n'a pas été consulté, aucune comparaison rapportée.

## Notes
Le Drive connecté est maintenant le compte promohavana.ca : le dossier Poulet Express et le catalogue v3 n'y sont plus trouvables; la v3 a été lue le 2026-12-06 et le dépôt (data/catalogue-v3.json) en garde la copie.
