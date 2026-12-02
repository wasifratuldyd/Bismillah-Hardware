import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ShieldCheck, Star, Truck } from "lucide-react";
import { catalogRepository } from "@/lib/catalog/repository";
import { calculateDiscountPercent, formatBdt } from "@/lib/currency";
import { AddToCartPanel } from "@/components/AddToCartPanel";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = catalogRepository.getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const discountPct = calculateDiscountPercent(product.priceBdt, product.compareAtPriceBdt);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <Link
        href="/products"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-700 hover:text-navy-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Shop
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-12">
        {/* Product Image */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-brand-gray p-4 shadow-sm">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square w-full rounded-xl object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              href={`/products?category=${product.categorySlug}`}
              className="rounded-full bg-brand-yellowSoft px-3 py-1 font-bold text-navy-900"
            >
              {product.categoryName}
            </Link>
            <span className="font-semibold text-slate-600">Brand: {product.brand}</span>
            <span className="font-mono text-slate-400">SKU: {product.sku}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl font-extrabold text-navy-900">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
            <span className="inline-flex items-center gap-1 font-semibold text-navy-900">
              <Star className="h-4 w-4 fill-brand-yellow text-brand-yellow" />
              {product.rating.toFixed(1)} ({product.reviewCount} reviews)
            </span>
            <span className="text-slate-300">|</span>
            <span className="font-semibold text-emerald-700">
              {product.stockQty > 0 ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          {/* Pricing */}
          <div className="mt-6 flex flex-wrap items-baseline gap-3">
            <span className="font-display text-4xl font-extrabold text-navy-900">
              {formatBdt(product.priceBdt)}
            </span>
            {product.compareAtPriceBdt && product.compareAtPriceBdt > product.priceBdt && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  {formatBdt(product.compareAtPriceBdt)}
                </span>
                <span className="rounded-md bg-brand-yellow px-2.5 py-0.5 text-xs font-extrabold text-navy-900">
                  Save {discountPct}%
                </span>
              </>
            )}
            <span className="text-xs text-slate-500">({product.unit})</span>
          </div>

          <p className="mt-4 leading-relaxed text-slate-700">{product.description}</p>

          <AddToCartPanel product={product} />

          {/* Guarantees */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-xs">
              <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-600" />
              <div>
                <p className="font-bold text-navy-900">{product.warranty}</p>
                <p className="text-slate-500">{product.origin}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white p-3.5 text-xs">
              <Truck className="h-5 w-5 shrink-0 text-navy-700" />
              <div>
                <p className="font-bold text-navy-900">Fast Chattogram Delivery</p>
                <p className="text-slate-500">Same-day dispatch &amp; store pickup available</p>
              </div>
            </div>
          </div>

          {/* Specifications Table */}
          <div className="mt-8">
            <h2 className="font-display text-xl font-bold text-navy-900">
              Product Specifications
            </h2>
            <div className="mt-3 overflow-hidden rounded-xl border border-slate-200 bg-white">
              <dl className="divide-y divide-slate-200">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-1 gap-1 px-4 py-3 text-sm sm:grid-cols-3"
                  >
                    <dt className="font-semibold text-slate-600">{spec.label}</dt>
                    <dd className="flex items-center gap-2 font-medium text-navy-900 sm:col-span-2">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-navy-700" />
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
