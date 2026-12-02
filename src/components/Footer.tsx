import React from "react";
import Link from "next/link";
import { MapPin, MessageCircle, PhoneCall, Wrench } from "lucide-react";
import { CATEGORIES } from "@/data/categories";

export function Footer() {
  return (
    <footer className="border-t border-navy-800 bg-navy-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Introduction */}
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-yellow text-navy-900">
                <Wrench className="h-5 w-5" />
              </div>
              <span className="font-display text-lg font-extrabold tracking-tight text-white">
                BISMILLAH <span className="text-brand-yellow">HARDWARE</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Your trusted hardware, electrical, plumbing, paint, construction, and sanitary
              supply partner in Chattogram, Bangladesh. Built for contractors, workshops, and
              homeowners.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-yellow">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="transition hover:text-brand-yellow">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="transition hover:text-brand-yellow">
                  Shop All Products
                </Link>
              </li>
              <li>
                <Link href="/#categories" className="transition hover:text-brand-yellow">
                  Product Categories
                </Link>
              </li>
              <li>
                <Link href="/#about" className="transition hover:text-brand-yellow">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition hover:text-brand-yellow">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-yellow">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${cat.slug}`}
                    className="transition hover:text-brand-yellow"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information (Placeholders) */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-brand-yellow">
              Contact Information
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
                <span>[Shop / Market Address Placeholder], Chattogram, Bangladesh</span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-brand-yellow" />
                <span>+880 1XXX-XXXXXX (Phone Placeholder)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-brand-yellow" />
                <span>+880 1XXX-XXXXXX (WhatsApp Placeholder)</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-navy-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Bismillah Hardware. All rights reserved.</p>
          <p>Chattogram, Bangladesh · Prices displayed in BDT (৳)</p>
        </div>
      </div>
    </footer>
  );
}
