import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { ALL_DOC_ITEMS, DOCUMENT_CATEGORIES } from "@/data/bis";
import { appActions, useAppState } from "@/lib/app-store";
import { useDocumentItems, groupDocItems } from "@/lib/bis-queries";
import { completionPercent } from "@/lib/search";

/**
 * Document checklist.
 *
 * Data source priority:
 *   1. Supabase required_documents table (17 verified rows)
 *   2. Static DOCUMENT_CATEGORIES from src/data/bis.ts (fallback while loading or on error)
 *
 * Tick state is stored in localStorage (keyed by document_name for DB rows, by id for
 * static rows) so progress persists across page refreshes without requiring auth.
 */
export function DocChecklist() {
  const { checklist }         = useAppState();
  const { data: dbItems, isPending, isError } = useDocumentItems();

  // Build the category groups from DB data when available
  const useDbData   = !isPending && !isError && dbItems && dbItems.length > 0;
  const dbGroups    = useDbData ? groupDocItems(dbItems) : null;

  // Flatten all item IDs/labels for progress calculation
  const allItems = useDbData
    ? (dbGroups ?? []).flatMap((g) => g.items)
    : ALL_DOC_ITEMS.map((i) => ({ id: i.id, label: i.label, description: null, isMandatory: true }));

  const done    = allItems.filter((i) => checklist.includes(i.id)).length;
  const percent = completionPercent(done, allItems.length);

  return (
    <div className="space-y-5">
      {/* Progress header */}
      <div>
        <div className="mb-2 flex items-center justify-between text-sm font-medium">
          <span>{done} of {allItems.length} documents ready</span>
          <span aria-live="polite">{percent}% complete</span>
        </div>
        <Progress value={percent} />
      </div>

      {/* Loading skeleton */}
      {isPending && (
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-32 animate-pulse rounded-xl border border-border bg-card" />
          ))}
        </div>
      )}

      {/* DB data */}
      {useDbData && dbGroups && (
        <div className="grid gap-4 md:grid-cols-2">
          {dbGroups.map((cat) => (
            <fieldset key={cat.id} className="rounded-xl border border-border bg-card p-4">
              <legend className="px-1 text-sm font-semibold">{cat.name}</legend>
              <ul className="space-y-2.5">
                {cat.items.map((item) => (
                  <li key={item.id} className="flex items-start gap-3 text-sm">
                    <Checkbox
                      id={item.id}
                      className="mt-0.5"
                      checked={checklist.includes(item.id)}
                      onCheckedChange={() => appActions.toggleDoc(item.id)}
                    />
                    <div className="min-w-0">
                      <label htmlFor={item.id} className="cursor-pointer leading-snug">
                        {item.label}
                        {!item.isMandatory && (
                          <span className="ml-1.5 text-xs text-muted-foreground">(optional)</span>
                        )}
                      </label>
                      {item.description && (
                        <p className="mt-0.5 text-xs text-muted-foreground">{item.description}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </fieldset>
          ))}
        </div>
      )}

      {/* Static fallback (error or no DB data) */}
      {!isPending && !useDbData && (
        <div className="grid gap-4 md:grid-cols-2">
          {DOCUMENT_CATEGORIES.map((c) => (
            <fieldset key={c.id} className="rounded-xl border border-border bg-card p-4">
              <legend className="px-1 text-sm font-semibold">{c.name}</legend>
              <ul className="space-y-2.5">
                {c.items.map((item) => (
                  <li key={item.id} className="flex items-start gap-3 text-sm">
                    <Checkbox
                      id={item.id}
                      className="mt-0.5"
                      checked={checklist.includes(item.id)}
                      onCheckedChange={() => appActions.toggleDoc(item.id)}
                    />
                    <label htmlFor={item.id} className="cursor-pointer">{item.label}</label>
                  </li>
                ))}
              </ul>
            </fieldset>
          ))}
        </div>
      )}

      <p className="text-sm text-muted-foreground">
        The exact document requirements depend on the applicable certification scheme.{" "}
        {isError && "Checklist loaded from built-in data — could not reach database."}
      </p>
    </div>
  );
}
