import { createFileRoute, Link, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowRight, Package } from "lucide-react";
import { useEffect } from "react";
import { GuidanceNotice, OfficialLink, RecordBadge, VerifiedBadge, VerifyBadge } from "@/components/badges";
import { BookmarkButton } from "@/components/bookmark-button";
import { DownloadSummaryButton } from "@/components/download-summary-button";
import { container, PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { categoryName, DOCUMENT_CATEGORIES, getProduct } from "@/data/bis";
import { appActions } from "@/lib/app-store";
import { findProduct, labsFor, useBisData } from "@/lib/bis-queries";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/products/$productId")({
  // Only the sample record is known here; a backend-only product is found in the browser.
  loader: ({ params }) => getProduct(params.productId) ?? null,
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(`${loaderData.name}: ${loaderData.standard.number}`, loaderData.summary)
      : { meta: [{ title: "Product | BISConnect" }, { name: "robots", content: "noindex" }] },
  notFoundComponent: ProductNotFound,
  errorComponent: ({ error }: ErrorComponentProps) => (
    <div className={`${container} py-16 text-center`}>
      <h1 className="text-2xl font-bold">This product could not be loaded</h1>
      <p className="mt-2 text-muted-foreground">{error instanceof Error ? error.message : "Please try again."}</p>
    </div>
  ),
  component: ProductPage,
});

function ProductNotFound() {
  return (
    <div className={`${container} py-16 text-center`}>
      <h1 className="text-2xl font-bold">Product not found</h1>
      <p className="mt-2 text-muted-foreground">This product is not in the database.</p>
      <Button asChild className="mt-6">
        <Link to="/search">Back to search</Link>
      </Button>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-3 space-y-3 text-sm">{children}</div>
    </section>
  );
}

function ProductPage() {
  const { productId } = Route.useParams();
  const { products, labs: allLabs, productsLoading } = useBisData();
  const p = findProduct(products, productId);
  const viewedId = p?.id;
  useEffect(() => {
    if (viewedId) appActions.addViewed(viewedId);
  }, [viewedId]);

  if (!p) {
    return productsLoading ? (
      <p role="status" className={`${container} py-16 text-center text-muted-foreground`}>Loading product…</p>
    ) : (
      <ProductNotFound />
    );
  }
  const labs = labsFor(allLabs, p.categoryId);

  return (
    <>
      <PageHeader icon={Package} title={p.name} description={`${categoryName(p.categoryId)} · ${p.summary}`}>
        <div className="flex flex-wrap items-center gap-2 text-foreground">
          <RecordBadge sampleOnly={Boolean(p.sampleOnly)} isDemo={p.isDemo} />
          <BookmarkButton productId={p.id} standardNumber={p.standard.number} />
          <DownloadSummaryButton product={p} />
          <Button asChild variant="secondary" size="sm">
            <Link to="/compare" search={{ a: p.id }}>Compare</Link>
          </Button>
        </div>
      </PageHeader>
      <div className={`${container} grid gap-5 py-8 lg:grid-cols-2`}>
        <Card title="Applicable Indian Standard">
          <p className="font-display text-2xl font-bold text-primary">{p.standard.number}</p>
          <p className="font-medium">{p.standard.title}</p>
          <p className="text-muted-foreground">{p.standard.description}</p>
          <p><span className="font-medium">Status:</span> {p.standard.status}</p>
          <p><span className="font-medium">Last updated:</span> {p.standard.lastUpdated}</p>
          <p><span className="font-medium">Source / reference:</span> <OfficialLink href={p.standard.referenceUrl}>{p.standard.referenceLabel}</OfficialLink></p>
          {p.standard.verified ? <VerifiedBadge /> : <VerifyBadge />}
        </Card>
        <Card title="Certification applicability">
          <p className="font-medium">Indicative: {p.certification.indicative}</p>
          <p className="text-muted-foreground">{p.certification.scheme}</p>
          <GuidanceNotice>{p.certification.note}</GuidanceNotice>
          <Link to="/certification" search={{ product: p.id }} className="inline-flex items-center gap-1 font-medium text-sky hover:underline">
            Open Certification Assistant <ArrowRight className="size-4" />
          </Link>
        </Card>
        <Card title="Testing requirements">
          {p.tests.length === 0 ? <p className="text-muted-foreground">No tests available for this product.</p> : null}
          <ul className="space-y-2">
            {p.tests.map((t) => (
              <li key={t.type}>
                <span className="font-medium">{t.type}:</span>{" "}
                <span className="text-muted-foreground">{t.purpose}</span>
              </li>
            ))}
          </ul>
          <Link to="/testing" search={{ product: p.id }} className="inline-flex items-center gap-1 font-medium text-sky hover:underline">
            See full testing details <ArrowRight className="size-4" />
          </Link>
        </Card>
        <Card title="Required documentation (general)">
          <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
            {DOCUMENT_CATEGORIES.map((c) => (
              <li key={c.id}>{c.name}</li>
            ))}
          </ul>
          <p className="text-muted-foreground">Exact requirements depend on the applicable certification scheme.</p>
          <Link to="/checklist" className="inline-flex items-center gap-1 font-medium text-sky hover:underline">
            Open document checklist <ArrowRight className="size-4" />
          </Link>
        </Card>
        <div className="lg:col-span-2">
          <Card title="Relevant laboratory information">
            <ul className="grid gap-3 sm:grid-cols-2">
              {labs.map((l) => (
                <li key={l.id} className="rounded-xl bg-muted p-4">
                  <p className="font-medium">{l.name}</p>
                  <p className="text-muted-foreground">{l.city}, {l.state}</p>
                  <p className="mt-1 text-xs text-warning-foreground">{l.recognition}</p>
                </li>
              ))}
            </ul>
            <Link to="/labs" search={{ category: p.categoryId }} className="inline-flex items-center gap-1 font-medium text-sky hover:underline">
              Find testing laboratories <ArrowRight className="size-4" />
            </Link>
          </Card>
        </div>
      </div>
    </>
  );
}
