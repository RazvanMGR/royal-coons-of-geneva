// Webhook endpoint pour Sanity
// Ce fichier sera déployé sur Vercel ou Netlify pour recevoir les webhooks

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    // Vérifier que c'est bien un webhook de Sanity
    const signature = req.headers['sanity-webhook-signature'];
    if (!signature) {
      return res.status(401).json({ message: 'Missing signature' });
    }

    // Déclencher le GitHub Action
    const githubResponse = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPO}/dispatches`, {
      method: 'POST',
      headers: {
        'Authorization': `token ${process.env.GITHUB_TOKEN}`,
        'User-Agent': 'Sanity-Webhook',
        'Accept': 'application/vnd.github.v3+json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        event_type: 'sanity-webhook',
        client_payload: {
          timestamp: new Date().toISOString(),
          source: 'sanity-cms'
        }
      })
    });

    if (githubResponse.ok) {
      console.log('✅ GitHub Action triggered successfully');
      return res.status(200).json({ message: 'Webhook processed successfully' });
    } else {
      console.error('❌ Failed to trigger GitHub Action:', await githubResponse.text());
      return res.status(500).json({ message: 'Failed to trigger deployment' });
    }

  } catch (error) {
    console.error('❌ Webhook error:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}