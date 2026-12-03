import { createFileRoute, Link } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { BookOpen, SearchX } from "lucide-react";
import { z } from "zod";
import { OfficialLink, RecordBadge, VerifiedBadge, VerifyBadge } from "@/components/badges";
import { BookmarkButton } from "@/components/bookmark-button";
import { container, EmptyState, PageHeader } from "@/components/page-header";
import { CategorySelect } from "@/components/product-picker";
import { Input } from "@/components/ui/input";
import { categoryName } from "@/data/bis";
import { useBisData } from "@/lib/bis-queries";
import { searchProducts } from "@/lib/search";
import { pageHead } from "@/lib/seo";

const schema = z.object({
  q:        fallback(z.string(), "").default(""),
  category: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/standards")({
  validateSearch: zodValidator(schema),
  head: () => pageHead(
    "Explore BIS Standards",
    "Browse Indian Standards by IS number, title or product category.",
  ),
  component: StandardsPage,
});

function StandardsPage() {
  const { q, category }  = Route.useSearch();
  const navigate         = Route.useNavigate();
  const { products, productsLoading, status } = useBisData();
  const results = searchProducts(q, category, products);
  const go = (next: { q: string; category: string }) =>
    void navigate({ to: "/standards", search: next, replace: true });

  const isChecking = status === "checking";
  const hasError   = status === "sample" && !isChecking;

  return (
    <>
      <PageHeader
        icon={BookOpen}
        title="Explore BIS Standards"
        description="Search by IS number or standard title, and filter by product category."
      />

      <div className={`${container} py-8`}>

        {/* Search controls */}
        <div className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          <div>
            <label htmlFor="std-q" className="mb-1.5 block text-sm font-medium">
              IS number or title
            </label>
            <Input
              id="std-q"
              className="h-10 bg-card"
              value={q}
              placeholder="e.g. IS 374:2019 or helmets"
              onChange={(e) => go({ q: e.target.value, category })}
            />
          </div>
          <CategorySelect value={category} onChange={(v) => go({ q, category: v })} />
        </div>

        {/* Status line */}
        {hasError && (
          <p role="alert" className="mt-4 text-sm text-warning-foreground">
            Database is currently unreachable — showing cached sample data.
          </p>
        )}

        {/* Loading skeleton */}
        {(isChecking || productsLoading) && results.length === 0 ? (
          <div className="mt-6 grid gap-4 lg:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-56 animate-pulse rounded-2xl border border-border bg-card" />
            ))}
          </div>
        ) : results.length === 0 ? (
          <div className="mt-6">
            <EmptyState icon={SearchX} title="No matching standard found">
              <p>Try a different IS number, a shorter title, or clear the category filter.</p>
            </EmptyState>
          </div>
        ) : (
          <>
            <p role="status" className="mt-4 text-sm text-muted-foreground">
              {results.length} {results.length === 1 ? "standard" : "standards"} found
            </p>
            <div className="mt-4 grid gap-4 lg:grid-cols-2">
              {results.map((p) => (
                <StandardCard key={p.id} product={p} />
              ))}
            </div>
          </>
        )}
      </div>
    </>
  );
}

// ── StandardCard ─────────────────────────────────────────────────────────────
// Extracted to keep StandardsPage readable and to centralise badge logic.

type StandardCardProps = { product: import("@/data/bis").Product };

function StandardCard({ product: p }: StandardCardProps) {
  const { standard } = p;

  return (
    <article className="card-lift rounded-2xl border border-border bg-card p-6 text-sm">

      {/* Header: IS number badge + status badges */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-md bg-primary px-2.5 py-1 font-semibold text-primary-foreground">
          {standard.number}
        </span>
        <div className="flex flex-wrap gap-2">
          <RecordBadge sampleOnly={Boolean(p.sampleOnly)} isDemo={p.isDemo} />
          {standard.verified
            ? <VerifiedBadge />
            : <VerifyBadge />
          }
        </div>
      </div>

      {/* Title */}
      <h2 className="mt-3 text-base font-semibold">{standard.title}</h2>

      {/* Description / scope */}
      <p className="mt-2 text-muted-foreground">{standard.description}</p>

      {/* Metadata grid */}
      <dl className="mt-3 space-y-1">
        <div>
          <dt className="inline font-medium">Applies to: </dt>
          <dd className="inline text-muted-foreground">{standard.appliesTo}</dd>
        </div>
        <div>
          <dt className="inline font-medium">Category: </dt>
          <dd className="inline text-muted-foreground">{categoryName(p.categoryId)}</dd>
        </div>
        <div>
          <dt className="inline font-medium">Status: </dt>
          <dd className="inline text-muted-foreground">{standard.status}</dd>
        </div>
        <div>
          <dt className="inline font-medium">Last verified: </dt>
          <dd className="inline text-muted-foreground">{standard.lastUpdated}</dd>
        </div>
      </dl>

      {/* Footer: official link, bookmark, view product */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
        <OfficialLink href={standard.referenceUrl}>
          Official BIS reference
        </OfficialLink>
        <div className="flex items-center gap-3">
          <BookmarkButton productId={p.id} standardNumber={standard.number} />
          <Link
            to="/products/$productId"
            params={{ productId: p.id }}
            className="font-medium text-sky hover:underline"
          >
            View product
          </Link>
        </div>
      </div>
    </article>
  );
}
