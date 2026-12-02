import { CATEGORIES } from "@/data/categories";
import { PRODUCTS } from "@/data/products";
import { searchProducts } from "@/lib/catalog/search";
import type {
  Category,
  PaginatedResult,
  Product,
  ProductSearchQuery,
  StockStatus,
} from "@/types/hardware";

/**
 * Scalable Catalog Repository Interface
 * -------------------------------------
 * Abstracts data access so the application can transition seamlessly from
 * indexed in-memory seed records to PostgreSQL/Prisma, MongoDB, or Elastic/Meilisearch
 * for 1,000+ to 50,000+ SKUs without rewriting pages or UI components.
 */
export interface CatalogRepository {
  queryProducts(query: ProductSearchQuery): PaginatedResult<Product>;
  getProductBySlug(slug: string): Product | undefined;
  getProductById(id: string): Product | undefined;
  getFeaturedProducts(limit?: number): Product[];
  getBestSellingProducts(limit?: number): Product[];
  getCategories(): Category[];
  getAllBrands(): string[];
  getStockStatus(product: Product): StockStatus;
}

class IndexedCatalogRepository implements CatalogRepository {
  private readonly products: Product[];
  private readonly bySlug: Map<string, Product>;
  private readonly byId: Map<string, Product>;
  private readonly brands: string[];

  constructor(initialProducts: Product[]) {
    this.products = initialProducts;
    this.bySlug = new Map(initialProducts.map((p) => [p.slug, p]));
    this.byId = new Map(initialProducts.map((p) => [p.id, p]));
    this.brands = Array.from(new Set(initialProducts.map((p) => p.brand))).sort();
  }

  queryProducts(query: ProductSearchQuery): PaginatedResult<Product> {
    return searchProducts(this.products, query);
  }

  getProductBySlug(slug: string): Product | undefined {
    return this.bySlug.get(slug);
  }

  getProductById(id: string): Product | undefined {
    return this.byId.get(id);
  }

  getFeaturedProducts(limit = 6): Product[] {
    return this.products.filter((p) => p.isFeatured).slice(0, limit);
  }

  getBestSellingProducts(limit = 6): Product[] {
    return this.products
      .filter((p) => p.isBestSeller)
      .sort((a, b) => b.soldCount - a.soldCount)
      .slice(0, limit);
  }

  getCategories(): Category[] {
    return CATEGORIES;
  }

  getAllBrands(): string[] {
    return this.brands;
  }

  getStockStatus(product: Product): StockStatus {
    if (product.stockQty <= 0) return "out_of_stock";
    if (product.stockQty <= product.reorderThreshold) return "low_stock";
    return "in_stock";
  }
}

export const catalogRepository: CatalogRepository = new IndexedCatalogRepository(PRODUCTS);
