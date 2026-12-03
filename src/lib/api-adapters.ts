import { z } from "zod";
import {
  LABS,
  OFFICIAL_BIS_URL,
  PRODUCTS,
  type Lab,
  type Product,
  type Standard,
} from "@/data/bis";
import type { Tables } from "@/integrations/supabase/types";

// ---------------------------------------------------------------------------
// Supabase row shapes (typed from generated types)
// ---------------------------------------------------------------------------
export type SupabaseProduct    = Tables<"products">;
export type SupabaseStandard   = Tables<"bis_standards">;
export type SupabaseLab        = Tables<"laboratories">;
export type SupabaseLabCategory = Tables<"laboratory_categories">;
export type SupabaseTestReq    = Tables<"testing_requirements">;

// ---------------------------------------------------------------------------
// Legacy Express API schemas (kept for backwards-compat fallback)
// ---------------------------------------------------------------------------
const idSchema = z.union([z.string(), z.number()]).transform(String);
const text = z.string().nullish();

/** Shape returned by the old Express /api/products endpoint. */
export const apiProductSchema = z.object({
  id: idSchema,
  product_name: z.string(),
  category_id: z.string(),
  description: text,
  standard_id: idSchema.nullish(),
  is_number: text,
  standard_title: text,
  certification_applicability: text,
  standard_status: text,
});
export type ApiProduct = z.infer<typeof apiProductSchema>;

/** Shape returned by the old Express /api/standards endpoint. */
export const apiStandardSchema = z.object({
  id: idSchema,
  is_number: text,
  standard_title: text,
  description: text,
  applies_to: text,
  standard_status: text,
  certification_applicability: text,
  source_url: text,
  last_verified_at: text,
  product_id: idSchema.nullish(),
});
export type ApiStandard = z.infer<typeof apiStandardSchema>;

/** Shape returned by the old Express /api/laboratories endpoint. */
export const apiLabSchema = z.object({
  id: idSchema,
  laboratory_name: z.string(),
  address: text,
  city: text,
  state: text,
  contact_information: text,
  testing_capabilities: z.array(z.string()).nullish(),
  recognition_status: text,
  source_url: text,
  categories: z.array(z.object({ category_id: z.string() })).nullish(),
});
export type ApiLab = z.infer<typeof apiLabSchema>;

// ---------------------------------------------------------------------------
// Shared constants
// ---------------------------------------------------------------------------
export const NOT_AVAILABLE = "Not available";
const NOT_VERIFIED  = "Not verified (demo record)";
const REFERENCE_LABEL = "Bureau of Indian Standards (bis.gov.in)";

// ---------------------------------------------------------------------------
// Supabase → frontend model converters
// ---------------------------------------------------------------------------

/**
 * Converts a Supabase bis_standards row into the Standard shape the frontend expects.
 */
export function supabaseStandardToStandard(s: SupabaseStandard): Standard {
  return {
    number:         s.standard_number,
    title:          s.standard_title,
    description:    s.description  ?? NOT_AVAILABLE,
    appliesTo:      s.scope        ?? NOT_AVAILABLE,
    status:         s.standard_status,
    lastUpdated:    s.last_verified_at
                      ? new Date(s.last_verified_at).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })
                      : NOT_VERIFIED,
    referenceUrl:   s.source_url,
    referenceLabel: REFERENCE_LABEL,
    // verified = true only when the DB row carries verification_status = 'verified'
    verified:       s.verification_status === "verified",
  };
}

/**
 * Converts Supabase products + standards + testing_requirements rows into
 * the Product[] the frontend expects.
 *
 * A product may have more than one standard row (e.g. IS 9873 Part 1 + Part 2).
 * The frontend Product type currently holds a single `standard` object, so we use
 * the first row returned for the primary standard. All rows are preserved in the
 * database and will be accessible once the frontend type is extended.
 *
 * @param supabaseProducts  Rows from public.products
 * @param supabaseStandards Rows from public.bis_standards
 * @param supabaseTestReqs  Rows from public.testing_requirements (optional)
 * @param sample            Fallback sample data (src/data/bis.ts PRODUCTS)
 */
export function supabaseToProducts(
  supabaseProducts: SupabaseProduct[],
  supabaseStandards: SupabaseStandard[],
  supabaseTestReqs: SupabaseTestReq[] = [],
  sample: Product[] = PRODUCTS,
): Product[] {
  const sampleById = new Map(sample.map((p) => [p.id, p]));

  // Group all standards by product_id — preserves multiple standards per product
  const stdsByProduct = new Map<string, SupabaseStandard[]>();
  for (const s of supabaseStandards) {
    const existing = stdsByProduct.get(s.product_id) ?? [];
    existing.push(s);
    stdsByProduct.set(s.product_id, existing);
  }

  // Group test requirements by standard_id
  const testsByStandard = new Map<string, SupabaseTestReq[]>();
  for (const t of supabaseTestReqs) {
    const existing = testsByStandard.get(t.standard_id) ?? [];
    existing.push(t);
    testsByStandard.set(t.standard_id, existing);
  }

  const fromDB = supabaseProducts.map((p): Product => {
    const match      = sampleById.get(p.product_slug);
    const primaryStd = stdsByProduct.get(p.id)?.[0];

    const standard: Standard = primaryStd
      ? supabaseStandardToStandard(primaryStd)
      : match?.standard ?? {
          number:         NOT_AVAILABLE,
          title:          NOT_AVAILABLE,
          description:    NOT_AVAILABLE,
          appliesTo:      NOT_AVAILABLE,
          status:         NOT_VERIFIED,
          lastUpdated:    NOT_VERIFIED,
          referenceUrl:   OFFICIAL_BIS_URL,
          referenceLabel: REFERENCE_LABEL,
          verified:       false,
        };

    const certification = match?.certification ?? {
      indicative: (primaryStd?.applicability ?? "Not specified") as Product["certification"]["indicative"],
      scheme: primaryStd?.certification_scheme ?? NOT_AVAILABLE,
      note:   primaryStd?.certification_note ??
        "No certification information is available for this record. Confirm with BIS.",
    };

    // Prefer DB test requirements; fall back to sample data
    const dbTests = primaryStd
      ? (testsByStandard.get(primaryStd.id) ?? []).map(
          (t): import("@/data/bis").TestRequirement => ({
            type:       t.test_name,
            purpose:    t.test_description ?? NOT_AVAILABLE,
            parameters: t.test_parameters ?? [],
            reference:  t.standard_ref    ?? standard.number,
            procedure:  t.testing_method  ?? NOT_AVAILABLE,
          })
        )
      : [];

    return {
      id:           p.product_slug,
      name:         p.product_name,
      categoryId:   p.category_id,
      aliases:      p.aliases ?? [],
      summary:      p.summary ?? match?.summary ?? "",
      standard,
      certification,
      tests:        dbTests.length > 0 ? dbTests : (match?.tests ?? []),
      // is_demo = false in DB means this is a verified, production-quality record
      isDemo:       p.is_demo,
      // standardId lets certification/document pages look up related records directly
      standardId:   primaryStd?.id,
    };
  });

  // Keep sample-only products for any slug not returned by the DB
  const dbSlugs    = new Set(fromDB.map((p) => p.id));
  const sampleOnly = sample
    .filter((p) => !dbSlugs.has(p.id))
    .map((p): Product => ({ ...p, sampleOnly: true, isDemo: true }));

  return [...fromDB, ...sampleOnly];
}

/**
 * Converts a Supabase laboratories row + its category rows into the Lab shape.
 */
export function supabaseToLab(
  l: SupabaseLab,
  categories: SupabaseLabCategory[],
): Lab {
  return {
    id:             l.id,
    name:           l.laboratory_name,
    city:           l.city    ?? "",
    state:          l.state   ?? "",
    address:        l.address ?? NOT_AVAILABLE,
    contact:        l.contact_information ?? null,
    categoryIds:    categories
                      .filter((c) => c.laboratory_id === l.id)
                      .map((c) => c.category_id),
    capabilities:   l.testing_capabilities ?? [],
    recognition:    l.recognition_status,
    referenceUrl:   l.source_url,
  };
}

// ---------------------------------------------------------------------------
// Legacy Express API converters (unchanged — still used when VITE_API_URL is set)
// ---------------------------------------------------------------------------

function standardFor(p: ApiProduct, standards: ApiStandard[]): ApiStandard | undefined {
  return (
    standards.find((s) => s.product_id === p.id) ??
    (p.standard_id ? standards.find((s) => s.id === p.standard_id) : undefined)
  );
}

function toLegacyStandard(p: ApiProduct, s: ApiStandard | undefined): Standard {
  return {
    number:         p.is_number || s?.is_number || NOT_AVAILABLE,
    title:          p.standard_title || s?.standard_title || NOT_AVAILABLE,
    description:    s?.description || NOT_AVAILABLE,
    appliesTo:      s?.applies_to || NOT_AVAILABLE,
    status:         p.standard_status || s?.standard_status || NOT_VERIFIED,
    lastUpdated:    s?.last_verified_at || NOT_VERIFIED,
    referenceUrl:   s?.source_url || OFFICIAL_BIS_URL,
    referenceLabel: REFERENCE_LABEL,
    verified:       false,
  };
}

/**
 * Converts the legacy Express API products + standards response.
 * Backend products first; sample products the backend doesn't have stay visible
 * and are flagged `sampleOnly`.
 */
export function toProducts(
  apiProducts: ApiProduct[],
  apiStandards: ApiStandard[],
  sample: Product[] = PRODUCTS,
): Product[] {
  const sampleById = new Map(sample.map((p) => [p.id, p]));
  const fromBackend = apiProducts.map((p): Product => {
    const match = sampleById.get(p.id);
    const s     = standardFor(p, apiStandards);
    return {
      id:           p.id,
      name:         p.product_name,
      categoryId:   p.category_id,
      aliases:      match?.aliases ?? [],
      summary:      p.description || match?.summary || "",
      standard:     toLegacyStandard(p, s),
      certification: match?.certification ?? {
        indicative: "Not specified",
        scheme:     NOT_AVAILABLE,
        note:       p.certification_applicability ||
                    s?.certification_applicability ||
                    "No certification information is available for this record. Confirm with BIS.",
      },
      tests:        match?.tests ?? [],
    };
  });
  const backendIds = new Set(fromBackend.map((p) => p.id));
  const sampleOnly = sample
    .filter((p) => !backendIds.has(p.id))
    .map((p): Product => ({ ...p, sampleOnly: true }));
  return [...fromBackend, ...sampleOnly];
}

export function toLab(l: ApiLab): Lab {
  return {
    id:           l.id,
    name:         l.laboratory_name,
    city:         l.city    ?? "",
    state:        l.state   ?? "",
    address:      l.address || NOT_AVAILABLE,
    contact:      l.contact_information || null,
    categoryIds:  (l.categories ?? []).map((c) => c.category_id),
    capabilities: l.testing_capabilities ?? [],
    recognition:  l.recognition_status || LABS[0]?.recognition || NOT_VERIFIED,
    referenceUrl: l.source_url || OFFICIAL_BIS_URL,
  };
}
