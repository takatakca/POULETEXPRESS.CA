# Clone de pppmtl.com → Poulet Express — note de passation

Signé : **Taktak** · 2026-12-06 · branche `taktak/clone-ppp-poulet-express`

## Ce qui a été fait
Directive de Matt : le site est une copie conforme de pppmtl.com (mêmes pages et fonctions : accueil, menu, /offers, /rewards, commande, contact), avec le logo, le nom, les textes, le menu et les données de **Poulet Express**.

- Source : `takatakca/pppmtl` (TanStack Start / React 19 / Tailwind 4 / Nitro). Structure conservée ; seuls les champs de marque sont remplacés.
- Les identifiants internes restent `ppp*` (`pppBusiness`, `usePPP`, `ppp-store`…) pour rester comparables à l'amont. Rien de visible pour le visiteur ne porte « PPP ».
- Données : téléphone (450) 999-4999 ; 6280 Av. Somerled (NDG) et 5839 Rue Jean-Talon E (Saint-Léonard) ; heures 11 h–23 h tous les jours ; Hochelaga retiré.
- Menu : une seule marque, deux rails de menu (ids Clover du menu maître v3), vocabulaire « breuvage ».
- Numéros de commande : préfixe `PE-`.
- Livraison : seul DoorDash (magasin 32501399) ; aucun autre lien tant qu'il n'est pas vérifié.
- Vérifications : `tsc` propre, `vitest` 280 réussis / 14 ignorés (bases PostgreSQL), `eslint` 0 erreur, `vite build` OK.

## Blocages / à décider (rien n'a été inventé)
1. **Logo officiel** : aucun fichier trouvé sur Drive. Le repère SVG généré est un substitut.
2. **Photos réelles** : le catalogue maître réutilise des images de substitution (dont `food-pizza.jpg` pour les articles pizza du maître, hors rails de la marque). À remplacer par de vraies photos.
3. **Prix** : à confirmer ligne par ligne contre le menu maître v3 (livraison ×1,20, ramassage ×1,15, DUO +2,50 $ breuvage seulement, TRIO +5 $, COMBO +7 $ plats principaux seulement). Les prix viennent de l'instantané Clover importé ; non revérifiés article par article.
4. **Domaine** pouletexpress.ca : « à commander » — aucun achat fait.
5. **Google, réseaux sociaux, Uber Eats, Skip** : aucun identifiant confirmé, laissés à `null` (affichés « non vérifié »).
6. **DoorDash 32501399** : statut « Active (closed) » à confirmer.
7. **Configuration à faire par Matt/Coolify** : identifiants Clover, `DATABASE_URL` (PostgreSQL sur Coolify seulement), jetons admin. Aucun mode test.
8. **Palette** : encore celle du thème PPP dans `src/styles.css` (couleurs de marque du registre appliquées côté marque ; thème CSS global à valider).
9. **Textes** : `story-band`, `about`, offres et récompenses ont été neutralisés ; les textes de marque définitifs sont à approuver par Matt.
10. **Revenu Québec** (facturation obligatoire) et synchronisation 6280/6284 : décisions de Matt.
11. Tout envoi externe (publication, courriel, commande de domaine) exige le « oui » de Matt par item.

## Prochaines étapes
Relecture par Matt → fournir logo/photos → valider prix → configurer Coolify (PostgreSQL) → commander le domaine (accord requis).
