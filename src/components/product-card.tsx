import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { RecordBadge } from "@/components/badges";
import { CategoryIcon } from "@/components/category-icon";
import { categoryName, type Product } from "@/data/bis";

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$productId"
      params={{ productId: product.id }}
      className="card-lift group flex flex-col rounded-2xl border border-border bg-card p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <span className="grid size-11 shrink-0 place-content-center rounded-xl bg-secondary text-primary">
          <CategoryIcon id={product.categoryId} className="size-5" />
        </span>
        <RecordBadge sampleOnly={Boolean(product.sampleOnly)} isDemo={product.isDemo} />
      </div>
      <h3 className="mt-4 text-lg font-semibold">{product.name}</h3>
      <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        {categoryName(product.categoryId)}
      </p>
      <p className="mt-2 flex-1 text-sm text-muted-foreground">{product.summary}</p>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
        <span className="rounded-md bg-primary px-2 py-1 text-xs font-semibold text-primary-foreground">
          {product.standard.number}
        </span>
        <span className="inline-flex items-center gap-1 text-sm font-medium text-sky">
          View details
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
