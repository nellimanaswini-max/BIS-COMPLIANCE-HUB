import { createFileRoute } from "@tanstack/react-router";
import { ListChecks } from "lucide-react";
import { GuidanceNotice } from "@/components/badges";
import { DocChecklist } from "@/components/doc-checklist";
import { container, PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { appActions } from "@/lib/app-store";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/checklist")({
  head: () =>
    pageHead(
      "Document Checklist",
      "Track the documents you have ready for a BIS certification application.",
    ),
  component: ChecklistPage,
});

function ChecklistPage() {
  return (
    <>
      <PageHeader
        icon={ListChecks}
        title="Document Checklist"
        description="Mark documents as completed and track how ready you are."
      />
      <div className={`${container} space-y-6 py-8`}>
        <GuidanceNotice>
          This is a general checklist for Scheme I (ISI Mark) applications. The exact document
          requirements depend on the applicable certification scheme. Confirm the list with
          official BIS sources before submitting an application.
        </GuidanceNotice>
        <DocChecklist />
        <Button variant="outline" onClick={() => appActions.resetChecklist()}>
          Reset checklist
        </Button>
      </div>
    </>
  );
}
