import React from "react";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import type { ProductSearchQuery } from "@/types/hardware";

interface ProductsPageProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sort?: string;
    featured?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const sort =
    params.sort === "price_asc" ||
    params.sort === "price_desc" ||
    params.sort === "bestselling" ||
    params.sort === "rating"
      ? (params.sort as ProductSearchQuery["sortBy"])
      : "relevance";

  return (
    <div className="bg-brand-gray py-10 sm:py-12">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-8 border-b border-slate-200 pb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-navy-700">
            Bismillah Hardware · Chattogram
          </p>
          <h1 className="mt-1 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
            Hardware, Electrical, Plumbing &amp; Construction Shop
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600">
            Browse our selection of hardware tools, electrical items, plumbing fittings, paint
            supplies, construction materials, and sanitary products priced in BDT (৳).
          </p>
        </div>

        <CatalogBrowser
          initialQuery={params.q ?? ""}
          initialCategory={params.category ?? "all"}
          initialSort={sort}
          initialFeatured={params.featured === "true"}
        />
      </div>
    </div>
  );
}
