# Alertes opérateur — Poulet Express
État : préparation, non raccordé LIVE. Cible Coolify selon note Drive du 10 décembre; instance et destinataire non confirmés.
## Collecte
Collecter stderr du service Node via le collecteur de journaux autorisé de l'hébergeur. Filtrer les événements JSON type privacy_worker_error (incident worker), privacy_notification_failed (8 tentatives, incident à traiter), privacy_worker_retry (dégradation, compteur failed). Ne pas transmettre les logs bruts, adresses, jetons, secrets ni identifiants client. Agréger par service et type; limiter les répétitions.
## Acceptation
1. Identifier l'application Coolify, son domaine, SHA, collecteur et opérateur habilité.
2. En environnement isolé, provoquer une erreur DB et un échec SMTP simulé; vérifier les événements et l'absence de données personnelles dans le message transmis.
3. Vérifier réception et acquittement par opérateur, puis retour à la normale. Aucun envoi externe avant autorisation.
4. Consigner référence d'incident, horodatage, SHA et résultat, sans secret.
## Limites
stderr n'est pas une preuve de réception. Les alertes après épuisement ne sont pas une file durable d'alertes; prévoir un contrôle périodique du nombre de notifications non livrées à attempts >= 8. Ne pas réinitialiser ni supprimer les notifications clients sans procédure approuvée. Aucun destinataire ou endpoint inventé.

## Surveillance agrégée certifiée en CI
Événements à raccorder : `privacy_notifications_exhausted` (count entier, au changement ou rappel horaire), `privacy_notifications_exhausted_cleared` (rétablissement), `privacy_worker_inspection_error` (contrôle indisponible). Ne pas interpréter une erreur de contrôle comme un rétablissement. Le commit 30ac4a8a a passé les jobs 149278469350 et 149278536991, étape 9, sur PostgreSQL isolé. Réception opérateur LIVE non certifiée. Filtrer les événements par type et ne transmettre que type, count/failed si entier, service et horodatage; exclure notificationId et tout champ libre.
