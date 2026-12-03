import { createFileRoute, Link } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { Check, ClipboardCheck } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import {
  GuidanceNotice,
  OfficialLink,
  VerifiedBadge,
  VerifyBadge,
} from "@/components/badges";
import { DocChecklist } from "@/components/doc-checklist";
import { DownloadSummaryButton } from "@/components/download-summary-button";
import { container, PageHeader } from "@/components/page-header";
import { ProductPicker } from "@/components/product-picker";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CERTIFICATION_PROCESS, categoryName, OFFICIAL_PORTAL_URL } from "@/data/bis";
import {
  certReqForProduct,
  findProduct,
  useBisData,
  useCertificationReqs,
} from "@/lib/bis-queries";
import { pageHead } from "@/lib/seo";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/certification")({
  validateSearch: zodValidator(
    z.object({ product: fallback(z.string(), "").default("") }),
  ),
  head: () =>
    pageHead(
      "Certification Assistant",
      "Step-by-step general guidance for BIS certification.",
    ),
  component: CertificationPage,
});

const STEPS = [
  "Identify the product",
  "Identify the applicable Indian Standard",
  "Mandatory or voluntary?",
  "Testing requirements",
  "Required documents",
  "Application and certification process",
];

function CertificationPage() {
  const { product } = Route.useSearch();
  const navigate    = Route.useNavigate();
  const { products } = useBisData();
  const { data: certReqs, isPending: certLoading } = useCertificationReqs();

  const p       = findProduct(products, product);
  const certReq = p && certReqs ? certReqForProduct(certReqs, p) : undefined;

  const [step, setStep]    = useState(0);
  const current            = p ? step : 0;

  return (
    <>
      <PageHeader
        icon={ClipboardCheck}
        title="Certification Assistant"
        description="A guided, six-step walk through the certification journey for your product."
      />
      <div className={`${container} space-y-6 py-8`}>
        <GuidanceNotice>
          This assistant gives general guidance only. It is not an official BIS decision. BIS
          alone decides applicability, requirements and the grant of any licence.
        </GuidanceNotice>

        {/* Step progress bar + navigator */}
        <div>
          <div className="mb-2 flex justify-between text-sm font-medium">
            <span>Step {current + 1} of {STEPS.length}</span>
            <span>{Math.round(((current + 1) / STEPS.length) * 100)}%</span>
          </div>
          <Progress value={((current + 1) / STEPS.length) * 100} />
          <ol className="mt-4 grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
            {STEPS.map((s, i) => (
              <li key={s}>
                <button
                  type="button"
                  disabled={!p && i > 0}
                  onClick={() => setStep(i)}
                  className={cn(
                    "flex h-full w-full cursor-pointer items-center gap-2 rounded-xl border border-border bg-card p-3 text-left text-xs font-medium transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50",
                    i === current && "border-sky bg-secondary text-primary",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-6 shrink-0 place-content-center rounded-full bg-muted",
                      i < current && "bg-success text-primary-foreground",
                      i === current && "bg-primary text-primary-foreground",
                    )}
                  >
                    {i < current ? <Check className="size-3.5" /> : i + 1}
                  </span>
                  {s}
                </button>
              </li>
            ))}
          </ol>
        </div>

        {/* Step content */}
        <section className="rounded-2xl border border-border bg-card p-6 text-sm">
          <h2 className="text-xl font-semibold">
            Step {current + 1}: {STEPS[current]}
          </h2>
          <div className="mt-4 space-y-3">

            {/* Step 1 — Identify product */}
            {current === 0 && (
              <div className="max-w-sm">
                <ProductPicker
                  value={p?.id ?? ""}
                  onChange={(v) =>
                    void navigate({ to: "/certification", search: { product: v } })
                  }
                />
                {p && (
                  <p className="mt-3 text-muted-foreground">
                    {p.summary} Category: {categoryName(p.categoryId)}.
                  </p>
                )}
              </div>
            )}

            {/* Step 2 — Applicable standard */}
            {p && current === 1 && (
              <>
                <p className="font-display text-2xl font-bold text-primary">
                  {p.standard.number}
                </p>
                <p className="font-medium">{p.standard.title}</p>
                <p className="text-muted-foreground">{p.standard.description}</p>
                {p.standard.verified ? <VerifiedBadge /> : <VerifyBadge />}
                {p.standard.verified && (
                  <OfficialLink href={p.standard.referenceUrl}>
                    Official BIS Product Manual
                  </OfficialLink>
                )}
              </>
            )}

            {/* Step 3 — Mandatory or voluntary */}
            {p && current === 2 && (
              <>
                {certLoading ? (
                  <div className="h-16 animate-pulse rounded-lg bg-muted" />
                ) : certReq ? (
                  <>
                    {/* mandatory_status from DB */}
                    <p className="text-lg font-semibold">
                      {certReq.mandatory_status}
                    </p>
                    <p className="font-medium text-muted-foreground">
                      {certReq.certification_scheme}
                    </p>
                    {/* certification_note lives on the standard (via bis_standards) */}
                    <p className="text-muted-foreground">{p.certification.note}</p>
                    {certReq.source_url && (
                      <OfficialLink href={certReq.source_url}>
                        Quality Control Order reference
                      </OfficialLink>
                    )}
                  </>
                ) : (
                  /* Fallback to data already on the product when certReq is absent */
                  <>
                    <p className="text-lg font-semibold">
                      Indicative: {p.certification.indicative}
                    </p>
                    <p className="text-muted-foreground">{p.certification.scheme}</p>
                    <p className="text-muted-foreground">{p.certification.note}</p>
                  </>
                )}
              </>
            )}

            {/* Step 4 — Testing requirements */}
            {p && current === 3 && (
              <>
                {p.tests.length === 0 ? (
                  <p className="text-muted-foreground">
                    No tests available for this product in the current database.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {p.tests.map((t) => (
                      <li key={t.type}>
                        <span className="font-medium">{t.type}: </span>
                        <span className="text-muted-foreground">{t.purpose}</span>
                      </li>
                    ))}
                  </ul>
                )}
                <Link
                  to="/testing"
                  search={{ product: p.id }}
                  className="font-medium text-sky hover:underline"
                >
                  See full testing details
                </Link>
              </>
            )}

            {/* Step 5 — Required documents */}
            {p && current === 4 && <DocChecklist />}

            {/* Step 6 — Application process */}
            {p && current === 5 && (
              <>
                {certLoading ? (
                  <div className="h-24 animate-pulse rounded-lg bg-muted" />
                ) : certReq?.application_process ? (
                  /* DB application process text */
                  <>
                    <p className="rounded-xl bg-muted p-4 leading-relaxed text-muted-foreground">
                      {certReq.application_process}
                    </p>
                    {certReq.source_url && (
                      <OfficialLink href={certReq.source_url}>
                        Official QCO reference
                      </OfficialLink>
                    )}
                  </>
                ) : (
                  /* Fallback: static 6-step process */
                  <ol className="space-y-3">
                    {CERTIFICATION_PROCESS.map((s, i) => (
                      <li key={s.title} className="flex gap-3">
                        <span className="grid size-7 shrink-0 place-content-center rounded-full bg-secondary font-semibold text-primary">
                          {i + 1}
                        </span>
                        <span>
                          <span className="font-medium">{s.title}. </span>
                          <span className="text-muted-foreground">{s.detail}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <DownloadSummaryButton product={p} />
                  <OfficialLink href={OFFICIAL_PORTAL_URL}>
                    Official BIS online portal
                  </OfficialLink>
                  <Link
                    to="/labs"
                    search={{ category: p.categoryId }}
                    className="font-medium text-sky hover:underline"
                  >
                    Find testing laboratories
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* Back / Next navigation */}
          <div className="mt-6 flex justify-between border-t border-border pt-4">
            <Button
              variant="outline"
              disabled={current === 0}
              onClick={() => setStep(current - 1)}
            >
              Back
            </Button>
            <Button
              disabled={!p || current === STEPS.length - 1}
              onClick={() => setStep(current + 1)}
            >
              Next step
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
