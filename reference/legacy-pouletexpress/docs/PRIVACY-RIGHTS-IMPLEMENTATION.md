# Loi 25 — préparation des droits effectifs (8 décembre 2026)

Statut : proposition technique, non déployée, non certifiée juridiquement. Authentification inactive. Aucun effacement de données autorisé par ce document.

## Rectification de l'adresse électronique
- Session valide et réauthentification récente par mot de passe; contrôle de l'origine et limitation des tentatives.
- Normaliser et valider la nouvelle adresse; ne pas divulguer si elle appartient à un autre compte.
- Conserver l'adresse actuelle jusqu'à confirmation de la nouvelle adresse par jeton aléatoire à usage unique, stocké uniquement sous forme de condensat, expiration courte.
- Lier le jeton au compte et à la demande; transaction atomique avec contrôle d'unicité, invalidation des anciens jetons et sessions après succès. Notification à l'ancienne adresse sans secret.
- Ne pas marquer la demande résolue avant changement effectif. SMTP réel et réception restent des prérequis.

## Retrait du consentement
- Inventorier les finalités facultatives réellement utilisées et leurs destinataires; aucune finalité inventée ni consentement présumé.
- Registre par compte et finalité, état explicite et historique minimal horodaté. Retrait authentifié, idempotent et transactionnel; bloquer immédiatement les traitements facultatifs concernés, y compris les tâches différées.
- Ne pas confondre retrait, suppression et traitement nécessaire au contrat ou à une obligation légale.
- Vérifier les intégrations et l'arrêt réel du traitement avant de déclarer la demande résolue.

## Tests d'acceptation
- Refus sans session, origine invalide, mauvais mot de passe, jeton expiré, réutilisé ou appartenant à un autre compte.
- Collision d'adresse et échec SMTP sans modification du compte; concurrence de confirmations; invalidation des sessions après succès.
- Retrait répété, isolation entre comptes, absence de traitement facultatif après retrait et maintien des traitements nécessaires.
- Tests PostgreSQL isolés puis HTTP et Chromium; preuve LIVE autorisée séparément.

## Blocages
Inventaire des finalités et données, politique de conservation et preuve de traitement externe à valider. La suppression en cascade actuelle efface aussi privacy_requests; aucune suppression effective avant décision documentée. Aucun changement de production, aucune fusion. Signé Taktak.
