import type { Stripe } from "stripe";

export class ProductService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3009";
  }

  async getProducts(): Promise<Stripe.Response<Stripe.ApiList<Stripe.Product>>> {
    const response = await fetch(`${this.baseUrl}/api/products`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    return response.json();
  }

  async getProduct(id: string): Promise<Stripe.Product> {
    const response = await fetch(`${this.baseUrl}/api/products/${id}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch product");
    }

    return response.json();
  }
}

export const productService = new ProductService();
