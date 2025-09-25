# Configuration du déploiement automatique

## Workflow automatisé : Sanity → GitHub → Hostinger

### 1. Configuration GitHub

#### Secrets à ajouter dans GitHub (Settings → Secrets and variables → Actions) :
- `SANITY_PROJECT_ID` : 0cqim9xd
- `SANITY_DATASET` : royalcoondofgeneva
- `SANITY_API_VERSION` : 2022-06-01
- `SANITY_USE_CDN` : false
- `SANITY_TOKEN` : [token Sanity existant]
- `HOSTINGER_FTP_HOST` : [ton serveur FTP Hostinger]
- `HOSTINGER_FTP_USER` : [ton utilisateur FTP]
- `HOSTINGER_FTP_PASS` : [ton mot de passe FTP]

### 2. Configuration Sanity

#### Webhook à ajouter dans Sanity (Settings → API → Webhooks) :
- **URL** : `https://[ton-domaine-webhook]/api/webhook/sanity`
- **Trigger** : On create, On update, On delete
- **Secret** : [générer un secret]

### 3. Déploiement du webhook

#### Option A : Vercel (recommandé)
```bash
# Installer Vercel CLI
npm i -g vercel

# Déployer le webhook
vercel --prod
```

#### Option B : Netlify
```bash
# Installer Netlify CLI
npm i -g netlify-cli

# Déployer le webhook
netlify deploy --prod
```

### 4. Test du workflow

1. Modifier du contenu dans Sanity Studio
2. Vérifier que le webhook est appelé
3. Vérifier que GitHub Action se déclenche
4. Vérifier que le site se met à jour sur Hostinger

### 5. Monitoring

- **GitHub Actions** : Voir les logs de déploiement
- **Sanity Studio** : Interface pour modifier le contenu
- **Hostinger** : Site en production

## Résultat

Ta cliente peut maintenant :
- ✅ Modifier le contenu dans Sanity Studio
- ✅ Le site se met à jour automatiquement
- ✅ Aucune intervention technique nécessaire
