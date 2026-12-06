# Formulaire de contact

## Fonctionnement par défaut (aucune configuration)
Le formulaire vérifie les champs puis ouvre **WhatsApp** avec un message pré-rempli vers le numéro défini dans `src/content/site.ts` (`contact.whatsapp`). Aucun service payant n’est nécessaire.

## Envoi par e-mail (optionnel, fonction serverless Vercel + Resend)
La fonction `api/contact.ts` est prête. Pour l’activer :
1. Créer un compte sur https://resend.com et vérifier le domaine d’envoi.
2. Dans le projet Vercel → Settings → Environment Variables, ajouter :
   - `RESEND_API_KEY` : clé API Resend
   - `CONTACT_TO_EMAIL` : adresse qui reçoit les messages
   - `CONTACT_FROM_EMAIL` : expéditeur vérifié, ex. `Site JMT PLUS <site@domaine.bj>`
   - `VITE_CONTACT_API` = `1` (active l’envoi par e-mail côté site)
3. Redéployer.

Tant que ces variables ne sont pas définies, la fonction répond 501 et le site reste en mode WhatsApp.
La fonction filtre le spam (champ pot de miel), limite la taille des champs et échappe le contenu.
