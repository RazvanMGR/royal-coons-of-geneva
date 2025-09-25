#!/usr/bin/env node

import express from 'express';
import { execSync } from 'child_process';
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware to parse JSON
app.use(express.json());

// Webhook endpoint for Sanity
app.post('/webhook/sanity', (req, res) => {
  console.log('🔔 Received webhook from Sanity:', new Date().toISOString());
  
  try {
    // Verify the webhook (optional but recommended)
    const { _type, _id } = req.body;
    console.log(`📝 Content updated: ${_type} - ${_id}`);
    
    // Build the project
    console.log('📦 Rebuilding project...');
    execSync('npm run build', { 
      stdio: 'inherit', 
      cwd: process.cwd() 
    });
    
    console.log('✅ Rebuild completed!');
    console.log('📋 Please upload the dist folder to Hostinger');
    
    res.status(200).json({ 
      success: true, 
      message: 'Rebuild completed successfully' 
    });
    
  } catch (error) {
    console.error('❌ Webhook processing failed:', error.message);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚀 Webhook server running on port ${PORT}`);
  console.log(`📡 Webhook URL: http://localhost:${PORT}/webhook/sanity`);
  console.log('💡 Configure this URL in your Sanity project webhooks');
});
