"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Filter, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { searchProducts } from "@/lib/catalog/search";
import { ProductCard } from "@/components/ProductCard";
import type { ProductSearchQuery } from "@/types/hardware";

interface CatalogBrowserProps {
  initialQuery?: string;
  initialCategory?: string;
  initialSort?: ProductSearchQuery["sortBy"];
  initialFeatured?: boolean;
}

export function CatalogBrowser({
  initialQuery = "",
  initialCategory = "all",
  initialSort = "relevance",
  initialFeatured = false,
}: CatalogBrowserProps) {
  const router = useRouter();
  const [q, setQ] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState("all");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [featuredOnly, setFeaturedOnly] = useState(initialFeatured);
  const [sortBy, setSortBy] = useState<NonNullable<ProductSearchQuery["sortBy"]>>(initialSort);
  const [page, setPage] = useState(1);

  const allBrands = useMemo(
    () => Array.from(new Set(PRODUCTS.map((p) => p.brand))).sort(),
    []
  );

  const result = useMemo(() => {
    return searchProducts(PRODUCTS, {
      q,
      category,
      brand,
      inStockOnly,
      featuredOnly,
      sortBy,
      page,
      limit: 9,
    });
  }, [q, category, brand, inStockOnly, featuredOnly, sortBy, page]);

  const handleReset = () => {
    setQ("");
    setCategory("all");
    setBrand("all");
    setInStockOnly(false);
    setFeaturedOnly(false);
    setSortBy("relevance");
    setPage(1);
    router.replace("/products");
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      {/* Left Filter Sidebar */}
      <aside className="lg:col-span-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-navy-900">
              <Filter className="h-4 w-4 text-navy-700" />
              Filter Products
            </h2>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-navy-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>

          <div className="mt-4 space-y-5">
            <div>
              <label htmlFor="catalog-search" className="block text-xs font-bold uppercase text-slate-500">
                Keyword / SKU
              </label>
              <div className="relative mt-1.5">
                <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  id="catalog-search"
                  type="search"
                  value={q}
                  onChange={(e) => {
                    setQ(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Drill, valve, paint..."
                  className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="catalog-category" className="block text-xs font-bold uppercase text-slate-500">
                Category
              </label>
              <select
                id="catalog-category"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
              >
                <option value="all">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.slug}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="catalog-brand" className="block text-xs font-bold uppercase text-slate-500">
                Brand
              </label>
              <select
                id="catalog-brand"
                value={brand}
                onChange={(e) => {
                  setBrand(e.target.value);
                  setPage(1);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-navy-900 focus:border-navy-900 focus:outline-none"
              >
                <option value="all">All Brands</option>
                {allBrands.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2.5 border-t border-slate-100 pt-4">
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-navy-900">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => {
                    setInStockOnly(e.target.checked);
                    setPage(1);
                  }}
                  className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-900"
                />
                In-Stock Only
              </label>

              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-navy-900">
                <input
                  type="checkbox"
                  checked={featuredOnly}
                  onChange={(e) => {
                    setFeaturedOnly(e.target.checked);
                    setPage(1);
                  }}
                  className="h-4 w-4 rounded border-slate-300 text-navy-900 focus:ring-navy-900"
                />
                Featured Products Only
              </label>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Results */}
      <div className="lg:col-span-9">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
          <p className="text-sm text-slate-600">
            Showing <strong className="text-navy-900">{result.items.length}</strong> of{" "}
            <strong className="text-navy-900">{result.total}</strong> hardware items
          </p>

          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-slate-400" />
            <label htmlFor="catalog-sort" className="text-xs font-semibold text-slate-500">
              Sort:
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as NonNullable<ProductSearchQuery["sortBy"]>)
              }
              className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-navy-900 focus:border-navy-900 focus:outline-none"
            >
              <option value="relevance">Relevance</option>
              <option value="bestselling">Best Selling</option>
              <option value="price_asc">Price: Low to High (BDT)</option>
              <option value="price_desc">Price: High to Low (BDT)</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {result.items.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="font-display text-xl font-bold text-navy-900">
              No matching products found
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Try clearing your filters or searching by a different product keyword.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-5 rounded-lg bg-brand-yellow px-5 py-2.5 text-sm font-bold text-navy-900 hover:bg-brand-yellowHover"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {result.items.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {result.totalPages > 1 && (
              <div className="mt-8 flex items-center justify-center gap-3">
                <button
                  type="button"
                  disabled={!result.hasPreviousPage}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-900 disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="text-sm font-medium text-slate-600">
                  Page {result.page} of {result.totalPages}
                </span>
                <button
                  type="button"
                  disabled={!result.hasNextPage}
                  onClick={() => setPage((p) => p + 1)}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-navy-900 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
