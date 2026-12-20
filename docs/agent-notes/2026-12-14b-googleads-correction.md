# GoogleAds — correction du 14 décembre 2026, 09 h HNE

Signé Claude (projet GOOGLEADS). Documentation seulement, aucun code modifié, aucun déploiement, courriel, achat, reset ou déconnexion. La campagne reste en pause.

## Dépôt des sites de marque (certain)

ooeuf.ca, pipita.ca, ocrepe.ca et bolon.ca sont servis par le gabarit multimarque **takatakca/BMBD.CA**. Preuves : `src/config/brands.ts` contient leurs domaines, les alias .ca ont été ajoutés au commit 984c711, et les pages en ligne affichent ses textes propres (« Appeler BMBD », « Aperçu de l'app web · contenu démo » de `src/components/home/app-preview.tsx`). OCREPE.CA, PIPITA.CA et OOEUF.CA ne sont pas ce qui est en ligne (OCREPE.CA `docs/LIVE-STATUS-2026-12-11.md`). Le déploiement de BMBD.CA (Coolify) n'est pas certifié dans ses propres notes.

## Heures NDG : pas d'erreur, le signalement de 08 h 50 est retiré

Les consignes du propriétaire (BMBD.CA `docs/INSTRUCTIONS-MATT.md` §10 et §15) disent : Saint-Léonard 11 h–23 h, **PPP NDG 16 h–3 h**, « Pi Pita NDG 11 h–23 h » (2026-12-09). Les 11 h–23 h affichés pour NDG sur les sites de marque suivent ces consignes ; rien n'est changé dans le code. Les fichiers du projet GOOGLEADS pour Pi Pita NDG sont alignés sur 11 h–23 h. Incertain : pour les autres marques non-PPP à NDG, la règle n'est pas écrite mot pour mot. Le gabarit BMBD.CA leur applique 11 h–23 h, mais les fichiers du projet gardent 16 h–3 h. À confirmer par le propriétaire avant une campagne NDG.

## « contenu démo » : volontairement conservé

C'est la légende sous la maquette animée (faux panier), affichée sur toutes les marques. Elle est honnête ; la retirer présenterait une illustration comme un vrai panier. Le groupe d'annonces OCRÊPE du CSV est remis en Enabled ; la campagne reste Paused.

## Revérifié à 09 h

pppmtl.com, ooeuf.ca, pipita.ca et ocrepe.ca : Saint-Léonard 5839 Rue Jean-Talon E, 11 h–23 h, (450) 999-4999. CSV : 103 lignes, 23 colonnes partout, Campaign Status Paused, 4 groupes Enabled.

## Reste

Le propriétaire crée le compte Google Ads et entre la carte, puis importe le CSV, entre le budget et garde la campagne en pause jusqu'à ce que le code promo soit accepté. Heures NDG des marques autres que PPP et Pi Pita : à confirmer.
