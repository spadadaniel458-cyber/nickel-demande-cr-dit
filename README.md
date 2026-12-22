# Prototype d'interface — déploiement Vercel

Maquette visuelle indépendante inspirée de captures d'écran fournies par l'utilisateur.

## Sécurité
- Bandeau permanent « Prototype non officiel ».
- Aucun appel réseau, API ou service bancaire.
- Le formulaire est uniquement local : il empêche l'envoi et affiche un message de démonstration.
- Ne pas saisir de données réelles.
- Ce projet n'est pas affilié à Nickel et ne doit pas être présenté comme son site officiel.

## Lancer en local
1. Installer Node.js 18 ou plus récent.
2. Dans le dossier du projet, exécuter `npm install`.
3. Exécuter `npm run dev`.
4. Ouvrir `http://localhost:3000`.

## Déployer sur Vercel
1. Décompresser l'archive.
2. Importer le dossier du projet dans un dépôt GitHub.
3. Dans Vercel, choisir **Add New → Project** puis importer le dépôt.
4. Vercel détecte automatiquement Next.js. Garder les paramètres par défaut et cliquer sur **Deploy**.

Aucune variable d'environnement n'est nécessaire.
