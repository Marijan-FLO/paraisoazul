# Mettre le site en ligne

## 1. Voir le site sur votre ordinateur
Dans le dossier, lancez `python3 -m http.server 8000`, puis ouvrez http://localhost:8000

## 2. Publier avec GitHub Pages
1. Créez un dépôt **public** (idéalement sur le compte de la créatrice).
2. Envoyez tout le contenu du dossier à la racine, y compris les fichiers cachés `.pages.yml` et `.nojekyll`
   (sur Mac, Cmd + Maj + . les affiche). Le plus sûr : `git push` depuis Cursor.
3. Dépôt > Settings > Pages > Source « Deploy from a branch » > `main` et `/ (root)` > Save.

## 3. Brancher le domaine Porkbun
1. Achetez le domaine sur porkbun.com.
2. GitHub d'abord : Settings > Pages > Custom domain > `votredomaine.com` > Save.
3. Porkbun : Domain Management > DNS > « Quick DNS Config » > **Github** > OK,
   puis saisissez `www` et remplacez USERNAME par le nom du compte GitHub.
4. Vérification : quatre enregistrements A (185.199.108.153, 185.199.109.153,
   185.199.110.153, 185.199.111.153) et un CNAME `www` vers `USERNAME.github.io`.
5. Attendez (jusqu'à 24 h), puis cochez « Enforce HTTPS » dans GitHub.

GitHub crée un fichier `CNAME` dans le dépôt : ne le supprimez pas
(faites `git pull` avant votre prochain envoi).

## 4. Modifier textes et photos sans code
1. Allez sur https://app.pagescms.org et connectez-vous avec GitHub.
2. Installez l'application GitHub proposée, puis ouvrez le dépôt.
3. « Contenu du site » : modifiez, ajoutez une création, envoyez une photo, enregistrez.
4. Le site se met à jour en une à deux minutes.
5. Pour la créatrice : « Collaborators » > « Invite collaborator » avec son e-mail.
   Elle n'a pas besoin de compte GitHub (voir GUIA-EDITAR.md, à lui envoyer).

## Photos
- Format JPG, PNG ou WebP (pas HEIC, le format par défaut de certains iPhone).
- Verticales de préférence, réduites à environ 1200 px de large (par exemple avec squoosh.app).
- La première création de chaque catégorie sert de photo sur les quatre carrés de l'accueil.

## Avant de publier
- [ ] Ajouter son numéro WhatsApp (+58...), son Instagram, son e-mail et sa ville.
- [ ] Remplacer les textes « Ejemplo para reemplazar » et les images.
- [ ] Vérifier avec elle les étapes de commande et la livraison.
