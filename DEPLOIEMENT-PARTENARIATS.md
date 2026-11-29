# Configuration du portail de partenariat (Cloudflare Pages)

Le dépôt est actuellement hébergé en statique sur GitHub Pages. GitHub Pages ne peut pas exécuter le relais serveur. Le dossier `functions/` est une Cloudflare Pages Function et ne sera actif qu’après déploiement sur Cloudflare Pages.

## Déploiement sécurisé

1. **Révoquez et recréez le webhook Discord fourni dans la conversation** : son URL est un secret et doit être considérée comme exposée. Ne la collez pas dans le dépôt, le HTML, une issue ou un commit.
2. Créez un projet Cloudflare Pages relié à ce dépôt `Timoutemoute/lvc92m`. Configurez le répertoire de sortie à `.` (pas de commande de build). Le `wrangler.toml` à la racine indique aussi le dossier de sortie et Cloudflare détectera `functions/api/partnership.js`.
3. Dans les paramètres du projet Pages : **Settings → Variables and Secrets → Add**. Ajoutez le secret `DISCORD_WEBHOOK_URL` avec la nouvelle URL du webhook. Ne le définissez pas comme variable publique `NEXT_PUBLIC_*` et ne le committez jamais.
4. Déployez le projet Pages. L’URL du portail sera `https://<votre-projet>.pages.dev/portail-partenariats.html`; le formulaire utilisera `/api/partnership` sur ce même domaine.
5. Vérifiez avec une demande de test et supprimez ensuite ce message test dans le salon Discord. Configurez aussi les contrôles d’accès et la durée de conservation des messages et pièces jointes dans Discord.

La fonction n’accepte que POST multipart provenant de la même origine, vérifie les types et tailles de fichiers, ignore le honeypot, réduit les champs au profil déclaré et désactive les mentions Discord. Les fichiers dépassant le plafond d’envoi groupé sont signalés dans l’embed sans être attachés. Le plafond de chaque fichier côté formulaire reste 5 Mo.

**Important :** le formulaire traite des données personnelles et documents d’identité. Discord n’est pas nécessairement un canal de stockage adapté à votre politique de confidentialité. Validez cette destination, la base légale, l’information RGPD, la durée de conservation et les permissions du salon avant une mise en production réelle. Une mise en conformité ne peut pas être garantie par le code seul.
