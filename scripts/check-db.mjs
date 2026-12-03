import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

// Load .env manually
const env = readFileSync('d:/bisconnect-compliance-hub/.env', 'utf8');
const getVar = (name) => {
  const match = env.match(new RegExp(`^${name}="?([^"\\n]+)"?`, 'm'));
  return match ? match[1] : null;
};

const url = getVar('VITE_SUPABASE_URL');
const key = getVar('VITE_SUPABASE_PUBLISHABLE_KEY');

console.log('Connecting to:', url);

const supabase = createClient(url, key, {
  global: {
    fetch: (input, init) => {
      const h = new Headers(init?.headers);
      if (key.startsWith('sb_') && h.get('Authorization') === `Bearer ${key}`) h.delete('Authorization');
      h.set('apikey', key);
      return fetch(input, { ...init, headers: h });
    }
  },
  auth: { persistSession: false, autoRefreshToken: false }
});

const tables = [
  'products',
  'bis_standards',
  'testing_requirements',
  'certification_requirements',
  'required_documents',
  'laboratories',
  'laboratory_categories',
  'bookmarks',
  'search_history',
  'feedback'
];

console.log('\n=== Row counts ===');
for (const t of tables) {
  const { count, error } = await supabase.from(t).select('*', { count: 'exact', head: true });
  console.log(`  ${t.padEnd(32)}: ${error ? 'ERROR — ' + error.message : count}`);
}

// Check verification_status distribution in bis_standards
console.log('\n=== bis_standards verification_status ===');
const { data: stdStatus } = await supabase
  .from('bis_standards')
  .select('verification_status, is_demo');
if (stdStatus) {
  const groups = {};
  for (const r of stdStatus) {
    const k = `${r.verification_status} / is_demo=${r.is_demo}`;
    groups[k] = (groups[k] || 0) + 1;
  }
  for (const [k, v] of Object.entries(groups)) console.log(`  ${k}: ${v}`);
}

// Check testing_requirements verification_status distribution
console.log('\n=== testing_requirements verification_status ===');
const { data: testStatus } = await supabase
  .from('testing_requirements')
  .select('verification_status');
if (testStatus) {
  const groups = {};
  for (const r of testStatus) {
    const k = r.verification_status;
    groups[k] = (groups[k] || 0) + 1;
  }
  for (const [k, v] of Object.entries(groups)) console.log(`  ${k}: ${v}`);
}

// Sample: list all standard numbers currently in bis_standards
console.log('\n=== bis_standards standard_number list ===');
const { data: stds } = await supabase
  .from('bis_standards')
  .select('standard_number, verification_status, is_demo')
  .order('standard_number');
if (stds) {
  for (const s of stds) {
    console.log(`  ${s.standard_number.padEnd(35)} verified=${s.verification_status.padEnd(12)} demo=${s.is_demo}`);
  }
}

// Sample join: products → bis_standards
console.log('\n=== Sample: products → bis_standards (first 3) ===');
const { data: prodStd } = await supabase
  .from('products')
  .select('product_slug, product_name, bis_standards(standard_number, verification_status)')
  .limit(3);
if (prodStd) {
  for (const p of prodStd) {
    const stds = p.bis_standards;
    const stdList = Array.isArray(stds)
      ? stds.map(s => s.standard_number).join(', ')
      : stds?.standard_number ?? 'none';
    console.log(`  ${p.product_slug.padEnd(28)} → ${stdList}`);
  }
}

console.log('\nDone.');
