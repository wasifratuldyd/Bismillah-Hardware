import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  BadgePercent,
  Bath,
  Building2,
  CheckCircle2,
  Droplets,
  HardHat,
  PaintRoller,
  ShieldCheck,
  Tag,
  Truck,
  Users,
  Wrench,
  Zap,
} from "lucide-react";
import { catalogRepository } from "@/lib/catalog/repository";
import { ProductCard } from "@/components/ProductCard";
import { ContactSection } from "@/components/ContactSection";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Wrench,
  Zap,
  Droplets,
  PaintRoller,
  HardHat,
  Bath,
};

const WHY_CHOOSE_US = [
  {
    icon: ShieldCheck,
    title: "Quality Products",
    description:
      "Genuine industrial tools, certified electrical switchgear, brass fittings, and durable construction supplies built to last.",
  },
  {
    icon: Tag,
    title: "Affordable Prices",
    description:
      "Fair, transparent Bangladeshi Taka (৳) pricing for everyday homeowners, technicians, and bulk contractor orders.",
  },
  {
    icon: Users,
    title: "Trusted Service",
    description:
      "Honest product recommendations and dependable local support tailored to workshops and building projects in Chattogram.",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description:
      "Quick dispatch across Chattogram city and nearby industrial zones so your job site never slows down.",
  },
];

export default function HomePage() {
  const categories = catalogRepository.getCategories();
  const featuredProducts = catalogRepository.getFeaturedProducts(8);

  return (
    <div className="flex flex-col">
      {/* 3. HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-900 text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            alt="Bismillah Hardware showroom and industrial equipment"
            className="h-full w-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-navy-900/70" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:py-24 lg:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-brand-yellow/40 bg-brand-yellow/15 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-yellow">
                Bismillah Hardware · Chattogram, Bangladesh
              </span>

              <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                Everything You Need to{" "}
                <span className="text-brand-yellow">Build Better</span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
                Your reliable hardware destination in Chattogram for power tools, electrical
                items, plumbing valves, paints, construction materials, and modern sanitary
                products — all at honest BDT prices.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="#featured-products"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-yellow px-7 py-3.5 text-sm font-extrabold text-navy-900 shadow-lg transition hover:bg-brand-yellowHover"
                >
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-lg border-2 border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white transition hover:border-brand-yellow hover:text-brand-yellow"
                >
                  Contact Us
                </Link>
              </div>
            </div>

            {/* Right Feature Card */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="rounded-2xl border border-white/15 bg-navy-950/80 p-7 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-brand-yellow">
                      Complete Hardware Supply
                    </p>
                    <h2 className="mt-1 font-display text-xl font-bold text-white">
                      Built for Homes &amp; Job Sites
                    </h2>
                  </div>
                  <Building2 className="h-8 w-8 text-brand-yellow" />
                </div>

                <ul className="mt-5 space-y-3.5 text-sm text-slate-200">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
                    <span>6 core hardware, electrical, plumbing &amp; sanitary departments</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
                    <span>Transparent Bangladeshi Taka (৳) rates for retail &amp; bulk buyers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
                    <span>220–240V power tools &amp; corrosion-resistant coastal fittings</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-yellow" />
                    <span>Fast dispatch &amp; dedicated support in Chattogram</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCT CATEGORIES */}
      <section id="categories" className="bg-brand-gray py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-navy-700">
                Browse By Department
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Product Categories
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Explore six essential departments stocked for contractors, electricians,
                plumbers, painters, and homeowners.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-navy-900 transition hover:text-navy-700"
            >
              View Full Catalog
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => {
              const Icon = CATEGORY_ICONS[category.iconName] ?? Wrench;
              return (
                <Link
                  key={category.id}
                  href={`/products?category=${category.slug}`}
                  className="group flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-navy-900 hover:shadow-md"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-brand-gray">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-navy-900 text-brand-yellow">
                        <Icon className="h-4 w-4" />
                      </span>
                      <h3 className="font-display text-lg font-bold text-navy-900 group-hover:text-navy-700">
                        {category.name}
                      </h3>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {category.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-navy-900 group-hover:underline">
                      Explore Items <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. FEATURED PRODUCTS (8 Products) */}
      <section id="featured-products" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-navy-700">
                Top Picks In Stock
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Featured Products
              </h2>
              <p className="mt-2 text-sm text-slate-600 sm:text-base">
                Reliable tools, electrical gear, plumbing valves, paints, and sanitary fittings
                ready to add to your cart.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-800"
            >
              View All Products
              <ArrowRight className="h-4 w-4 text-brand-yellow" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} badgeLabel="Featured" />
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="bg-brand-gray py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-navy-700">
              Our Commitment
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              Why Choose Bismillah Hardware
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Built around dependable stock, fair pricing, and responsive service for every
              customer in Chattogram.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-navy-900 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-900 text-brand-yellow">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-navy-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. PROMOTIONAL BANNER */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="bg-navy-grid relative overflow-hidden rounded-2xl bg-navy-900 px-6 py-10 text-white shadow-xl sm:px-12 sm:py-14">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 rounded-md bg-brand-yellow px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-navy-900">
                  <BadgePercent className="h-4 w-4" />
                  Special Customer Offers
                </div>
                <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
                  Special Bundle Deals &amp; Contractor Discounts in Chattogram
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
                  Save up to 15% on selected power tools, exterior paint drums, LED floodlights,
                  and sanitary fittings. Ideal for home renovations, workshops, and ongoing
                  building projects.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-yellow px-7 py-3.5 text-sm font-extrabold text-navy-900 shadow-md transition hover:bg-brand-yellowHover"
                >
                  Shop Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. ABOUT OUR SHOP */}
      <section id="about" className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-brand-gray shadow-md">
                <img
                  src="/images/hero-banner.jpg"
                  alt="Inside Bismillah Hardware in Chattogram"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-bold uppercase tracking-widest text-navy-700">
                About Our Shop
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
                Serving Builders, Technicians &amp; Homeowners Across Chattogram
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Bismillah Hardware is a modern industrial and residential hardware supplier based
                in Chattogram, Bangladesh. We bring together essential hardware tools, electrical
                items, plumbing valves, paints, construction materials, and sanitary ware under
                one dependable roof.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                Whether you are managing a commercial construction project, outfitting a
                fabrication workshop, or upgrading your home bathroom and lighting, our team is
                committed to genuine products, clear BDT pricing, and practical advice.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
                <div>
                  <p className="font-display text-2xl font-extrabold text-navy-900">6</p>
                  <p className="text-xs font-medium text-slate-600">Core Departments</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-navy-900">BDT ৳</p>
                  <p className="text-xs font-medium text-slate-600">Transparent Pricing</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-extrabold text-navy-900">Chattogram</p>
                  <p className="text-xs font-medium text-slate-600">Local Store &amp; Dispatch</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT SECTION */}
      <ContactSection />
    </div>
  );
}
