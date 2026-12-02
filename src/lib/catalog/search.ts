import type { PaginatedResult, Product, ProductSearchQuery } from "@/types/hardware";

const DEFAULT_PAGE_LIMIT = 12;
const MAX_PAGE_LIMIT = 48;

function matchesSearchText(product: Product, rawQuery: string): boolean {
  const tokens = rawQuery
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (tokens.length === 0) return true;

  const haystack = [
    product.name,
    product.sku,
    product.brand,
    product.categoryName,
    product.shortDescription,
    ...product.tags,
  ]
    .join(" ")
    .toLowerCase();

  return tokens.every((token) => haystack.includes(token));
}

function scoreRelevance(product: Product, rawQuery?: string): number {
  if (!rawQuery || !rawQuery.trim()) {
    return (product.isFeatured ? 10 : 0) + (product.isBestSeller ? 5 : 0);
  }
  const q = rawQuery.trim().toLowerCase();
  let score = 0;
  if (product.sku.toLowerCase() === q) score += 100;
  if (product.name.toLowerCase().startsWith(q)) score += 40;
  if (product.name.toLowerCase().includes(q)) score += 25;
  if (product.brand.toLowerCase().includes(q)) score += 15;
  if (product.categoryName.toLowerCase().includes(q)) score += 10;
  return score;
}

export function searchProducts(
  source: Product[],
  query: ProductSearchQuery
): PaginatedResult<Product> {
  const page = Math.max(1, Math.floor(query.page ?? 1));
  const limit = Math.min(MAX_PAGE_LIMIT, Math.max(1, Math.floor(query.limit ?? DEFAULT_PAGE_LIMIT)));

  const filtered = source.filter((product) => {
    if (query.q && !matchesSearchText(product, query.q)) return false;
    if (query.category && query.category !== "all" && product.categorySlug !== query.category) {
      return false;
    }
    if (query.brand && query.brand !== "all" && product.brand !== query.brand) return false;
    if (typeof query.minPriceBdt === "number" && product.priceBdt < query.minPriceBdt) {
      return false;
    }
    if (typeof query.maxPriceBdt === "number" && product.priceBdt > query.maxPriceBdt) {
      return false;
    }
    if (query.inStockOnly && product.stockQty <= 0) return false;
    if (query.featuredOnly && !product.isFeatured) return false;
    if (query.bestSellerOnly && !product.isBestSeller) return false;
    return true;
  });

  const sorted = [...filtered].sort((a, b) => {
    switch (query.sortBy) {
      case "price_asc":
        return a.priceBdt - b.priceBdt;
      case "price_desc":
        return b.priceBdt - a.priceBdt;
      case "bestselling":
        return b.soldCount - a.soldCount;
      case "rating":
        return b.rating - a.rating || b.reviewCount - a.reviewCount;
      case "relevance":
      default:
        return scoreRelevance(b, query.q) - scoreRelevance(a, query.q) || b.soldCount - a.soldCount;
    }
  });

  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * limit;
  const items = sorted.slice(startIndex, startIndex + limit);

  return {
    items,
    total,
    page: safePage,
    limit,
    totalPages,
    hasNextPage: safePage < totalPages,
    hasPreviousPage: safePage > 1,
  };
}
