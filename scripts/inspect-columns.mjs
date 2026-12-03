/**
 * Fetches one row from each table to confirm actual column names.
 */
import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const env = readFileSync('d:/bisconnect-compliance-hub/.env', 'utf8');
const getVar = (n) => { const m = env.match(new RegExp(`^${n}="?([^"\\n]+)"?`, 'm')); return m ? m[1] : null; };
const url = getVar('VITE_SUPABASE_URL');
const key = getVar('VITE_SUPABASE_PUBLISHABLE_KEY');

const supabase = createClient(url, key, {
  global: { fetch: (i, o) => { const h = new Headers(o?.headers); if (key.startsWith('sb_') && h.get('Authorization') === `Bearer ${key}`) h.delete('Authorization'); h.set('apikey', key); return fetch(i, { ...o, headers: h }); } },
  auth: { persistSession: false, autoRefreshToken: false }
});

const tables = ['products','bis_standards','testing_requirements',
  'certification_requirements','required_documents','laboratories','laboratory_categories'];

for (const t of tables) {
  const { data, error } = await supabase.from(t).select('*').limit(1);
  if (error) { console.log(`\n${t}: ERROR — ${error.message}`); continue; }
  const cols = data && data[0] ? Object.keys(data[0]) : [];
  console.log(`\n${t}:\n  ${cols.join('\n  ')}`);
}
