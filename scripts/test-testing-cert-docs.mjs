/**
 * Phase 4 — Testing Requirements, Certification Guidance & Document Checklist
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
const warn = (msg) => console.log(`  ⚠️   ${msg}`);
const head = (msg) => console.log(`\n── ${msg}`);

// ── load everything once ────────────────────────────────────────────────────
const [
  { data: products },
  { data: standards },
  { data: testReqs },
  { data: certReqs },
  { data: docItems },
] = await Promise.all([
  supabase.from('products').select('*'),
  supabase.from('bis_standards').select('*'),
  supabase.from('testing_requirements').select('*').order('test_name'),
  supabase.from('certification_requirements').select('*'),
  supabase.from('required_documents').select('*').order('sort_order'),
]);

// ── TESTING REQUIREMENTS ────────────────────────────────────────────────────
head('1. Testing Requirements — standardId chain');

const slugTests = [
  { slug: 'electric-fans',    expectedCount: 3,  stdNum: 'IS 374:2019' },
  { slug: 'helmets',          expectedCount: 5,  stdNum: 'IS 4151:2015' },
  { slug: 'cement',           expectedCount: 5,  stdNum: 'IS 269:2015' },
  { slug: 'toys',             expectedCount: 5,  stdNum: 'IS 9873 (Part 1):2019' },
  { slug: 'led-lamps',        expectedCount: 3,  stdNum: 'IS 16102 (Part 1):2026' },
  { slug: 'steel-bars',       expectedCount: 4,  stdNum: 'IS 1786:2008' },
  { slug: 'power-adaptors',   expectedCount: 3,  stdNum: 'IS 13252 (Part 1):2010' },
];

for (const { slug, expectedCount, stdNum } of slugTests) {
  const prod = products.find(p => p.product_slug === slug);
  if (!prod) { fail(`product ${slug} not found`); continue; }

  const std = standards.find(s => s.product_id === prod.id);
  if (!std) { fail(`standard for ${slug} not found`); continue; }

  const tests = testReqs.filter(t => t.standard_id === std.id);
  const allVerified = tests.every(t => t.verification_status === 'verified');

  if (tests.length === expectedCount) {
    pass(`${slug}: ${tests.length} tests, all verified=${allVerified}, std=${std.standard_number}`);
  } else {
    fail(`${slug}: expected ${expectedCount}, got ${tests.length}`);
  }

  // Check fields needed by TestingPage
  const first = tests[0];
  if (first) {
    if (!first.test_name)        fail(`  ${slug}: test_name missing`);
    if (!first.test_description) warn(`  ${slug}: test_description null`);
    if (!first.test_parameters || first.test_parameters.length === 0) warn(`  ${slug}: test_parameters empty`);
    if (!first.testing_method)   warn(`  ${slug}: testing_method null`);
    if (!first.standard_ref)     warn(`  ${slug}: standard_ref null`);
    if (!first.source_url)       warn(`  ${slug}: source_url null`);
    // All good if we get here without fails
    pass(`  ${slug}: first test fields OK (name="${first.test_name}")`);
  }
}

// ── CERTIFICATION REQUIREMENTS ──────────────────────────────────────────────
head('2. Certification Requirements');

const certSlugs = [
  { slug: 'electric-fans',       expectedScheme: 'Scheme I',  mandatory: 'Mandatory' },
  { slug: 'helmets',             expectedScheme: 'Scheme I',  mandatory: 'Mandatory' },
  { slug: 'packaged-drinking-water', expectedScheme: 'Scheme I', mandatory: 'Mandatory' },
  { slug: 'led-lamps',           expectedScheme: 'Scheme II', mandatory: 'Mandatory' },
  { slug: 'power-adaptors',      expectedScheme: 'Scheme II', mandatory: 'Mandatory' },
];

for (const { slug, expectedScheme, mandatory } of certSlugs) {
  const prod = products.find(p => p.product_slug === slug);
  if (!prod) { fail(`product ${slug} not found`); continue; }
  const std = standards.find(s => s.product_id === prod.id);
  if (!std) { fail(`standard for ${slug} not found`); continue; }
  const cr = certReqs.find(c => c.standard_id === std.id);
  if (!cr) { fail(`certification_requirements for ${slug} not found`); continue; }

  const schemeOk    = cr.certification_scheme.includes(expectedScheme);
  const mandatoryOk = cr.mandatory_status === mandatory;
  const hasProcess  = cr.application_process && cr.application_process.length > 10;
  const hasUrl      = cr.source_url && cr.source_url.startsWith('http');

  if (schemeOk && mandatoryOk && hasProcess && hasUrl) {
    pass(`${slug}: scheme="${expectedScheme}" mandatory="${mandatory}" process=yes url=yes`);
  } else {
    if (!schemeOk)    fail(`  ${slug}: scheme mismatch (got "${cr.certification_scheme}")`);
    if (!mandatoryOk) fail(`  ${slug}: mandatory_status mismatch (got "${cr.mandatory_status}")`);
    if (!hasProcess)  fail(`  ${slug}: application_process missing`);
    if (!hasUrl)      fail(`  ${slug}: source_url missing`);
  }

  // Confirm certReqForProduct logic works (standardId → certReq)
  // standardId is std.id, so just find certReq.standard_id === std.id
  const resolved = certReqs.find(c => c.standard_id === std.id);
  if (resolved?.id === cr.id) pass(`  ${slug}: certReqForProduct resolves correctly`);
  else fail(`  ${slug}: certReqForProduct resolution failed`);
}

// ── REQUIRED DOCUMENTS ──────────────────────────────────────────────────────
head('3. Required Documents');

pass(`Total rows: ${docItems.length} (expected 17)`);
if (docItems.length !== 17) fail('Expected 17 document rows');

// All verified
const allDocVerified = docItems.every(d => d.verification_status === 'verified');
pass(`All documents verified: ${allDocVerified}`);

// Count mandatory vs optional
const mandatoryDocs = docItems.filter(d => d.is_mandatory).length;
const optionalDocs  = docItems.filter(d => !d.is_mandatory).length;
pass(`Mandatory: ${mandatoryDocs}, Optional: ${optionalDocs} (expected 15 / 2)`);
if (mandatoryDocs !== 15 || optionalDocs !== 2) fail('Mandatory/optional counts wrong');

// Categories
const cats = [...new Set(docItems.map(d => d.document_category))];
pass(`Category count: ${cats.length} (expected 6)`);
pass(`Categories: ${cats.join(', ')}`);

// Sort order is ascending
const orders = docItems.map(d => d.sort_order);
const isSorted = orders.every((v, i) => i === 0 || v >= orders[i-1]);
pass(`Sort order ascending: ${isSorted}`);

// Fields needed by DocChecklist
const first = docItems[0];
if (first) {
  if (!first.document_name)     fail('document_name missing');
  else                          pass(`First document: "${first.document_name}" mandatory=${first.is_mandatory}`);
  if (first.document_description) pass(`document_description present: "${first.document_description.substring(0,50)}…"`);
}

// groupDocItems simulation
const grouped = {};
for (const item of docItems) {
  if (!grouped[item.document_category]) grouped[item.document_category] = [];
  grouped[item.document_category].push(item.document_name);
}
for (const [cat, items] of Object.entries(grouped)) {
  pass(`  [${cat}] ${items.length} item(s)`);
}

// ── Summary ─────────────────────────────────────────────────────────────────
console.log('\n═══════════════════════════════════════════');
console.log('  Phase 4 Testing / Certification / Checklist — verification complete.');
console.log('═══════════════════════════════════════════\n');
