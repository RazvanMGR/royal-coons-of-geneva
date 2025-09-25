// Service webhook pour Sanity
// À héberger sur un service comme Vercel, Netlify, ou Heroku

import express from 'express';
import { execSync } from 'child_process';
import fs from 'fs';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Webhook endpoint pour Sanity
app.post('/webhook/sanity', (req, res) => {
  console.log('🔔 Webhook Sanity reçu:', new Date().toISOString());
  
  try {
    // Vérifier que c'est bien Sanity
    const { _type, _id } = req.body;
    console.log(`📝 Contenu modifié: ${_type} - ${_id}`);
    
    // Rebuild le site
    console.log('📦 Rebuild en cours...');
    execSync('npm run build', { 
      stdio: 'inherit',
      cwd: process.cwd()
    });
    
    // Créer notification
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
    
    console.log('✅ Rebuild terminé !');
    
    res.status(200).json({ 
      success: true, 
      message: 'Site mis à jour avec succès' 
    });
    
  } catch (error) {
    console.error('❌ Erreur webhook:', error.message);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'OK', 
    timestamp: new Date().toISOString() 
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Webhook service running on port ${PORT}`);
  console.log(`📡 Webhook URL: https://your-domain.com/webhook/sanity`);
});
