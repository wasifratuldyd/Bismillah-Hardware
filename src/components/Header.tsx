"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Menu, Search, ShoppingCart, Wrench, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { CATEGORIES } from "@/data/categories";
import { ProductSearchBar } from "@/components/ProductSearchBar";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/#categories", label: "Categories" },
  { href: "/#about", label: "About Us" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const { totalItems, openDrawer } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white shadow-sm">
      {/* 1. Announcement Bar */}
      <div className="bg-navy-900 px-4 py-2 text-xs text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <p className="font-medium tracking-wide">
            Welcome to{" "}
            <span className="font-bold text-brand-yellow">Bismillah Hardware</span>
          </p>
          <p className="inline-flex items-center gap-1.5 font-medium text-slate-200">
            <MapPin className="h-3.5 w-3.5 text-brand-yellow" />
            <span>Chattogram, Bangladesh</span>
          </p>
        </div>
      </div>

      {/* 2. Main Navigation Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="rounded-lg border border-slate-200 p-2 text-navy-900 transition hover:bg-brand-gray lg:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-brand-yellow shadow-sm">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <span className="block font-display text-xl font-extrabold tracking-tight text-navy-900">
                BISMILLAH <span className="text-navy-700">HARDWARE</span>
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Chattogram, Bangladesh
              </span>
            </div>
          </Link>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold text-navy-900 transition hover:text-navy-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Action Icons: Search & Shopping Cart */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border transition ${
              searchOpen
                ? "border-navy-900 bg-navy-900 text-brand-yellow"
                : "border-slate-200 bg-brand-gray text-navy-900 hover:border-navy-900"
            }`}
            aria-label="Toggle product search"
            aria-expanded={searchOpen}
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={openDrawer}
            className="relative inline-flex items-center gap-2 rounded-lg bg-navy-900 px-3.5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
            aria-label="Open shopping cart"
          >
            <ShoppingCart className="h-4 w-4 text-brand-yellow" />
            <span className="hidden sm:inline">Cart</span>
            <span className="flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-brand-yellow px-1.5 text-xs font-extrabold text-navy-900">
              {totalItems}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="border-t border-slate-200 bg-brand-gray px-4 py-3">
          <div className="mx-auto max-w-4xl">
            <ProductSearchBar
              variant="header"
              onSubmitted={() => setSearchOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-navy-900 transition hover:bg-brand-gray"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-4 border-t border-slate-200 pt-3">
            <p className="mb-2 px-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              Categories
            </p>
            <div className="grid grid-cols-2 gap-1.5">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md bg-brand-gray px-3 py-2 text-xs font-medium text-navy-900 transition hover:bg-brand-yellowSoft"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
