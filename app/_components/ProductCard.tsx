import type { Stripe } from "stripe";
import Link from "next/link";
import { ProductImage } from "./ProductImage";

interface ProductCardProps {
  product: Stripe.Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="bg-white dark:bg-zinc-800 rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden block"
    >
      <div className="aspect-square bg-zinc-100 dark:bg-zinc-700 relative">
        {product.images.length > 0 ? (
          <ProductImage src={product.images[0]} alt={product.name} />
        ) : (
          <div className="flex items-center justify-center h-full">
            <svg
              className="w-16 h-16 text-zinc-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
          {product.name}
        </h3>
        {product.description && (
          <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
            {product.description}
          </p>
        )}
        <div className="mt-4 flex items-center justify-between">
          <span
            className={`text-xs px-2 py-1 rounded-full ${
              product.active
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                : "bg-zinc-100 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-300"
            }`}
          >
            {product.active ? "Active" : "Inactive"}
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            {product.type}
          </span>
        </div>
      </div>
    </Link>
  );
}
