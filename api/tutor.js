// Backend AI Tutor untuk Vercel. API key TIDAK ditulis di sini,
// tapi di Vercel > Settings > Environment Variables.
//   ANTHROPIC_API_KEY  (wajib)
//   TUTOR_CODE         (disarankan: kode akses supaya orang lain tidak memakai kuotamu)
//   ANTHROPIC_MODEL    (opsional, bawaan: claude-sonnet-5-5)
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const need = process.env.TUTOR_CODE;
  if (need && req.headers['x-code'] !== need) return res.status(401).json({ error: 'Kode akses salah' });
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ error: 'API key belum dipasang' });

  const { prompt, image } = req.body || {};
  if (typeof prompt !== 'string' || !prompt || prompt.length > 6000) return res.status(400).json({ error: 'Pertanyaan tidak valid' });

  const content = [];
  if (image) {
    const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(image);
    if (!m || m[2].length > 3500000) return res.status(400).json({ error: 'Foto tidak valid atau terlalu besar' });
    content.push({ type: 'image', source: { type: 'base64', media_type: m[1], data: m[2] } });
  }
  content.push({ type: 'text', text: prompt });

  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5', max_tokens: 1200, messages: [{ role: 'user', content }] })
    });
    const j = await r.json();
    if (!r.ok) return res.status(502).json({ error: 'Layanan AI sedang bermasalah' });
    res.status(200).json({ text: (j.content || []).filter(b => b.type === 'text').map(b => b.text).join('\n') });
  } catch (e) {
    res.status(500).json({ error: 'Server error' });
  }
};
