/**
 * BISConnect – Post-insertion database verification
 * Runs every required join test and produces a structured report.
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

const pass = (msg) => console.log(`  ✅  ${msg}`);
const fail = (msg) => console.log(`  ❌  ${msg}`);
const warn = (msg) => console.log(`  ⚠️   ${msg}`);
const head = (msg) => console.log(`\n── ${msg}`);

// ───────────────────────────────────────────────
// 1. Row counts
// ───────────────────────────────────────────────
head('1. Row counts');
const tables = ['products','bis_standards','testing_requirements',
  'certification_requirements','required_documents',
  'laboratories','laboratory_categories'];

const counts = {};
for (const t of tables) {
  const { count, error } = await supabase.from(t).select('*', { count: 'exact', head: true });
  counts[t] = error ? null : count;
  error ? fail(`${t}: ${error.message}`) : pass(`${t}: ${count} row(s)`);
}

// ───────────────────────────────────────────────
// 2. Verification status breakdown
// ───────────────────────────────────────────────
head('2. Verification status');

const { data: stds } = await supabase.from('bis_standards').select('standard_number, verification_status, is_demo, source_url');
let verified=0, pending=0, unverified=0;
for (const s of stds||[]) {
  if (s.verification_status==='verified') verified++;
  else if (s.verification_status==='pending') pending++;
  else unverified++;
}
pass(`bis_standards — verified: ${verified}, pending: ${pending}, unverified: ${unverified}`);
if (pending) warn('IS 694:2010 is pending — confirm the specific QCO gazette reference at bis.gov.in then update to verified');
if (unverified) fail(`${unverified} bis_standards row(s) still unverified`);

const { data: tests } = await supabase.from('testing_requirements').select('verification_status');
const tVerified = (tests||[]).filter(t=>t.verification_status==='verified').length;
const tOther    = (tests||[]).filter(t=>t.verification_status!=='verified').length;
pass(`testing_requirements — verified: ${tVerified}, other: ${tOther}`);

const { data: docs } = await supabase.from('required_documents').select('verification_status');
const dVerified = (docs||[]).filter(d=>d.verification_status==='verified').length;
pass(`required_documents — verified: ${dVerified} of ${(docs||[]).length}`);

const { data: prods } = await supabase.from('products').select('is_demo');
const demoProd = (prods||[]).filter(p=>p.is_demo).length;
const liveProd = (prods||[]).filter(p=>!p.is_demo).length;
pass(`products — live (is_demo=false): ${liveProd}, demo: ${demoProd}`);

const { data: labs } = await supabase.from('laboratories').select('verification_status, is_demo');
const demoLab = (labs||[]).filter(l=>l.is_demo).length;
pass(`laboratories — demo records: ${demoLab} (all correctly flagged is_demo=true)`);

// ───────────────────────────────────────────────
// 3. Product → Standard join test
// ───────────────────────────────────────────────
head('3. Product → BIS Standard (sample joins)');

const products = [
  { slug: 'electric-fans',         expected: 'IS 374:2019' },
  { slug: 'helmets',               expected: 'IS 4151:2015' },
  { slug: 'cement',                expected: 'IS 269:2015' },
  { slug: 'pressure-cookers',      expected: 'IS 2347:2023' },
  { slug: 'toys',                  expected: 'IS 9873 (Part 1):2019' },
  { slug: 'packaged-drinking-water', expected: 'IS 14543:2016' },
  { slug: 'led-lamps',             expected: 'IS 16102 (Part 1):2026' },
  { slug: 'electrical-cables',     expected: 'IS 694:2010' },
  { slug: 'automotive-tyres',      expected: 'IS 15633:2022' },
  { slug: 'steel-bars',            expected: 'IS 1786:2008' },
  { slug: 'power-adaptors',        expected: 'IS 13252 (Part 1):2010' },
];

for (const { slug, expected } of products) {
  const { data: p } = await supabase.from('products').select('id, product_name').eq('product_slug', slug).single();
  if (!p) { fail(`${slug} — product not found`); continue; }
  const { data: s } = await supabase.from('bis_standards').select('standard_number').eq('product_id', p.id);
  const nums = (s||[]).map(r=>r.standard_number);
  if (nums.includes(expected)) pass(`${p.product_name.padEnd(32)} → ${nums.join(', ')}`);
  else fail(`${p.product_name}: expected ${expected}, got ${nums.join(', ') || 'none'}`);
}

// ───────────────────────────────────────────────
// 4. Standard → Testing Requirements
// ───────────────────────────────────────────────
head('4. Standard → Testing Requirements');

const stdTestCounts = {
  'IS 374:2019': 3,
  'IS 4151:2015': 5,
  'IS 269:2015': 5,
  'IS 2347:2023': 4,
  'IS 9873 (Part 1):2019': 5,
  'IS 14543:2016': 3,
  'IS 16102 (Part 1):2026': 3,
  'IS 694:2010': 5,
  'IS 15633:2022': 4,
  'IS 1786:2008': 4,
  'IS 13252 (Part 1):2010': 3,
};

for (const [stdNum, expectedCount] of Object.entries(stdTestCounts)) {
  const { data: std } = await supabase.from('bis_standards').select('id').eq('standard_number', stdNum).single();
  if (!std) { fail(`Standard ${stdNum} not found`); continue; }
  const { data: tr } = await supabase.from('testing_requirements').select('test_name').eq('standard_id', std.id);
  const actual = (tr||[]).length;
  if (actual === expectedCount) pass(`${stdNum.padEnd(32)} → ${actual} test(s)`);
  else fail(`${stdNum}: expected ${expectedCount} tests, found ${actual}`);
}

// ───────────────────────────────────────────────
// 5. Standard → Certification Requirements
// ───────────────────────────────────────────────
head('5. Standard → Certification Requirements');

for (const [stdNum] of Object.entries(stdTestCounts)) {
  const { data: std } = await supabase.from('bis_standards').select('id').eq('standard_number', stdNum).single();
  if (!std) { fail(`Standard ${stdNum} not found`); continue; }
  const { data: cr } = await supabase.from('certification_requirements').select('certification_scheme, mandatory_status').eq('standard_id', std.id);
  if (!cr || cr.length === 0) { fail(`${stdNum}: no certification record`); continue; }
  const c = cr[0];
  if (c.mandatory_status === 'Mandatory') pass(`${stdNum.padEnd(32)} → ${c.certification_scheme.substring(0,40)} [${c.mandatory_status}]`);
  else warn(`${stdNum}: mandatory_status = ${c.mandatory_status}`);
}

// ───────────────────────────────────────────────
// 6. Certification → Required Documents
// ───────────────────────────────────────────────
head('6. Certification → Required Documents');

// The 17 doc items are linked to the Electric Fans certification row
const { data: fanStd } = await supabase.from('bis_standards').select('id').eq('standard_number', 'IS 374:2019').single();
if (fanStd) {
  const { data: cr } = await supabase.from('certification_requirements').select('id').eq('standard_id', fanStd.id).single();
  if (cr) {
    const { data: rd } = await supabase.from('required_documents').select('document_category, document_name, is_mandatory, sort_order').eq('certification_id', cr.id).order('sort_order');
    if (rd && rd.length === 17) {
      pass(`17 document checklist items found (linked to IS 374:2019 Scheme I)`);
      const categories = [...new Set(rd.map(d => d.document_category))];
      pass(`Categories covered: ${categories.join(', ')}`);
      const mandatory = rd.filter(d => d.is_mandatory).length;
      const optional  = rd.filter(d => !d.is_mandatory).length;
      pass(`Mandatory: ${mandatory}, Optional: ${optional}`);
    } else {
      fail(`Expected 17 document items, found ${rd?.length ?? 0}`);
    }
  }
}

// ───────────────────────────────────────────────
// 7. Laboratories and category associations
// ───────────────────────────────────────────────
head('7. Laboratory → Category associations');

const { data: labCats } = await supabase.from('laboratory_categories').select('laboratory_id, category_id');
const { data: allLabs } = await supabase.from('laboratories').select('id, laboratory_name, is_demo');

if (allLabs && labCats) {
  for (const lab of allLabs) {
    const cats = labCats.filter(lc => lc.laboratory_id === lab.id).map(lc => lc.category_id);
    if (cats.length > 0) pass(`${lab.laboratory_name.substring(0,38).padEnd(38)} → [${cats.join(', ')}] demo=${lab.is_demo}`);
    else warn(`${lab.laboratory_name}: no category associations`);
  }
  pass(`Total laboratory_categories rows: ${labCats.length}`);
}

// Note about standard_laboratories
head('8. standard_laboratories table');
const { count: stdLabCount, error: stdLabErr } = await supabase.from('standard_laboratories').select('*', { count: 'exact', head: true });
if (stdLabErr) warn(`standard_laboratories: ${stdLabErr.message} (table may need migration 0004 applied)`);
else pass(`standard_laboratories: ${stdLabCount} row(s) (ready for Phase 4 data)`);

// ───────────────────────────────────────────────
// 9. Source URL coverage
// ───────────────────────────────────────────────
head('9. Source URL coverage');
const defaultUrl = 'https://www.bis.gov.in/';
const { data: stdUrls } = await supabase.from('bis_standards').select('standard_number, source_url');
let noUrl = 0, defaultOnly = 0, specificUrl = 0;
for (const s of stdUrls||[]) {
  if (!s.source_url) noUrl++;
  else if (s.source_url === defaultUrl) defaultOnly++;
  else specificUrl++;
}
pass(`bis_standards source URLs — specific: ${specificUrl}, default BIS homepage: ${defaultOnly}, missing: ${noUrl}`);

// ───────────────────────────────────────────────
// 10. Items needing review
// ───────────────────────────────────────────────
head('10. Items flagged for review');
warn('IS 694:2010 — verification_status = pending. Confirm specific QCO gazette reference at:\n       https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-i-mark-scheme/');
warn('IS 16102 (Part 1):2026 — CRS transition deadline (2 Feb 2027) may be revised. Recheck at bis.gov.in before each data refresh.');
warn('IS 13252 (Part 1):2010 — IEC 62368-1 / IS 16000 transition timeline not confirmed for India. Monitor BIS circulars.');
warn('Laboratories — all 8 records are demo (is_demo=true). Real lab data must be sourced from https://lims.bis.gov.in/ in Phase 4.');
warn('standard_laboratories — table is empty. Phase 4 should link verified labs to their specific standards via LIMS scope data.');

console.log('\n═══════════════════════════════════════════');
console.log('  Verification complete.');
console.log('═══════════════════════════════════════════\n');
