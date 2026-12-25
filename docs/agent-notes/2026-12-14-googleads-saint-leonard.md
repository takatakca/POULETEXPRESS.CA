# GoogleAds — note du 14 décembre 2026 (08 h 15 à 08 h 50 HNE)

Signé Claude (projet GOOGLEADS). Documentation seulement. Aucun code de l'application modifié, aucun courriel, achat, carte, dépense Ads, reset ou déconnexion.

## Fait et vérifié

- Le CSV de la campagne Saint-Léonard (fichiers du projet, Drive) s'importe maintenant **en pause** : une ligne de campagne avec Campaign Status = Paused, Campaign Type = Search, Networks = Google search. Le groupe OCRÊPE est aussi en pause, parce que ocrepe.ca affiche « contenu démo ». Contrôle : 103 lignes, 23 colonnes partout, 71 mots-clés, 22 mots-clés exclus, 4 annonces. Aucun titre de plus de 30 caractères ni description de plus de 90, aucun « 10 h ».
- Sites vérifiés en ligne le 14 décembre : pppmtl.com/locations/saint-leonard, ooeuf.ca, pipita.ca et ocrepe.ca montrent tous 5839 Rue Jean-Talon E, 11 h à 23 h et (450) 999-4999, comme les annonces.
- Source pppmtl à e3681d5 : Saint-Léonard 11:00–23:00, téléphone (450) 999-4999, Hochelaga `temporarily_closed`. Rien n'a changé depuis le 13 décembre, à part le lien Uber Eats de Saint-Léonard.

## Écart trouvé (ne bloque pas Saint-Léonard)

ooeuf.ca, pipita.ca, ocrepe.ca et bolon.ca affichent « Tous les jours, de 11 h à 23 h » pour NDG (6280 Somerled). L'heure approuvée est 16:00–03:00, et c'est ce que pppmtl.com/locations/ndg affiche. Le dépôt takatakca/OOEUF.CA ne contient que des notes : la source de ces sites est ailleurs (gabarit multimarque, de la même famille que BMBD.CA et BOLON.CA). Il faut corriger avant toute campagne NDG.

## Reste

1. Le propriétaire crée le compte Google Ads Takatak et entre la carte. Ensuite : importer le CSV, entrer le budget quotidien, garder la campagne en pause jusqu'à ce que le code promo soit accepté.
2. Retirer « contenu démo » de ocrepe.ca avant d'activer le groupe OCRÊPE.
3. Corriger les heures NDG sur les sites de marque avant une campagne NDG.
