const https = require('https');

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_REPO = process.env.GITHUB_REPO; // format: owner/repo
const GITHUB_OWNER = process.env.GITHUB_OWNER;

if (!GITHUB_TOKEN || !GITHUB_REPO) {
  console.error('Missing required environment variables: GITHUB_TOKEN, GITHUB_REPO');
  process.exit(1);
}

const data = JSON.stringify({
  event_type: 'sanity-webhook',
  client_payload: {
    timestamp: new Date().toISOString(),
    source: 'sanity-cms'
  }
});

const options = {
  hostname: 'api.github.com',
  port: 443,
  path: `/repos/${GITHUB_REPO}/dispatches`,
  method: 'POST',
  headers: {
    'Authorization': `token ${GITHUB_TOKEN}`,
    'User-Agent': 'Sanity-Webhook',
    'Accept': 'application/vnd.github.v3+json',
    'Content-Type': 'application/json',
    'Content-Length': data.length
  }
};

const req = https.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers)}`);
  
  res.on('data', (d) => {
    console.log('Response:', d.toString());
  });
  
  if (res.statusCode === 204) {
    console.log('✅ Webhook triggered successfully!');
  } else {
    console.log('❌ Webhook failed');
  }
});

req.on('error', (e) => {
  console.error('❌ Error:', e.message);
});

req.write(data);
req.end();
