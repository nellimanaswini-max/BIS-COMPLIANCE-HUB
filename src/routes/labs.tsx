import { createFileRoute } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { MapPin, SearchX } from "lucide-react";
import { z } from "zod";
import { DemoBadge, GuidanceNotice, OfficialLink, VerifiedBadge } from "@/components/badges";
import { container, EmptyState, PageHeader } from "@/components/page-header";
import { CategorySelect } from "@/components/product-picker";
import { Input } from "@/components/ui/input";
import { categoryName } from "@/data/bis";
import { useBisData } from "@/lib/bis-queries";
import { pageHead } from "@/lib/seo";

const schema = z.object({
  category: fallback(z.string(), "").default(""),
  location: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/labs")({
  validateSearch: zodValidator(schema),
  head: () =>
    pageHead(
      "Find Testing Laboratories",
      "Search laboratory records by product category, city or state.",
    ),
  component: LabsPage,
});

function LabsPage() {
  const { category, location } = Route.useSearch();
  const navigate = Route.useNavigate();
  const go = (next: { category: string; location: string }) =>
    void navigate({ to: "/labs", search: next, replace: true });

  const where = location.trim().toLowerCase();
  const { labs: allLabs, status } = useBisData();
  const isLoading = status === "checking";

  const labs = allLabs.filter(
    (l) =>
      (!category || l.categoryIds.includes(category)) &&
      (!where || `${l.name} ${l.city} ${l.state}`.toLowerCase().includes(where)),
  );

  // Are all visible labs demo records?
  const allDemo = labs.length > 0 && labs.every((l) => l.recognition.includes("Demo record"));

  return (
    <>
      <PageHeader
        icon={MapPin}
        title="Find Testing Laboratories"
        description="Search laboratory records by product category, city or state."
      />

      <div className={`${container} space-y-6 py-8`}>
        {/* Always show the guidance notice while labs are demo data */}
        {allDemo && (
          <GuidanceNotice>
            All laboratories shown are demonstration records with placeholder names and addresses.
            None is presented as BIS-recognised. Use the official BIS LIMS portal for the current
            accredited laboratory list:{" "}
            <a
              href="https://lims.bis.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline underline-offset-2"
            >
              lims.bis.gov.in
            </a>
          </GuidanceNotice>
        )}

        {/* Filter controls */}
        <div className="grid gap-4 sm:grid-cols-2 lg:max-w-3xl">
          <CategorySelect
            value={category}
            onChange={(v) => go({ category: v, location })}
          />
          <div>
            <label htmlFor="lab-loc" className="mb-1.5 block text-sm font-medium">
              Name, city or state
            </label>
            <Input
              id="lab-loc"
              className="h-10 bg-card"
              value={location}
              placeholder="e.g. Mumbai, Gujarat or Safety"
              onChange={(e) => go({ category, location: e.target.value })}
            />
          </div>
        </div>

        {/* Loading skeleton */}
        {isLoading && (
          <div className="grid gap-4 lg:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-48 animate-pulse rounded-2xl border border-border bg-card" />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && labs.length === 0 && (
          <EmptyState icon={SearchX} title="No laboratory records match">
            <p>Try another city, state or laboratory name, or clear the category filter.</p>
          </EmptyState>
        )}

        {/* Lab cards */}
        {!isLoading && labs.length > 0 && (
          <>
            <p role="status" className="text-sm text-muted-foreground">
              {labs.length} {labs.length === 1 ? "laboratory" : "laboratories"} found
            </p>
            <div className="grid gap-4 lg:grid-cols-2">
              {labs.map((l) => {
                // A demo lab's recognition string contains "Demo record"
                const isDemo = l.recognition.includes("Demo record");
                return (
                  <article
                    key={l.id}
                    className="card-lift rounded-2xl border border-border bg-card p-6 text-sm"
                  >
                    {/* Badge */}
                    {isDemo
                      ? <DemoBadge label="Demo laboratory record" />
                      : <VerifiedBadge />
                    }

                    <h2 className="mt-3 text-base font-semibold">{l.name}</h2>

                    <dl className="mt-3 space-y-1.5">
                      <div>
                        <dt className="inline font-medium">Address: </dt>
                        <dd className="inline text-muted-foreground">{l.address}</dd>
                      </div>
                      <div>
                        <dt className="inline font-medium">Contact: </dt>
                        <dd className="inline text-muted-foreground">
                          {l.contact ?? "Not verified — not shown"}
                        </dd>
                      </div>
                      <div>
                        <dt className="inline font-medium">Categories: </dt>
                        <dd className="inline text-muted-foreground">
                          {l.categoryIds.map(categoryName).join(", ")}
                        </dd>
                      </div>
                      <div>
                        <dt className="inline font-medium">Testing capabilities: </dt>
                        <dd className="inline text-muted-foreground">
                          {l.capabilities.length > 0
                            ? l.capabilities.join(", ")
                            : "Not specified"}
                        </dd>
                      </div>
                      <div>
                        <dt className="inline font-medium">Recognition / accreditation: </dt>
                        <dd className={`inline ${isDemo ? "text-warning-foreground" : "text-muted-foreground"}`}>
                          {l.recognition}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4 border-t border-border pt-4">
                      <OfficialLink href={l.referenceUrl}>
                        Check official BIS laboratory information
                      </OfficialLink>
                    </div>
                  </article>
                );
              })}
            </div>
          </>
        )}
      </div>
    </>
  );
}
