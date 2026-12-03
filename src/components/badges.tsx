import { CheckCircle, ExternalLink, FlaskConical, ShieldAlert, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Orange pill — shown on demo / sample records. */
export function DemoBadge({ label = "Demo data", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-warning px-2.5 py-0.5 text-xs font-semibold text-warning-foreground",
        className,
      )}
    >
      <FlaskConical className="size-3" aria-hidden="true" />
      {label}
    </span>
  );
}

export const SAMPLE_ONLY_LABEL = "Sample data – not verified BIS information";

/**
 * Shows a green "BIS reference" badge when the product comes from the verified
 * database (isDemo = false), an orange "Sample data" badge when sampleOnly, or
 * a plain "Demo data" badge otherwise.
 */
export function RecordBadge({
  sampleOnly,
  isDemo,
}: {
  sampleOnly: boolean;
  isDemo?: boolean | undefined;
}) {
  if (sampleOnly) return <DemoBadge label={SAMPLE_ONLY_LABEL} />;
  if (isDemo === false) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-success">
        <CheckCircle className="size-3" aria-hidden="true" />
        BIS reference
      </span>
    );
  }
  return <DemoBadge />;
}

/**
 * Orange border pill — warns that the standard has not yet been confirmed
 * against an authoritative BIS source.
 * Only render this when standard.verified === false.
 */
export function VerifyBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-warning-foreground/30 px-2.5 py-0.5 text-xs font-medium text-warning-foreground",
        className,
      )}
    >
      <ShieldAlert className="size-3" aria-hidden="true" />
      Needs official verification
    </span>
  );
}

/**
 * Green border pill — shown when verification_status = 'verified' in the DB.
 */
export function VerifiedBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-success/40 bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success",
        className,
      )}
    >
      <ShieldCheck className="size-3" aria-hidden="true" />
      Verified BIS source
    </span>
  );
}

/** Green pill — shown on live database statistics. */
export function VerifiedStatBadge({ label = "Live data" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-0.5 text-xs font-semibold text-success">
      <CheckCircle className="size-3" aria-hidden="true" />
      {label}
    </span>
  );
}

export function OfficialLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-sm font-medium text-sky underline-offset-4 transition-colors hover:underline"
    >
      {children}
      <ExternalLink className="size-3.5" aria-hidden="true" />
    </a>
  );
}

/** Banner that separates general guidance from official BIS decisions. */
export function GuidanceNotice({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-warning-foreground/20 bg-warning p-4 text-sm text-warning-foreground">
      <ShieldAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
      <p>{children}</p>
    </div>
  );
}
