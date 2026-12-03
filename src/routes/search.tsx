import { createFileRoute, Link } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { Search, SearchX } from "lucide-react";
import { z } from "zod";
import { container, EmptyState, PageHeader } from "@/components/page-header";
import { ProductCard } from "@/components/product-card";
import { CategorySelect } from "@/components/product-picker";
import { ProductSearch } from "@/components/product-search";
import { POPULAR_SEARCHES } from "@/data/bis";
import { appActions, useAppState } from "@/lib/app-store";
import { useBisData } from "@/lib/bis-queries";
import { searchProducts } from "@/lib/search";
import { pageHead } from "@/lib/seo";

const schema = z.object({
  q:        fallback(z.string(), "").default(""),
  category: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/search")({
  validateSearch: zodValidator(schema),
  head: () => pageHead("Product Search", "Search products and find the applicable Indian Standard."),
  component: SearchPage,
});

function SearchPage() {
  const { q, category } = Route.useSearch();
  const navigate         = Route.useNavigate();
  const { history }      = useAppState();
  const { products, productsLoading, status } = useBisData();
  const results = searchProducts(q, category, products);

  // ── derived state ──────────────────────────────────────────────────────────
  const isChecking = status === "checking";
  const hasError   = status === "sample" && !isChecking;
  const totalInDB  = products.filter((p) => !p.sampleOnly).length;
  const resultLabel = (() => {
    const n = results.length;
    const noun = n === 1 ? "product" : "products";
    if (isChecking || productsLoading) return "Searching…";
    if (q || category) return `${n} ${noun} found`;
    return `${n} ${noun} in database`;
  })();

  return (
    <>
      <PageHeader
        icon={Search}
        title="Product Search"
        description="Enter a product name, IS number or category to find the applicable BIS standard."
      >
        <div className="max-w-2xl text-foreground">
          <ProductSearch key={q} initialQuery={q} category={category} />
        </div>
      </PageHeader>

      <div className={`${container} py-8`}>

        {/* Filters row */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="w-full max-w-xs">
            <CategorySelect
              value={category}
              onChange={(v) => void navigate({ to: "/search", search: { q, category: v } })}
            />
          </div>

          {/* Recent searches */}
          {history.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted-foreground">Recent:</span>
              {history.map((h) => (
                <Link
                  key={h}
                  to="/search"
                  search={{ q: h }}
                  className="rounded-full bg-secondary px-3 py-1 text-primary transition-colors hover:bg-accent"
                >
                  {h}
                </Link>
              ))}
              <button
                type="button"
                onClick={() => appActions.clearHistory()}
                className="cursor-pointer text-muted-foreground underline-offset-4 hover:underline"
              >
                Clear
              </button>
            </div>
          ) : null}
        </div>

        {/* Result count / status line */}
        <p
          role="status"
          aria-live="polite"
          className="mt-6 text-sm text-muted-foreground"
        >
          {resultLabel}
          {hasError ? " (database unreachable — showing sample data)" : ""}
          {status === "connected" && !q && !category ? ` · ${totalInDB} verified BIS records` : ""}
        </p>

        {/* Loading skeleton */}
        {(isChecking || productsLoading) && results.length === 0 ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-48 animate-pulse rounded-2xl border border-border bg-card" />
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className="mt-4">
            <EmptyState
              icon={SearchX}
              title={`No matching product found${q ? ` for "${q}"` : ""}`}
            >
              <p>
                {q
                  ? "Check the spelling or try a shorter keyword. You can also search by IS number."
                  : "Select a category or type a product name to begin."}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {POPULAR_SEARCHES.map((s) => (
                  <Link
                    key={s}
                    to="/search"
                    search={{ q: s }}
                    className="rounded-full bg-secondary px-3 py-1 font-medium text-primary hover:bg-accent"
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </EmptyState>
          </div>
        )}
      </div>
    </>
  );
}
