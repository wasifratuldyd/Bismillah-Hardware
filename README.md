# Bismillah Hardware — Bangladesh E-Commerce Platform

A responsive hardware e-commerce storefront built for **Bismillah Hardware** (Bangladesh) using **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, with native **Bangladeshi Taka (BDT / `৳`)** pricing.

## Implemented Features
- **Homepage (`/`)**:
  - Responsive Header & Navigation with BDT indicator and mobile menu
  - Industrial Hero Banner
  - Live Product Search Bar with instant SKU/brand autocomplete
  - 8 Hardware Categories grid
  - Featured Products & Best-Selling Products sections
  - Contractor Bulk Supply Promotional Banner
  - Why Choose Us & Verified Bangladesh Customer Testimonials
  - Responsive Footer with Dhaka showroom info
- **Scalable Catalog & Search (`/products` & `/api/products`)**:
  - Category, brand, in-stock, and sort filters with pagination designed for 1,000+ SKUs
- **Product Detail (`/products/[slug]`)**:
  - Technical specifications table, warranty details, bulk BDT tiers, and quantity Add-to-Cart
- **Shopping Cart & Checkout (`/checkout`)**:
  - Persistent slide-over Cart Drawer (`localStorage`)
  - Bangladesh Division & Delivery Zone shipping calculator
  - Cash on Delivery confirmation (no fake payment gateways)
- **Admin Inventory Preview (`/admin`)**:
  - BDT stock valuation KPIs, low-stock threshold alerts, and live stock adjustment preview

## Prerequisites & Running Locally

> **Note:** Node.js (v20+ LTS) is required to install packages and run the Next.js development server.

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Open in browser**:
   Visit `http://localhost:3000`

4. **Type-check & production build**:
   ```bash
   npm run typecheck
   npm run build
   npm start
   ```

## Environment Variables
Copy `.env.example` to `.env.local` if connecting future database, payment, or courier services. Never commit `.env.local` or secrets.

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for the 1,000+ product scaling plan and payment/delivery adapter architecture.
