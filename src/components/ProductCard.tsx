"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { calculateDiscountPercent, formatBdt } from "@/lib/currency";
import type { Product } from "@/types/hardware";

interface ProductCardProps {
  product: Product;
  badgeLabel?: string;
}

export function ProductCard({ product, badgeLabel }: ProductCardProps) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const discountPct = calculateDiscountPercent(product.priceBdt, product.compareAtPriceBdt);
  const isOutOfStock = product.stockQty <= 0;

  const handleAdd = () => {
    addItem(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-700 hover:shadow-md">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-square w-full overflow-hidden bg-brand-gray"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Top Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {badgeLabel && (
            <span className="rounded-md bg-navy-900 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-yellow">
              {badgeLabel}
            </span>
          )}
          {discountPct > 0 && (
            <span className="rounded-md bg-brand-yellow px-2 py-1 text-[11px] font-extrabold text-navy-900">
              -{discountPct}%
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wide text-navy-700">
            {product.categoryName}
          </span>
          <span className="font-mono text-[11px] text-slate-400">{product.brand}</span>
        </div>

        <Link
          href={`/products/${product.slug}`}
          className="mt-1.5 line-clamp-2 text-sm font-bold leading-snug text-navy-900 transition group-hover:text-navy-700 sm:text-base"
        >
          {product.name}
        </Link>

        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
          {product.shortDescription}
        </p>

        {/* Price + Action */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-xl font-extrabold text-navy-900">
              {formatBdt(product.priceBdt)}
            </span>
            {product.compareAtPriceBdt && product.compareAtPriceBdt > product.priceBdt && (
              <span className="text-xs text-slate-400 line-through">
                {formatBdt(product.compareAtPriceBdt)}
              </span>
            )}
          </div>
          <p className="text-[11px] text-slate-500">Per {product.unit}</p>

          <button
            type="button"
            disabled={isOutOfStock}
            onClick={handleAdd}
            className={`mt-3 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-bold transition ${
              isOutOfStock
                ? "cursor-not-allowed bg-slate-200 text-slate-500"
                : justAdded
                ? "bg-emerald-600 text-white"
                : "bg-navy-900 text-white hover:bg-brand-yellow hover:text-navy-900"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" />
                Added to Cart
              </>
            ) : (
              <>
                <ShoppingCart className="h-4 w-4" />
                {isOutOfStock ? "Out of Stock" : "Add to Cart"}
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
