
# Vixtech Website (HTML/CSS/JS Vanilla)

## Déploiement GitHub Pages
1. Créez un repo `vixtech-website` sur votre GitHub.
2. Uploadez tout le dossier (fichiers à la racine).
3. Allez dans **Settings → Pages** et sélectionnez la branche `main` (root).
4. L’URL sera `https://<votre-pseudo>.github.io/vixtech-website/`.

## Nom de domaine personnalisé
- Achetez un domaine (ex: namecheap, porkbun).
- Dans le repo, créez un fichier `CNAME` à la racine contenant votre domaine (ex: `www.vixtech.cd`).
- Dans votre registrar, créez un enregistrement CNAME: `www` → `<votre-pseudo>.github.io`.

## Images externes
- Vous pouvez remplacer les SVG de `assets/images/` par des images Unsplash/Pexels via des balises `<img src="https://images.unsplash.com/...">`.
- Gardez des images optimisées (webp/jpg) et nommez-les clairement.

## API météo
- Open-Meteo ne nécessite pas de clé. La géolocalisation est optionnelle.
- Si le navigateur refuse la position, la ville par défaut est Bukavu (RDC).
