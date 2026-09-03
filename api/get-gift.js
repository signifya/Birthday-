const supabaseAdmin = require('../lib/supabaseAdmin');

module.exports = async (req, res) => {
  const token = req.query.token;
  if (!token) return res.status(400).json({ error: 'Missing token' });

  const { data, error } = await supabaseAdmin
    .from('gifts')
    .select('*')
    .eq('token', token)
    .single();

  if (error || !data) return res.status(404).json({ error: 'not_found' });
  if (!data.paid) return res.status(403).json({ error: 'not_paid' });
  if (data.expires_at && new Date(data.expires_at) < new Date()) {
    return res.status(410).json({ error: 'expired' });
  }

  res.status(200).json({ gift: data });
};
