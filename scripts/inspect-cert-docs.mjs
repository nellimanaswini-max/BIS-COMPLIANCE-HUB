import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

const env = readFileSync('d:/bisconnect-compliance-hub/.env', 'utf8');
const getVar = (n) => { const m = env.match(new RegExp(`^${n}="?([^"\\n]+)"?`, 'm')); return m?.[1] ?? null; };
const url = getVar('VITE_SUPABASE_URL');
const key = getVar('VITE_SUPABASE_PUBLISHABLE_KEY');
const supabase = createClient(url, key, {
  global: { fetch: (i, o) => { const h = new Headers(o?.headers); if (key.startsWith('sb_') && h.get('Authorization') === `Bearer ${key}`) h.delete('Authorization'); h.set('apikey', key); return fetch(i, { ...o, headers: h }); } },
  auth: { persistSession: false, autoRefreshToken: false }
});

// certification_requirements — full dump
console.log('\n=== certification_requirements ===');
const { data: cr } = await supabase.from('certification_requirements').select('*');
for (const r of cr) {
  console.log(JSON.stringify(r, null, 2));
  break; // just first row to see shape
}
console.log(`Total: ${cr.length} rows`);

// required_documents — categories and items
console.log('\n=== required_documents (all rows) ===');
const { data: rd } = await supabase.from('required_documents').select('*').order('sort_order');
for (const r of rd) {
  console.log(`  [${r.sort_order}] [${r.document_category}] "${r.document_name}" mandatory=${r.is_mandatory} verified=${r.verification_status}`);
}
console.log(`Total: ${rd.length} rows`);

// Distinct document_category values
const categories = [...new Set(rd.map(r => r.document_category))];
console.log('\n=== distinct document_category values ===');
categories.forEach(c => console.log(' ', c));

// certification_requirements joined to bis_standards
console.log('\n=== cert_req → standard_number ===');
const { data: certStds } = await supabase
  .from('certification_requirements')
  .select('id, certification_scheme, mandatory_status, standard_id, bis_standards(standard_number)');
for (const r of certStds) {
  const stdNum = r.bis_standards?.standard_number ?? '?';
  console.log(`  ${stdNum.padEnd(32)} scheme=${r.certification_scheme?.substring(0,25)} mandatory=${r.mandatory_status}`);
}
