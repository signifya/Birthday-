const { createClient } = require('@supabase/supabase-js');

// Uses the SECRET service_role key — only ever runs on the server (inside /api),
// never sent to the browser. This is what's allowed to bypass Row Level Security
// and read/write the gifts table.
const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

module.exports = supabaseAdmin;
