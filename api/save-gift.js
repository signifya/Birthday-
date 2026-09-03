const supabaseAdmin = require('../lib/supabaseAdmin');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const {
    token, recipient_name, pin, photos, festive_type,
    letter_text, song_url, game_question, game_options, game_correct_index
  } = req.body;

  if (!token) return res.status(400).json({ error: 'Missing token' });

  const { data: gift, error: fetchErr } = await supabaseAdmin
    .from('gifts')
    .select('*')
    .eq('token', token)
    .single();

  if (fetchErr || !gift) return res.status(404).json({ error: 'not_found' });
  if (!gift.paid) return res.status(403).json({ error: 'not_paid' });
  if (gift.expires_at && new Date(gift.expires_at) < new Date()) {
    return res.status(410).json({ error: 'expired' });
  }
  if (gift.edit_count >= 2) {
    return res.status(403).json({ error: 'edit_limit_reached' });
  }

  const { error: updateErr } = await supabaseAdmin
    .from('gifts')
    .update({
      recipient_name, pin, photos, festive_type, letter_text, song_url,
      game_question, game_options, game_correct_index,
      edit_count: gift.edit_count + 1
    })
    .eq('token', token);

  if (updateErr) return res.status(500).json({ error: updateErr.message });
  res.status(200).json({ success: true, edit_count: gift.edit_count + 1 });
};
