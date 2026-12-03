import { createFileRoute } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { GitCompareArrows } from "lucide-react";
import { z } from "zod";
import { DemoBadge, RecordBadge } from "@/components/badges";
import { container, EmptyState, PageHeader } from "@/components/page-header";
import { ProductPicker } from "@/components/product-picker";
import { categoryName, type Product } from "@/data/bis";
import { findProduct, useBisData } from "@/lib/bis-queries";
import { pageHead } from "@/lib/seo";

const schema = z.object({
  a: fallback(z.string(), "").default(""),
  b: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/compare")({
  validateSearch: zodValidator(schema),
  head: () =>
    pageHead(
      "Product Comparison",
      "Compare the standards and testing requirements of two products side by side.",
    ),
  component: ComparePage,
});

const ROWS: { label: string; value: (p: Product) => string }[] = [
  { label: "Category",                 value: (p) => categoryName(p.categoryId) },
  { label: "Indian Standard",          value: (p) => p.standard.number },
  { label: "Standard title",           value: (p) => p.standard.title },
  { label: "Applies to",               value: (p) => p.standard.appliesTo },
  { label: "Certification (indicative)", value: (p) => `${p.certification.indicative} — ${p.certification.scheme}` },
  { label: "Tests",                    value: (p) => p.tests.map((t) => t.type).join("; ") || "No tests available" },
  { label: "Standard status",          value: (p) => p.standard.status },
  { label: "Last verified",            value: (p) => p.standard.lastUpdated },
];

/** Column header for one product in the comparison table */
function ProductHeader({ p }: { p: Product }) {
  return (
    <span className="flex flex-col gap-1">
      <span>{p.name}</span>
      <span>
        <RecordBadge sampleOnly={Boolean(p.sampleOnly)} isDemo={p.isDemo} />
      </span>
    </span>
  );
}

function ComparePage() {
  const { a, b }   = Route.useSearch();
  const navigate   = Route.useNavigate();
  const { products, productsLoading } = useBisData();
  const pa = findProduct(products, a);
  const pb = findProduct(products, b);

  return (
    <>
      <PageHeader
        icon={GitCompareArrows}
        title="Product Comparison"
        description="Pick two products to compare their standards, certification and tests side by side."
      />
      <div className={`${container} space-y-6 py-8`}>

        {/* Product pickers */}
        <div className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          <ProductPicker
            id="compare-a"
            label="First product"
            value={pa?.id ?? ""}
            onChange={(v) => void navigate({ to: "/compare", search: { a: v, b } })}
          />
          <ProductPicker
            id="compare-b"
            label="Second product"
            value={pb?.id ?? ""}
            onChange={(v) => void navigate({ to: "/compare", search: { a, b: v } })}
          />
        </div>

        {/* Loading skeleton */}
        {productsLoading && (
          <div className="h-64 animate-pulse rounded-2xl border border-border bg-card" />
        )}

        {/* Comparison table */}
        {!productsLoading && pa && pb ? (
          <div className="overflow-x-auto rounded-2xl border border-border bg-card">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-primary text-primary-foreground">
                <tr>
                  <th className="p-4 font-semibold">Field</th>
                  <th className="p-4 font-semibold"><ProductHeader p={pa} /></th>
                  <th className="p-4 font-semibold"><ProductHeader p={pb} /></th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((r) => {
                  const va = r.value(pa);
                  const vb = r.value(pb);
                  const differs = va !== vb;
                  return (
                    <tr key={r.label} className="border-t border-border align-top">
                      <th className="p-4 font-medium">{r.label}</th>
                      <td className={`p-4 ${differs ? "text-foreground" : "text-muted-foreground"}`}>{va}</td>
                      <td className={`p-4 ${differs ? "text-foreground" : "text-muted-foreground"}`}>{vb}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : !productsLoading && (
          <EmptyState icon={GitCompareArrows} title="Choose two products to compare">
            <p>
              Select a first and a second product above to see their standards, certification
              and tests together.
            </p>
          </EmptyState>
        )}

        {/* Demo notice only when both products are demo/sample */}
        {pa && pb && (pa.sampleOnly || pa.isDemo) && (pb.sampleOnly || pb.isDemo) && (
          <p className="text-xs text-muted-foreground">
            <DemoBadge className="mr-1.5" />
            One or both products are demo records. Data should not be used for compliance decisions.
          </p>
        )}
      </div>
    </>
  );
}
