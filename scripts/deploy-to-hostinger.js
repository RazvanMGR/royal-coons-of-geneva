#!/usr/bin/env node

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

console.log('🚀 Starting deployment to Hostinger...');

try {
  // 1. Build the project
  console.log('📦 Building project...');
  execSync('npm run build', { stdio: 'inherit', cwd: process.cwd() });
  
  console.log('✅ Build completed successfully!');
  
  // 2. Instructions for manual upload
  console.log('\n📋 Next steps:');
  console.log('1. Go to your Hostinger file manager');
  console.log('2. Navigate to public_html (or your domain folder)');
  console.log('3. Upload the contents of the "dist" folder');
  console.log('4. Replace all existing files when prompted');
  
  console.log('\n📁 Files ready for upload in: ./dist/');
  console.log('🎉 Your site is ready to be updated on Hostinger!');
  
} catch (error) {
  console.error('❌ Deployment failed:', error.message);
  process.exit(1);
}
