# Préparation des commandes sécurisées — 10 décembre 2026
État : devis uniquement, aucune activation transactionnelle, aucune route de commande ou webhook ajoutée.
## Extras
Le catalogue v3 décrit 11 extras. Devis: 192–194 pizza individuelle format identique; 185/187 accompagnements pour catégorie Poulet frit; 188/190 salades uniquement; 191 burgers/hot-dogs explicitement identifiés (IDs 97,99,102–109,111,112). Choix 190/191 tirés des descriptions v3. Un seul supplément par portion, portions seules seulement par prudence. Ces restrictions sont de préparation et non une preuve de mapping Clover. 186 reste bloqué car parent ailes/croquettes ambigu; 189 choix sauce non documentés précisément pour poulet; 195 accompagnement admissible non établi. Ne rien inventer.
## Barrières avant commande
- Exiger catalogue publicationReady, correspondances Clover et disponibilité, succursale autorisée, horaires et couverture vérifiés; aucune commande si une preuve manque.
- Recalcul serveur à partir du catalogue et des options autorisées; taxes, frais et total définitif réconciliés avant confirmation. Ne jamais accepter prix, total ni disponibilité fournis par le navigateur.
- Authentification/autorisation, validation stricte et bornée, protection CSRF selon mode de session, limitation de débit, idempotence durable par compte et clé de requête. Ne pas enregistrer adresse avant nécessité et politique validée.
- Concevoir PostgreSQL transactionnel avec états et transitions explicites, contraintes d'unicité et reprise après interruption; ne pas créer de commande réelle ou écriture marchande lors des tests locaux/CI.
- Stripe : aucune autorisation relancée. Vérifier ultérieurement signature sur corps brut avec bibliothèque officielle, tolérance temporelle, compte et environnement attendus, rapprochement montant/devise/commande, déduplication durable de l'événement, traitement atomique et refus en cas de doute. Ne pas faire confiance à un retour navigateur.
- Certifier en CI avec fixtures fictives, rejeu, concurrence, échec réseau et invalidité des données. LIVE exige preuve distincte et autorisation applicable; aucune charge, fusion ou déploiement dans cette intervention.

## Brouillon interne
`prepareOrderDraft` calcule un devis serveur et une empreinte SHA-256 canonique des lignes tarifées; elle ne constitue ni une autorisation, ni une signature, ni une clé d'idempotence durable. Aucune donnée personnelle, persistance ou route transactionnelle. `assertOrderActivation` refuse l'activation même si le catalogue devient publiable, faute d'adaptateurs et de preuves opérationnelles. Tests CI à certifier.

## Idempotence de brouillon — préparation isolée
Migration 006 et saveOrderDraft: clé aléatoire 32 octets base64url, hash SHA256, portée compte reconnu, unicité SQL, snapshot du devis, rejet même clé/devis différent, rejeu identique. Aucun appel depuis serveur HTTP, aucun adaptateur marchand ni commande réelle. Tests concurrence, deuxième pool, comptes séparés, session expirée, clé invalide; CI à certifier. La FK RESTRICT évite effacement implicite mais impose arbitrage conservation/suppression et extension export avant toute activation. Ne pas appliquer en production.
