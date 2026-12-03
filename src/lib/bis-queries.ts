import { queryOptions, useQuery } from "@tanstack/react-query";
import { useHydrated } from "@tanstack/react-router";
import { LABS, PRODUCTS, type Lab, type Product } from "@/data/bis";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import {
  supabaseToProducts,
  supabaseToLab,
  type SupabaseTestReq,
} from "@/lib/api-adapters";

// These run with useQuery so they execute in the browser only, never during SSR.
// Until Supabase answers — and whenever it cannot be reached — every screen falls
// back to the sample records in src/data/bis.ts.
const shared = { retry: false, staleTime: 60_000 } as const;

// ---------------------------------------------------------------------------
// Health check: probe with a minimal products query
// ---------------------------------------------------------------------------
const healthQuery = queryOptions({
  queryKey: ["bis", "health"],
  queryFn: async (): Promise<true> => {
    const { error } = await supabase.from("products").select("id").limit(1);
    if (error) throw new Error(error.message);
    return true;
  },
  ...shared,
});

// ---------------------------------------------------------------------------
// Products + standards
// ---------------------------------------------------------------------------
const productsQuery = queryOptions({
  queryKey: ["bis", "products"],
  queryFn: async (): Promise<Product[]> => {
    const [
      { data: products, error: prodErr },
      { data: standards, error: stdErr },
      { data: testReqs, error: testErr },
    ] = await Promise.all([
      supabase.from("products").select("*").order("product_name"),
      supabase.from("bis_standards").select("*"),
      supabase.from("testing_requirements").select("*").order("test_name"),
    ]);

    if (prodErr) throw new Error(prodErr.message);
    if (stdErr)  throw new Error(stdErr.message);
    if (testErr) throw new Error(testErr.message);

    return supabaseToProducts(products ?? [], standards ?? [], testReqs ?? []);
  },
  ...shared,
});

// ---------------------------------------------------------------------------
// Laboratories
// ---------------------------------------------------------------------------
const labsQuery = queryOptions({
  queryKey: ["bis", "labs"],
  queryFn: async (): Promise<Lab[]> => {
    const [{ data: labs, error: labErr }, { data: cats, error: catErr }] =
      await Promise.all([
        supabase.from("laboratories").select("*").order("laboratory_name"),
        supabase.from("laboratory_categories").select("*"),
      ]);

    if (labErr) throw new Error(labErr.message);
    if (catErr) throw new Error(catErr.message);

    return (labs ?? []).map((l) => supabaseToLab(l, cats ?? []));
  },
  ...shared,
});

// ---------------------------------------------------------------------------
// Exported types and hook
// ---------------------------------------------------------------------------
export type BackendStatus = "checking" | "connected" | "partial" | "sample";

export type BisData = {
  products: Product[];
  labs: Lab[];
  /** True while the first answer for products is still on its way. */
  productsLoading: boolean;
  status: BackendStatus;
};

export function useBisData(): BisData {
  const health   = useQuery(healthQuery);
  const products = useQuery(productsQuery);
  const labs     = useQuery(labsQuery);
  // A section can finish hydrating after the backend has answered; it must
  // still start from the sample data the server rendered, then switch.
  const hydrated = useHydrated();
  if (!hydrated) {
    return { products: PRODUCTS, labs: LABS, productsLoading: true, status: "checking" };
  }

  let status: BackendStatus = "sample";
  if (health.isPending || products.isPending || labs.isPending) status = "checking";
  else if (health.isSuccess && products.isSuccess && labs.isSuccess) status = "connected";
  else if (products.isSuccess || labs.isSuccess) status = "partial";

  return {
    products:        products.data ?? PRODUCTS,
    labs:            labs.data     ?? LABS,
    productsLoading: products.isPending,
    status,
  };
}

export function findProduct(products: Product[], id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function labsFor(labs: Lab[], categoryId: string): Lab[] {
  return labs.filter((l) => l.categoryIds.includes(categoryId));
}

// ---------------------------------------------------------------------------
// Exported types for certification and documents
// ---------------------------------------------------------------------------
export type CertificationReq = Tables<"certification_requirements">;
export type RequiredDocument  = Tables<"required_documents">;

// ---------------------------------------------------------------------------
// Certification requirements
// ---------------------------------------------------------------------------
const certReqsQuery = queryOptions({
  queryKey: ["bis", "certReqs"],
  queryFn: async (): Promise<CertificationReq[]> => {
    const { data, error } = await supabase
      .from("certification_requirements")
      .select("*");
    if (error) throw new Error(error.message);
    return data ?? [];
  },
  ...shared,
});

export function useCertificationReqs() {
  return useQuery(certReqsQuery);
}

/**
 * Finds the certification_requirements row for a product.
 * Uses product.standardId (populated by supabaseToProducts from the DB).
 * Returns undefined when no DB record exists (e.g. sample-only products).
 */
export function certReqForProduct(
  certReqs: CertificationReq[],
  product: Product,
): CertificationReq | undefined {
  if (!product.standardId) return undefined;
  return certReqs.find((c) => c.standard_id === product.standardId);
}

// ---------------------------------------------------------------------------
// Required documents — ordered by sort_order
// ---------------------------------------------------------------------------
const docItemsQuery = queryOptions({
  queryKey: ["bis", "docItems"],
  queryFn: async (): Promise<RequiredDocument[]> => {
    const { data, error } = await supabase
      .from("required_documents")
      .select("*")
      .order("sort_order");
    if (error) throw new Error(error.message);
    return data ?? [];
  },
  ...shared,
});

export function useDocumentItems() {
  return useQuery(docItemsQuery);
}

/**
 * Groups RequiredDocument rows into the DocCategory shape the DocChecklist
 * component expects.  Groups by document_category, ordered by sort_order.
 */
export function groupDocItems(items: RequiredDocument[]): Array<{
  id: string;
  name: string;
  items: Array<{ id: string; label: string; description: string | null; isMandatory: boolean }>;
}> {
  const categoryOrder: string[] = [];
  const categoryMap = new Map<string, typeof categoryOrder>();
  const grouped = new Map<string, Array<{ id: string; label: string; description: string | null; isMandatory: boolean }>>();

  for (const item of items) {
    const cat = item.document_category;
    if (!grouped.has(cat)) {
      grouped.set(cat, []);
      categoryOrder.push(cat);
    }
    grouped.get(cat)!.push({
      id:          item.id,
      label:       item.document_name,
      description: item.document_description ?? null,
      isMandatory: item.is_mandatory,
    });
  }

  return categoryOrder.map((cat) => ({
    id:    cat.toLowerCase().replace(/\s+/g, "-"),
    name:  cat,
    items: grouped.get(cat) ?? [],
  }));
}

// ---------------------------------------------------------------------------
// Database statistics — real counts from Supabase
// ---------------------------------------------------------------------------
export type DbStats = {
  products:            number;
  standards:           number;
  testingRequirements: number;
  laboratories:        number;
  verifiedStandards:   number;
};

const dbStatsQuery = queryOptions({
  queryKey: ["bis", "stats"],
  queryFn: async (): Promise<DbStats> => {
    const [
      { count: products },
      { count: standards },
      { count: testing },
      { count: labs },
      { count: verified },
    ] = await Promise.all([
      supabase.from("products").select("*",             { count: "exact", head: true }),
      supabase.from("bis_standards").select("*",        { count: "exact", head: true }),
      supabase.from("testing_requirements").select("*", { count: "exact", head: true }),
      supabase.from("laboratories").select("*",         { count: "exact", head: true }),
      supabase.from("bis_standards").select("*",        { count: "exact", head: true })
                                    .eq("verification_status", "verified"),
    ]);
    return {
      products:            products            ?? 0,
      standards:           standards           ?? 0,
      testingRequirements: testing             ?? 0,
      laboratories:        labs                ?? 0,
      verifiedStandards:   verified            ?? 0,
    };
  },
  ...shared,
});

export function useDbStats() {
  return useQuery(dbStatsQuery);
}

// ---------------------------------------------------------------------------
// Bookmarks — DB-backed (requires Supabase Auth)
//
// The bookmarks table has RLS: each row is owned by an authenticated user.
// Unauthenticated requests return an empty list — no data is exposed.
// Until the auth UI is built the localStorage path in app-store.ts is the
// primary store; this hook is wired but returns [] for anon visitors.
// ---------------------------------------------------------------------------
export type DbBookmark = Tables<"bookmarks">;

export function useDbBookmarks() {
  return useQuery({
    queryKey: ["bis", "dbBookmarks"],
    queryFn: async (): Promise<DbBookmark[]> => {
      // getSession() is safe to call with no active session — returns null, not an error.
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return [];          // anonymous: return empty list, never expose rows
      const { data, error } = await supabase
        .from("bookmarks")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) throw new Error(error.message);
      return data ?? [];
    },
    ...shared,
  });
}
