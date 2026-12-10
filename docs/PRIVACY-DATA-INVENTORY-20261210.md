# Inventaire technique des données — 10 décembre 2026

Périmètre : migrations 001–005 et service export de la branche PR #3 au commit ff0294be. Inventaire du code, pas de la production. Aucune durée de conservation ni finalité commerciale approuvée n'est présumée.

| Table | Données | Usage observé | Point à valider |
|---|---|---|---|
| customers | identifiant, email, dates, hash mot de passe | compte | conservation après fermeture |
| customer_verifications | hash jeton, compte, expiration, utilisation | vérification | purge après expiration |
| customer_sessions | hash jeton, compte, expiration | session | purge et révocation |
| customer_password_resets | hash jeton, compte, expiration, utilisation | récupération | purge |
| auth_rate_limits | bucket haché, fenêtre, compteur | limitation | durée et lien indirect |
| privacy_requests | identifiant, compte, type, dates | suivi droits | conservation preuve indépendante de suppression |
| customer_email_rectifications | compte, hash jeton, nouvelle adresse, expiration | rectification | purge des demandes expirées |
| consent_purposes | finalité, activation | configuration | aucune finalité réelle confirmée |
| customer_consents | compte, finalité, état, date | état du consentement | arrêt effectif des traitements |
| customer_consent_events | compte, finalité, état, date | historique | conservation et accès |
| privacy_notification_outbox | compte, destinataire chiffré, IV/tag, tentatives, dates, erreur | avis sécurité | purge après livraison, traitement des échecs |

## Écarts constatés
- exportPersonalData renvoie email/dates, demandes de confidentialité, état et historique des consentements, expiration des rectifications en attente et métadonnées des avis sécurité (type, création, livraison, tentatives). Tests PostgreSQL isolés du commit 43de94a3, jobs 149291423867 et 149291466284 étape 10 SUCCESS. Aucun hash, jeton, ciphertext, adresse non vérifiée ou erreur brute exporté. Les données des intégrations externes, journaux et autres métadonnées restent à inventorier; export non exhaustif.
- Les FK ON DELETE CASCADE peuvent effacer preuves de demandes et notifications; aucune suppression réelle avant décision de conservation.
- SMTP transmet les adresses au prestataire; identité du prestataire, sous-traitants, localisation et durée de conservation à vérifier en production.
- Les commandes, paiements, Clover, plateformes de livraison, journaux hébergeur et outils analytiques ne sont pas inventoriés par ces migrations. Vérifier séparément, sans présumer leur activation.
- Le retrait est enregistré mais aucun traitement facultatif réel n'est confirmé. Ne pas activer de finalité fictive.

## Suite
Valider les finalités et durées avec le responsable, inventorier les intégrations réelles, compléter les exports autorisés, définir purge et preuve de traitement, tester isolation et arrêt effectif. Aucune migration, suppression ou activation production dans cette relève.

## Mise à jour du 10 décembre — preuve CI
Les onze tables restent inventoriées. Les écarts de conservation, suppression, finalités réelles, sous-traitants et intégrations externes restent ouverts; aucune durée inventée, aucune suppression autorisée. La certification CI ne prouve ni conformité juridique complète ni fonctionnement production.

## Préparation migration 006 — non déployée
Table supplémentaire `order_draft_idempotency`: UUID compte, hash clé, empreinte devis, snapshot des lignes/tarifs, date. Total inventaire code 12 tables, dont 1 préparation non activée. Pas d'adresse, paiement ou données marchand dans snapshot. Aucun accès HTTP ni stockage client LIVE. Avant activation: valider durée et finalité, traiter FK RESTRICT et droits d'accès/effacement, inclure métadonnées de devis dans export approprié. Ne pas conserver indéfiniment ni supprimer sans politique validée.

## Préparation migration 007 — non déployée
Table `stripe_webhook_replay_guard`: identifiants compte marchand, événement, PaymentIntent, montant/devise, référence de commande, mode non-live et horodatage. Pas de corps brut, signature, secret, donnée bancaire ni adresse; les références pourraient devenir indirectement personnelles si reliées aux commandes. Inventaire code: 13 tables dont deux préparations non activées. Conservation, accès, export et effacement à définir avant activation; aucun registre LIVE ni suppression de données.

## Préparation migration 008 — non déployée
Table stripe_webhook_event_receipts: compte, mode non-live, event, intent, type, horodatage; FK restrictive au registre canonique. Inventaire technique 14 tables dont 3 préparations non activées. Pas de corps brut ni secret. Conservation et droits à valider avant activation.
