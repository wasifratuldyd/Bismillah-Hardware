"use client";

import React, { useState } from "react";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatBdt } from "@/lib/currency";
import type { Product } from "@/types/hardware";

export function AddToCartPanel({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const outOfStock = product.stockQty <= 0;

  const handleAdd = () => {
    addItem(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="mt-6 rounded-xl border border-slate-200 bg-brand-gray p-5">
      <div className="flex flex-wrap items-center gap-4">
        <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white">
          <button
            type="button"
            disabled={outOfStock || qty <= 1}
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="px-3.5 py-2.5 text-navy-900 hover:bg-brand-gray disabled:opacity-40"
            aria-label="Decrease quantity"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="min-w-[3rem] text-center text-sm font-bold text-navy-900">{qty}</span>
          <button
            type="button"
            disabled={outOfStock || qty >= product.stockQty}
            onClick={() => setQty((q) => Math.min(product.stockQty, q + 1))}
            className="px-3.5 py-2.5 text-navy-900 hover:bg-brand-gray disabled:opacity-40"
            aria-label="Increase quantity"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          disabled={outOfStock}
          onClick={handleAdd}
          className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-bold transition ${
            outOfStock
              ? "cursor-not-allowed bg-slate-300 text-slate-500"
              : added
              ? "bg-emerald-600 text-white"
              : "bg-navy-900 text-white hover:bg-brand-yellow hover:text-navy-900"
          }`}
        >
          {added ? (
            <>
              <Check className="h-4 w-4" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" />
              Add to Cart · {formatBdt(product.priceBdt * qty)}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
