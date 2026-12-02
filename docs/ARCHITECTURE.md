# Bismillah Hardware — Scalable E-Commerce Architecture

## 1. Overview
**Bismillah Hardware** is designed as a Bangladesh-first industrial and construction hardware e-commerce platform using **Next.js (App Router)**, **TypeScript (strict mode)**, and **Tailwind CSS**, with native **Bangladeshi Taka (BDT / `৳`)** currency formatting.

---

## 2. Scaling to 1,000+ Products
The storefront separates UI rendering from data storage using the **Repository Pattern** (`src/lib/catalog/repository.ts`):

- **Typed Domain Models** (`src/types/hardware.ts`): Defines `Product`, `Category`, `ProductSearchQuery`, `PaginatedResult<T>`, and `BulkPricingTier`.
- **Indexed Search & Pagination** (`src/lib/catalog/search.ts` & `src/app/api/products/route.ts`):
  - Multi-token keyword + SKU + brand relevance scoring.
  - Server-friendly pagination (`page`, `limit`) so only the active page (e.g., 12–24 items) is rendered per request, preventing DOM bloat at 1,000+ or 50,000+ SKUs.
  - Faceted filters: `category`, `brand`, `inStockOnly`, `minPriceBdt`, `maxPriceBdt`, and `sortBy`.
- **Database Migration Path**:
  Replace `IndexedCatalogRepository` in `src/lib/catalog/repository.ts` with a PostgreSQL + Prisma (or Drizzle) adapter implementing `CatalogRepository`, adding B-Tree indexes on `(category_slug, brand, price_bdt, stock_qty)` and a GIN trigram index (`pg_trgm`) or Meilisearch/Typesense index for full-text search.

---

## 3. Recommended Production Database Schema (1,000+ SKUs)
- `categories`: `id`, `name`, `slug` (unique), `parent_id` (for sub-categories), `description`, `image_url`
- `products`: `id`, `sku` (unique), `slug` (unique), `name`, `brand`, `category_id` (FK), `price_bdt` (integer), `compare_at_price_bdt`, `stock_qty`, `reorder_threshold`, `unit`, `specifications` (JSONB), `is_featured`, `is_best_seller`, `sold_count`
- `bulk_pricing_tiers`: `id`, `product_id` (FK), `min_qty`, `unit_price_bdt`
- `orders`: `id`, `order_reference` (unique), `customer_name`, `customer_phone`, `division`, `district`, `address`, `delivery_zone`, `delivery_fee_bdt`, `subtotal_bdt`, `total_bdt`, `payment_method`, `payment_status`, `order_status`, `created_at`
- `order_items`: `id`, `order_id` (FK), `product_id` (FK), `sku`, `unit_price_bdt`, `quantity`
- `inventory_movements`: `id`, `product_id` (FK), `delta_qty`, `reason` (`sale`, `restock`, `adjustment`), `actor_id`, `created_at`

---

## 4. Planned Admin Dashboard & Inventory Management
`src/app/admin/page.tsx` provides the initial UI blueprint for:
- Real-time stock valuation in BDT
- Low-stock SKU threshold alerts (`stockQty <= reorderThreshold`)
- Fast SKU search and stock-level adjustments
- **Next steps for production**: Protect `/admin` and `/api/admin/*` routes with role-based authentication (RBAC) and atomic database transactions for stock deductions.

---

## 5. Future Payment & Delivery Gateway Integrations
All external integrations live behind clean TypeScript adapter contracts with **zero hardcoded credentials or simulated fake transactions**:

- **Payments (`src/lib/integrations/payment.ts`)**:
  - **Active**: `CashOnDeliveryAdapter`
  - **Planned Slots**: `SSLCommerz`, `bKash` (Tokenized Checkout), `Nagad` — implement `PaymentGatewayAdapter` and configure merchant keys exclusively via server-side environment variables (`.env.local`).
- **Delivery & Couriers (`src/lib/integrations/delivery.ts`)**:
  - **Active**: `StandardBangladeshDeliveryAdapter` covering Dhaka Metro, Dhaka Suburbs, and 64-District Nationwide Courier zones.
  - **Planned Slots**: Pathao Courier, Steadfast, RedX, or Sundarban Courier parcel booking via `DeliveryCourierAdapter`.
