"use client";

import React from "react";
import Link from "next/link";
import { Minus, PhoneCall, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatBdt } from "@/lib/currency";

export function CartDrawer() {
  const {
    items,
    subtotalBdt,
    totalItems,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <div
        className="fixed inset-0 bg-navy-950/60 backdrop-blur-sm transition-opacity"
        onClick={closeDrawer}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-navy-800 bg-navy-900 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-brand-yellow" />
            <h2 className="font-display text-lg font-bold tracking-wide">
              Shopping Cart ({totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="rounded-lg p-1.5 text-slate-300 transition hover:bg-navy-800 hover:text-white"
            aria-label="Close cart drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-brand-gray p-4 text-navy-700">
                <ShoppingBag className="h-10 w-10" />
              </div>
              <p className="font-display text-lg font-bold text-navy-900">
                Your shopping cart is empty
              </p>
              <p className="mt-1 max-w-xs text-sm text-slate-500">
                Add tools, electrical items, plumbing, or sanitary products to build your order list.
              </p>
              <Link
                href="/products"
                onClick={closeDrawer}
                className="mt-5 inline-flex items-center rounded-lg bg-brand-yellow px-5 py-2.5 text-sm font-bold text-navy-900 transition hover:bg-brand-yellowHover"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-slate-200">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-4 py-4">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeDrawer}
                    className="h-20 w-20 shrink-0 overflow-hidden rounded-lg border border-slate-200 bg-brand-gray"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="line-clamp-2 text-sm font-bold text-navy-900 hover:text-navy-700"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.productId)}
                          className="text-slate-400 transition hover:text-red-600"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {item.sku} · {item.unit}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-lg border border-slate-300 bg-white">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                          className="px-2.5 py-1 text-navy-900 hover:bg-brand-gray"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[2rem] text-center text-xs font-bold text-navy-900">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                          disabled={item.quantity >= item.maxStock}
                          className="px-2.5 py-1 text-navy-900 hover:bg-brand-gray disabled:opacity-40"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="text-sm font-bold text-navy-900">
                        {formatBdt(item.priceBdt * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-brand-gray px-5 py-4">
            <div className="flex items-center justify-between text-sm text-slate-600">
              <span>Estimated Subtotal</span>
              <span className="font-display text-xl font-extrabold text-navy-900">
                {formatBdt(subtotalBdt)}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500">
              Chattogram local delivery &amp; bulk contractor rates available on inquiry.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={clearCart}
                className="flex items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-slate-100"
              >
                Clear Cart
              </button>
              <Link
                href="/#contact"
                onClick={closeDrawer}
                className="flex items-center justify-center gap-1.5 rounded-lg bg-brand-yellow px-4 py-2.5 text-sm font-bold text-navy-900 shadow-sm transition hover:bg-brand-yellowHover"
              >
                <PhoneCall className="h-4 w-4" />
                Order Inquiry
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
