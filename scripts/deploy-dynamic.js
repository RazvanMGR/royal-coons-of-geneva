#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Starting dynamic deployment to Hostinger...');

try {
  // 1. Build the client
  console.log('📦 Building client...');
  execSync('npm run build', { stdio: 'inherit', cwd: process.cwd() });
  
  // 2. Copy server files
  console.log('📋 Preparing server files...');
  
  // Copy package.json for server
  fs.copyFileSync('package-server.json', 'dist/package.json');
  
  // Copy server.js
  fs.copyFileSync('server.js', 'dist/server.js');
  
  // Copy node_modules for express
  console.log('📦 Installing server dependencies...');
  execSync('npm install express', { 
    stdio: 'inherit', 
    cwd: path.join(process.cwd(), 'dist') 
  });
  
  console.log('✅ Dynamic build completed successfully!');
  
  console.log('\n📋 Next steps for Hostinger:');
  console.log('1. Go to your Hostinger file manager');
  console.log('2. Navigate to public_html (or your domain folder)');
  console.log('3. Upload ALL contents of the "dist" folder');
  console.log('4. In Hostinger control panel:');
  console.log('   - Go to "Advanced" → "Node.js"');
  console.log('   - Set Node.js version to 18+');
  console.log('   - Set startup file to: server.js');
  console.log('   - Set application root to: public_html');
  console.log('5. Start the application');
  
  console.log('\n📁 Files ready for upload in: ./dist/');
  console.log('🎉 Your dynamic site is ready for Hostinger!');
  
} catch (error) {
  console.error('❌ Deployment failed:', error.message);
  process.exit(1);
}
