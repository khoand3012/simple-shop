import { productService } from "@/app/services/product.service";
import { ProductImage } from "@/app/_components/ProductImage";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({
  params,
}: ProductDetailPageProps) {
  const { id } = await params;
  let product;

  try {
    product = await productService.getProduct(id);
  } catch {
    notFound();
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <main className="container mx-auto px-4 py-12">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-50 mb-8"
        >
          <svg
            className="w-4 h-4 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Hero Image */}
          <div className="aspect-square bg-zinc-100 dark:bg-zinc-700 rounded-lg overflow-hidden relative">
            {product.images.length > 0 ? (
              <ProductImage src={product.images[0]} alt={product.name} />
            ) : (
              <div className="flex items-center justify-center h-full">
                <svg
                  className="w-24 h-24 text-zinc-400"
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

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-4">
              <span
                className={`inline-block text-xs px-3 py-1 rounded-full ${
                  product.active
                    ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                    : "bg-zinc-100 text-zinc-800 dark:bg-zinc-700 dark:text-zinc-300"
                }`}
              >
                {product.active ? "Active" : "Inactive"}
              </span>
            </div>

            <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50 mb-4">
              {product.name}
            </h1>

            {product.description && (
              <p className="text-lg text-zinc-600 dark:text-zinc-400 mb-8">
                {product.description}
              </p>
            )}

            <div className="space-y-4 bg-white dark:bg-zinc-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                Product Details
              </h2>

              {product.marketing_features.map((feature, index) => (
                <div
                  className="flex justify-between py-3 border-b border-zinc-200 dark:border-zinc-700"
                  key={`feature_${index}`}
                >
                  <span className="font-medium text-zinc-900 dark:text-zinc-50 capitalize">
                    {feature.name}
                  </span>
                </div>
              ))}
            </div>

            {/* Additional Images */}
            {product.images.length > 1 && (
              <div className="mt-8">
                <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
                  More Images
                </h2>
                <div className="grid grid-cols-3 gap-4">
                  {product.images.slice(1).map((image, index) => (
                    <div
                      key={index}
                      className="aspect-square bg-zinc-100 dark:bg-zinc-700 rounded-lg overflow-hidden relative"
                    >
                      <ProductImage
                        src={image}
                        alt={`${product.name} - Image ${index + 2}`}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {product.url && (
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center justify-center px-6 py-3 bg-zinc-900 dark:bg-zinc-50 text-white dark:text-zinc-900 rounded-lg hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
              >
                View Product Website
                <svg
                  className="w-4 h-4 ml-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
