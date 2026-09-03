const supabaseAdmin = require('../lib/supabaseAdmin');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const { token, imageBase64, filename } = req.body;
  if (!token || !imageBase64) return res.status(400).json({ error: 'Missing data' });

  try {
    const buffer = Buffer.from(imageBase64.split(',').pop(), 'base64');
    const path = `${token}/${Date.now()}-${filename || 'photo.jpg'}`;

    const { error } = await supabaseAdmin
      .storage
      .from('gift-photos')
      .upload(path, buffer, { contentType: 'image/jpeg', upsert: true });

    if (error) throw error;

    const { data } = supabaseAdmin.storage.from('gift-photos').getPublicUrl(path);
    res.status(200).json({ url: data.publicUrl });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
