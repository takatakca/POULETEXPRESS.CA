# Préparation des commandes sécurisées — 10 décembre 2026
État : devis uniquement, aucune activation transactionnelle, aucune route de commande ou webhook ajoutée.
## Extras
Le catalogue v3 décrit 11 extras (185–195). Trois sont préparés dans le devis de pizza individuelle: 192 fromage, 193 garniture (7 choix explicites), 194 viande (8 choix explicites). Même format 8/10/12/14 pouces, un seul supplément par portion par prudence. Prix calculé côté serveur; aucune association Clover certifiée. Les huit autres restent exclus : 185–187 accompagnements poulet (parents admissibles à confirmer), 188 feta (salades/assiettes exactes à confirmer), 189 sauce (choix requis), 190 garniture salade (protéine requise), 191 sauce burger/hot-dog (choix requis), 195 substitution (accompagnement admissible à confirmer). Ne pas déduire les correspondances marchandes des seuls intitulés.
## Barrières avant commande
- Exiger catalogue publicationReady, correspondances Clover et disponibilité, succursale autorisée, horaires et couverture vérifiés; aucune commande si une preuve manque.
- Recalcul serveur à partir du catalogue et des options autorisées; taxes, frais et total définitif réconciliés avant confirmation. Ne jamais accepter prix, total ni disponibilité fournis par le navigateur.
- Authentification/autorisation, validation stricte et bornée, protection CSRF selon mode de session, limitation de débit, idempotence durable par compte et clé de requête. Ne pas enregistrer adresse avant nécessité et politique validée.
- Concevoir PostgreSQL transactionnel avec états et transitions explicites, contraintes d'unicité et reprise après interruption; ne pas créer de commande réelle ou écriture marchande lors des tests locaux/CI.
- Stripe : aucune autorisation relancée. Vérifier ultérieurement signature sur corps brut avec bibliothèque officielle, tolérance temporelle, compte et environnement attendus, rapprochement montant/devise/commande, déduplication durable de l'événement, traitement atomique et refus en cas de doute. Ne pas faire confiance à un retour navigateur.
- Certifier en CI avec fixtures fictives, rejeu, concurrence, échec réseau et invalidité des données. LIVE exige preuve distincte et autorisation applicable; aucune charge, fusion ou déploiement dans cette intervention.

## Brouillon interne
`prepareOrderDraft` calcule un devis serveur et une empreinte SHA-256 canonique des lignes tarifées; elle ne constitue ni une autorisation, ni une signature, ni une clé d'idempotence durable. Aucune donnée personnelle, persistance ou route transactionnelle. `assertOrderActivation` refuse l'activation même si le catalogue devient publiable, faute d'adaptateurs et de preuves opérationnelles. Tests CI à certifier.
