export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: { message: 'Method not allowed' } });
  }

  const serverKey = (
    process.env.GEMINI_API_KEY ||
    process.env.VITE_GEMINI_API_KEY ||
    ''
  ).trim();

  const { modelId, payload, clientApiKey } = req.body || {};
  const apiKey = (clientApiKey || serverKey || '').trim();

  if (!apiKey) {
    return res.status(400).json({
      error: { message: 'MISSING_API_KEY' },
    });
  }

  const safeModel = String(modelId || 'gemini-2.5-flash-image').replace(/[^a-zA-Z0-9._-]/g, '');
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    safeModel
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  try {
    const upstream = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await upstream.json().catch(() => ({}));
    return res.status(upstream.status).json(data);
  } catch (err) {
    return res.status(502).json({
      error: { message: err?.message || 'Upstream Gemini request failed' },
    });
  }
}
