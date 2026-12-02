"use client";

import React, { useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { searchProducts } from "@/lib/catalog/search";
import { formatBdt } from "@/lib/currency";

interface ProductSearchBarProps {
  initialQuery?: string;
  initialCategory?: string;
  variant?: "header" | "hero";
  onSubmitted?: () => void;
}

export function ProductSearchBar({
  initialQuery = "",
  initialCategory = "all",
  variant = "hero",
  onSubmitted,
}: ProductSearchBarProps) {
  const router = useRouter();
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) return [];
    return searchProducts(PRODUCTS, {
      q: trimmed,
      category: category !== "all" ? category : undefined,
      limit: 5,
    }).items;
  }, [query, category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOpen(false);
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (category !== "all") params.set("category", category);
    const qs = params.toString();
    router.push(qs ? `/products?${qs}` : "/products");
    onSubmitted?.();
  };

  const isHero = variant === "hero";

  return (
    <div
      ref={containerRef}
      className="relative w-full"
      onBlur={(e) => {
        if (!containerRef.current?.contains(e.relatedTarget as Node)) {
          setIsOpen(false);
        }
      }}
    >
      <form
        onSubmit={handleSubmit}
        className={`flex w-full flex-col overflow-hidden rounded-xl border bg-white sm:flex-row ${
          isHero ? "border-slate-300 shadow-lg" : "border-slate-300 shadow-sm"
        }`}
      >
        <select
          aria-label="Select hardware category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border-b border-slate-200 bg-brand-gray px-3.5 py-3 text-xs font-semibold text-navy-900 outline-none sm:w-48 sm:border-b-0 sm:border-r sm:text-sm"
        >
          <option value="all">All Categories</option>
          {CATEGORIES.map((cat) => (
            <option key={cat.id} value={cat.slug}>
              {cat.name}
            </option>
          ))}
        </select>

        <div className="relative flex flex-1 items-center">
          <Search className="pointer-events-none ml-3.5 h-4 w-4 shrink-0 text-slate-400" />
          <input
            type="search"
            value={query}
            onFocus={() => setIsOpen(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setIsOpen(true);
            }}
            placeholder="Search tools, electrical, plumbing, paint, sanitary..."
            className="w-full bg-transparent px-3 py-3 text-sm text-navy-900 placeholder:text-slate-400 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 bg-brand-yellow px-6 py-3 text-sm font-bold text-navy-900 transition hover:bg-brand-yellowHover"
        >
          <span>Search</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>

      {/* Instant Autocomplete Suggestions */}
      {isOpen && query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full z-40 mt-2 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          {suggestions.length === 0 ? (
            <div className="px-4 py-4 text-sm text-slate-500">
              No matching products found for &ldquo;{query}&rdquo;. Press Search to view the catalog.
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {suggestions.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/products/${product.slug}`}
                    onClick={() => {
                      setIsOpen(false);
                      onSubmitted?.();
                    }}
                    className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-brand-gray"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-11 w-11 shrink-0 rounded-md border border-slate-200 bg-brand-gray object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-navy-900">{product.name}</p>
                      <p className="text-xs text-slate-500">
                        {product.brand} · {product.categoryName}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-extrabold text-navy-900">
                      {formatBdt(product.priceBdt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
