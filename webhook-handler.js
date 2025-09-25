// Webhook handler pour Sanity
// Ce fichier sera appelé par Sanity quand du contenu est modifié

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Fonction pour rebuild et déployer
async function rebuildAndDeploy() {
  try {
    console.log('🔄 Rebuild en cours...');
    
    // 1. Build le site
    execSync('npm run build', { stdio: 'inherit' });
    
    // 2. Créer un fichier de notification pour Hostinger
    const notification = {
      timestamp: new Date().toISOString(),
      message: 'Site mis à jour via Sanity',
      status: 'success'
    };
    
    fs.writeFileSync('dist/update-notification.json', JSON.stringify(notification, null, 2));
    
    console.log('✅ Rebuild terminé !');
    console.log('📋 Instructions:');
    console.log('1. Uploadez le contenu du dossier "dist" sur Hostinger');
    console.log('2. Remplacez tous les fichiers existants');
    
  } catch (error) {
    console.error('❌ Erreur lors du rebuild:', error.message);
  }
}

// Exporter la fonction
module.exports = { rebuildAndDeploy };

// Si appelé directement
if (require.main === module) {
  rebuildAndDeploy();
}
