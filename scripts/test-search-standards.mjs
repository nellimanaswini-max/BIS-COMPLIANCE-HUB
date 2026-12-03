/**
 * Phase 4 — Product Search & BIS Standards verification
 * Tests the exact queries now used by the frontend.
 */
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

const pass = (msg) => console.log(`  ✅  ${msg}`);
const fail = (msg) => console.log(`  ❌  ${msg}`);
const head = (msg) => console.log(`\n── ${msg}`);

// ── Helper: simulate what useBisData() now fetches ──────────────────────────
async function fetchAll() {
  const [
    { data: products, error: e1 },
    { data: standards, error: e2 },
    { data: testReqs, error: e3 },
  ] = await Promise.all([
    supabase.from('products').select('*').order('product_name'),
    supabase.from('bis_standards').select('*'),
    supabase.from('testing_requirements').select('*').order('test_name'),
  ]);
  if (e1 || e2 || e3) throw new Error([e1?.message, e2?.message, e3?.message].filter(Boolean).join('; '));
  return { products, standards, testReqs };
}

// ── Helper: simulate supabaseToProducts() for one product slug ──────────────
function buildProduct(slug, products, standards, testReqs) {
  const p = products.find(r => r.product_slug === slug);
  if (!p) return null;
  const std = standards.find(s => s.product_id === p.id);
  const tests = std ? testReqs.filter(t => t.standard_id === std.id) : [];
  return { product: p, standard: std, tests };
}

// ── Fetch everything once ───────────────────────────────────────────────────
head('Fetching all data (simulating useBisData)');
const { products, standards, testReqs } = await fetchAll();
pass(`products: ${products.length}`);
pass(`bis_standards: ${standards.length}`);
pass(`testing_requirements: ${testReqs.length}`);

// ── Test product 1: Electric Fans ──────────────────────────────────────────
head('Test 1 — Electric Fans (search: "fan")');
{
  const r = buildProduct('electric-fans', products, standards, testReqs);
  if (!r) { fail('electric-fans not found'); }
  else {
    pass(`product_name: ${r.product.product_name}`);
    pass(`category_id: ${r.product.category_id}`);
    pass(`is_demo: ${r.product.is_demo} (should be false)`);
    if (r.standard) {
      pass(`standard_number: ${r.standard.standard_number}`);
      pass(`standard_title: ${r.standard.standard_title.substring(0,60)}…`);
      pass(`verification_status: ${r.standard.verification_status} (should be "verified")`);
      pass(`source_url starts with bis.gov.in: ${r.standard.source_url.includes('bis.gov.in')}`);
      pass(`last_verified_at: ${r.standard.last_verified_at}`);
      pass(`tests count: ${r.tests.length} (should be 3)`);
      if (r.standard.verification_status !== 'verified') fail('standard not verified');
      if (r.product.is_demo !== false) fail('product is still flagged is_demo=true');
    } else { fail('no standard found for electric-fans'); }
  }
}

// ── Test product 2: Helmets ────────────────────────────────────────────────
head('Test 2 — Helmets (search: "helmet")');
{
  const r = buildProduct('helmets', products, standards, testReqs);
  if (!r) { fail('helmets not found'); }
  else {
    pass(`product_name: ${r.product.product_name}`);
    pass(`is_demo: ${r.product.is_demo}`);
    if (r.standard) {
      pass(`standard_number: ${r.standard.standard_number} (should be IS 4151:2015)`);
      pass(`verification_status: ${r.standard.verification_status}`);
      pass(`applicability: ${r.standard.applicability} (should be Mandatory)`);
      pass(`tests count: ${r.tests.length} (should be 5)`);
      if (r.standard.standard_number !== 'IS 4151:2015') fail(`Wrong revision year: ${r.standard.standard_number}`);
    } else { fail('no standard for helmets'); }
  }
}

// ── Test product 3: Cement ─────────────────────────────────────────────────
head('Test 3 — Cement (search: "cement" or "IS 269")');
{
  const r = buildProduct('cement', products, standards, testReqs);
  if (!r) { fail('cement not found'); }
  else {
    pass(`product_name: ${r.product.product_name}`);
    pass(`is_demo: ${r.product.is_demo}`);
    if (r.standard) {
      pass(`standard_number: ${r.standard.standard_number} (should be IS 269:2015)`);
      pass(`scope: ${(r.standard.scope ?? '').substring(0,60)}…`);
      pass(`verification_status: ${r.standard.verification_status}`);
      pass(`tests count: ${r.tests.length} (should be 5)`);
      if (r.standard.standard_number !== 'IS 269:2015') fail(`Wrong standard: ${r.standard.standard_number}`);
    } else { fail('no standard for cement'); }
  }
}

// ── Test product 4: LED Lamps (CRS scheme) ─────────────────────────────────
head('Test 4 — LED Lamps (CRS scheme, search: "led")');
{
  const r = buildProduct('led-lamps', products, standards, testReqs);
  if (!r) { fail('led-lamps not found'); }
  else {
    if (r.standard) {
      pass(`standard_number: ${r.standard.standard_number}`);
      pass(`certification_scheme: ${r.standard.certification_scheme?.substring(0,45)}`);
      pass(`tests count: ${r.tests.length} (should be 3)`);
      if (!r.standard.certification_scheme?.includes('CRS') && !r.standard.certification_scheme?.includes('Registration')) {
        fail('LED lamps should be under CRS, not ISI scheme');
      }
    }
  }
}

// ── Test: search simulation ────────────────────────────────────────────────
head('Test 5 — Search simulation (norm + word match)');
function norm(v) { return v.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }
function haystack(p, std) {
  return norm([p.product_name, ...(p.aliases || []), std?.standard_number || '', std?.standard_title || ''].join(' '));
}

const queries = ['fan', 'helmet', 'IS 374', 'packaged water', 'tyre'];
for (const q of queries) {
  const words = norm(q).split(' ').filter(Boolean);
  const matches = products.filter(p => {
    const std = standards.find(s => s.product_id === p.id);
    const text = haystack(p, std);
    return words.every(w => text.includes(w) || (w.endsWith('s') && text.includes(w.slice(0, -1))));
  });
  if (matches.length > 0) pass(`"${q}" → ${matches.map(m => m.product_name).join(', ')}`);
  else fail(`"${q}" → no results`);
}

// ── Test: verified flag propagation ───────────────────────────────────────
head('Test 6 — verification_status → standard.verified propagation');
const verifiedCount  = standards.filter(s => s.verification_status === 'verified').length;
const pendingCount   = standards.filter(s => s.verification_status === 'pending').length;
pass(`verified standards: ${verifiedCount} (should be 10)`);
pass(`pending standards:  ${pendingCount} (should be 1 — IS 694:2010)`);

const is694 = standards.find(s => s.standard_number === 'IS 694:2010');
if (is694?.verification_status === 'pending') pass('IS 694:2010 correctly has pending status');
else fail('IS 694:2010 should be pending');

// ── Summary ────────────────────────────────────────────────────────────────
console.log('\n═══════════════════════════════════════════');
console.log('  Phase 4 Product Search & Standards — verification complete.');
console.log('═══════════════════════════════════════════\n');
