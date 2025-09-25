#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Déploiement automatique déclenché par Sanity...');

try {
  // 1. Build le site
  console.log('📦 Building...');
  execSync('npm run build', { stdio: 'inherit' });
  
  // 2. Créer un fichier de notification
  const notification = {
    timestamp: new Date().toISOString(),
    message: 'Site mis à jour via Sanity',
    status: 'success',
    instructions: [
      '1. Allez dans Hostinger File Manager',
      '2. Naviguez vers public_html',
      '3. Uploadez TOUT le contenu du dossier dist',
      '4. Remplacez tous les fichiers existants'
    ]
  };
  
  fs.writeFileSync('dist/update-notification.json', JSON.stringify(notification, null, 2));
  
  console.log('✅ Build terminé !');
  console.log('📁 Fichiers prêts dans: ./dist/');
  console.log('📋 Instructions dans: ./dist/update-notification.json');
  
} catch (error) {
  console.error('❌ Erreur:', error.message);
  process.exit(1);
}
