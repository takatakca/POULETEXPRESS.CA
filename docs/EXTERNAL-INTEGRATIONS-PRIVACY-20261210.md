# Inventaire des intégrations externes — 10 décembre
Périmètre : fichiers modifiés PR #3, tête 5a86bbbc, auth-http, bootstrap, SMTP, storefront et notes projet. Inventaire partiel du code, pas attestation production.
| Intégration | Données / flux | Preuve et reste |
|---|---|---|
| PostgreSQL | comptes, sessions, demandes, consentements, avis chiffrés | CI isolée certifiée; instance, région, sauvegardes, accès et conservation LIVE inconnus |
| SMTP | adresse destinataire, contenu de vérification/récupération/avis | transport TLS configuré dans code; prestataire, région, conservation et réception LIVE non prouvés |
| Coolify / logs | IP et métadonnées HTTP possibles, événements worker | cible documentaire; UUID, SHA, collecteur, accès et conservation non confirmés |
| Clover | catalogue et futures commandes/paiements | cible documentaire; flux client réel, marchand et contrat non certifiés |
| Uber Eats / DoorDash / Skip | commandes et livraison potentielles | aucune preuve de flux client LIVE dans ce périmètre |
| Paiements | données transactionnelles potentielles | prestataire et flux LIVE non certifiés; aucun test réel |
| Médias | fichiers produits et logo | Library ChatGPT uniquement selon ordre récent; aucune photo certifiée |
| Traceurs | cookie langue et session observés dans code | aucun outil analytique confirmé dans périmètre; audit complet navigateur LIVE restant |
| GitHub Actions | code et fixtures synthétiques | CI certifiée; ne jamais injecter de données clients dans tests/logs |
## Acceptation
Pour chaque flux réel confirmer responsable, sous-traitant, finalité, catégories, accès, localisation, transfert hors Québec, conservation, effacement et preuve d'arrêt. Ne pas activer de finalité facultative ni supprimer de données avant validation. Ne pas présenter cet inventaire comme exhaustif ou certification juridique.
