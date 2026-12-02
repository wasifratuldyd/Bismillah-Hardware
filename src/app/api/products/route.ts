import { NextRequest, NextResponse } from "next/server";
import { catalogRepository } from "@/lib/catalog/repository";
import type { ProductSearchQuery } from "@/types/hardware";

/**
 * Scalable Paginated Products API
 * GET /api/products?q=...&category=...&brand=...&inStockOnly=true&sortBy=bestselling&page=1&limit=12
 */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const page = Number(searchParams.get("page") ?? "1");
  const limit = Number(searchParams.get("limit") ?? "12");
  const minPriceRaw = searchParams.get("minPriceBdt");
  const maxPriceRaw = searchParams.get("maxPriceBdt");

  const query: ProductSearchQuery = {
    q: searchParams.get("q") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    brand: searchParams.get("brand") ?? undefined,
    minPriceBdt: minPriceRaw ? Number(minPriceRaw) : undefined,
    maxPriceBdt: maxPriceRaw ? Number(maxPriceRaw) : undefined,
    inStockOnly: searchParams.get("inStockOnly") === "true",
    featuredOnly: searchParams.get("featured") === "true",
    bestSellerOnly: searchParams.get("bestSeller") === "true",
    sortBy: (searchParams.get("sortBy") as ProductSearchQuery["sortBy"]) ?? "relevance",
    page: Number.isFinite(page) ? page : 1,
    limit: Number.isFinite(limit) ? limit : 12,
  };

  const result = catalogRepository.queryProducts(query);

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
    },
  });
}
