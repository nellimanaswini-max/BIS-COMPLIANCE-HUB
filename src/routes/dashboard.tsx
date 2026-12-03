import { createFileRoute, Link } from "@tanstack/react-router";
import { LayoutDashboard } from "lucide-react";
import { DemoBadge, VerifiedStatBadge } from "@/components/badges";
import { container, PageHeader } from "@/components/page-header";
import { MODULES } from "@/components/site-nav";
import { CATEGORIES, POPULAR_SEARCHES, type Product } from "@/data/bis";
import { useAppState } from "@/lib/app-store";
import { findProduct, useBisData, useDbStats } from "@/lib/bis-queries";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/dashboard")({
  head: () =>
    pageHead(
      "Dashboard",
      "Your BISConnect overview: database statistics, recent searches and saved standards.",
    ),
  component: DashboardPage,
});

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h2 className="text-lg font-semibold">{title}</h2>
      <div className="mt-4 text-sm">{children}</div>
    </section>
  );
}

function StandardList({ ids, empty }: { ids: string[]; empty: string }) {
  const { products } = useBisData();
  const items = ids
    .map((id) => findProduct(products, id))
    .filter((p): p is Product => Boolean(p));
  if (items.length === 0) return <p className="text-muted-foreground">{empty}</p>;
  return (
    <ul className="space-y-2">
      {items.map((p) => (
        <li key={p.id}>
          <Link
            to="/products/$productId"
            params={{ productId: p.id }}
            className="flex items-center justify-between gap-3 rounded-lg bg-muted px-3 py-2 transition-colors hover:bg-accent"
          >
            <span className="font-medium">{p.standard.number}</span>
            <span className="truncate text-muted-foreground">{p.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function StatCard({
  label,
  value,
  live,
  loading,
}: {
  label: string;
  value: number;
  live: boolean;
  loading: boolean;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      {live ? <VerifiedStatBadge /> : <DemoBadge label="Local count" />}
      <p className="mt-3 font-display text-4xl font-extrabold text-primary">
        {loading ? (
          <span className="inline-block h-10 w-16 animate-pulse rounded bg-muted" />
        ) : (
          value
        )}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

function DashboardPage() {
  const { history, viewed, bookmarks } = useAppState();
  const { status } = useBisData();
  const { data: stats, isPending: statsLoading } = useDbStats();

  const isConnected = status === "connected" || status === "partial";

  // Use DB counts when connected, fall back to 0 while loading
  const statCards = [
    {
      label:   "Products in database",
      value:   stats?.products ?? 0,
      live:    isConnected,
    },
    {
      label:   "Verified BIS standards",
      value:   stats?.verifiedStandards ?? 0,
      live:    isConnected,
    },
    {
      label:   "Testing requirements",
      value:   stats?.testingRequirements ?? 0,
      live:    isConnected,
    },
    {
      label:   "Laboratory records",
      value:   stats?.laboratories ?? 0,
      live:    isConnected,
    },
    {
      label:   "Product categories",
      value:   CATEGORIES.length,
      live:    false,                   // categories are defined in the frontend, not counted from DB
    },
    {
      label:   "Saved standards (this device)",
      value:   bookmarks.length,
      live:    false,                   // localStorage — no DB query needed
    },
  ];

  return (
    <>
      <PageHeader
        icon={LayoutDashboard}
        title="Dashboard"
        description="Database statistics and your recent activity on this device."
      />
      <div className={`${container} space-y-6 py-8`}>

        {/* Stats grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {statCards.map((s) => (
            <StatCard
              key={s.label}
              label={s.label}
              value={s.value}
              live={s.live}
              loading={statsLoading && s.live}
            />
          ))}
        </div>

        {/* Quick access */}
        <Panel title="Quick access">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {MODULES.filter((m) => m.to !== "/dashboard").map((m) => (
              <Link
                key={m.to}
                to={m.to}
                className="card-lift flex items-center gap-3 rounded-xl border border-border p-3 font-medium"
              >
                <m.icon className="size-5 shrink-0 text-sky" aria-hidden="true" />
                {m.label}
              </Link>
            ))}
          </div>
        </Panel>

        {/* Activity panels */}
        <div className="grid gap-6 lg:grid-cols-2">
          <Panel title="Recently searched">
            {history.length === 0 ? (
              <p className="text-muted-foreground">
                No searches yet. Try the product search.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {history.map((h) => (
                  <Link
                    key={h}
                    to="/search"
                    search={{ q: h }}
                    className="rounded-full bg-secondary px-3 py-1 font-medium text-primary hover:bg-accent"
                  >
                    {h}
                  </Link>
                ))}
              </div>
            )}
          </Panel>

          <Panel title="Popular searches">
            <div className="flex flex-wrap gap-2">
              {POPULAR_SEARCHES.map((h) => (
                <Link
                  key={h}
                  to="/search"
                  search={{ q: h }}
                  className="rounded-full bg-secondary px-3 py-1 font-medium text-primary hover:bg-accent"
                >
                  {h}
                </Link>
              ))}
            </div>
          </Panel>

          <Panel title="Recently viewed standards">
            <StandardList
              ids={viewed}
              empty="Standards you open will appear here."
            />
          </Panel>

          <Panel title="Saved standards">
            <StandardList
              ids={bookmarks}
              empty="Use the Save button on a standard to bookmark it."
            />
          </Panel>
        </div>
      </div>
    </>
  );
}
