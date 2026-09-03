const supabaseAdmin = require('../lib/supabaseAdmin');
const crypto = require('crypto');

// TEMPORARY: marks paid=true immediately. Once a real Cosmofeed/Razorpay
// webhook is wired up, THIS is the function it should call instead —
// move the paid:true logic there, and make this reject direct calls.
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }
  try {
    const token = crypto.randomBytes(8).toString('hex');
    const expires_at = new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString();

    const { data, error } = await supabaseAdmin
      .from('gifts')
      .insert({ token, paid: true, expires_at })
      .select()
      .single();

    if (error) throw error;
    res.status(200).json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
