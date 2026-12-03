import { createFileRoute, Link } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { ArrowRight, FlaskConical } from "lucide-react";
import { z } from "zod";
import { DemoBadge, GuidanceNotice, OfficialLink, VerifiedBadge } from "@/components/badges";
import { container, EmptyState, PageHeader } from "@/components/page-header";
import { ProductPicker } from "@/components/product-picker";
import { findProduct, useBisData } from "@/lib/bis-queries";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/testing")({
  validateSearch: zodValidator(
    z.object({ product: fallback(z.string(), "").default("") }),
  ),
  head: () =>
    pageHead(
      "Testing Requirements",
      "Understand product testing requirements in simple language.",
    ),
  component: TestingPage,
});

function TestingPage() {
  const { product } = Route.useSearch();
  const navigate     = Route.useNavigate();
  const { products, productsLoading } = useBisData();
  const p = findProduct(products, product);

  return (
    <>
      <PageHeader
        icon={FlaskConical}
        title="Testing Requirements"
        description="See which tests a product goes through, explained in plain language."
      />
      <div className={`${container} space-y-6 py-8`}>
        <div className="max-w-sm">
          <ProductPicker
            value={p?.id ?? ""}
            onChange={(v) => void navigate({ to: "/testing", search: { product: v } })}
          />
        </div>

        {!p ? (
          <EmptyState icon={FlaskConical} title="Choose a product to see its tests">
            <p>
              {productsLoading
                ? "Loading products from database…"
                : "Pick a product above to view its test types, purpose, parameters and procedure."}
            </p>
          </EmptyState>
        ) : (
          <>
            {/* Guidance banner */}
            <GuidanceNotice>
              Testing information for {p.name} ({p.standard.number}).
              The official BIS standard and Product Manual define the actual test limits and
              methods — this page provides a plain-language overview only.
            </GuidanceNotice>

            {/* No tests available */}
            {p.tests.length === 0 && (
              <EmptyState icon={FlaskConical} title="No tests available">
                <p>
                  There is no testing information for {p.name} in the current database.
                  Refer to {p.standard.number} for the official requirements.
                </p>
              </EmptyState>
            )}

            {/* Test cards */}
            <div className="grid gap-4 lg:grid-cols-3">
              {p.tests.map((t) => (
                <article
                  key={t.type}
                  className="card-lift rounded-2xl border border-border bg-card p-6 text-sm"
                >
                  {/* Badge: verified from DB or demo */}
                  {p.standard.verified && !p.isDemo
                    ? <VerifiedBadge />
                    : <DemoBadge />
                  }

                  <h2 className="mt-3 text-base font-semibold">{t.type}</h2>

                  <p className="mt-2">
                    <span className="font-medium">Purpose: </span>
                    <span className="text-muted-foreground">{t.purpose}</span>
                  </p>

                  <p className="mt-3 font-medium">Testing parameters</p>
                  <ul className="mt-1 list-disc pl-5 text-muted-foreground">
                    {t.parameters.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>

                  <p className="mt-3">
                    <span className="font-medium">Standard reference: </span>
                    <span className="text-muted-foreground">{t.reference}</span>
                  </p>

                  {t.procedure && t.procedure !== "Not available" && (
                    <p className="mt-3">
                      <span className="font-medium">Procedure overview: </span>
                      <span className="text-muted-foreground">{t.procedure}</span>
                    </p>
                  )}
                </article>
              ))}
            </div>

            {/* Footer links */}
            <div className="flex flex-wrap items-center gap-6">
              {p.standard.verified && (
                <OfficialLink href={p.standard.referenceUrl}>
                  Official BIS Product Manual
                </OfficialLink>
              )}
              <Link
                to="/certification"
                search={{ product: p.id }}
                className="inline-flex items-center gap-1 font-medium text-sky hover:underline"
              >
                Next: Certification Assistant <ArrowRight className="size-4" />
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
