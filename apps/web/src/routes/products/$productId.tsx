// Individual product detail page
// Phase 1: Display product information and specifications
// Phase 2: Will add QuoteForm component

import { getProductById } from "@/lib/products-data";
import type { Product } from "@/types/product";
import {
  createFileRoute,
  notFound,
  useLoaderData,
} from "@tanstack/react-router";
import { ArrowLeft, Box, Calendar, Clock, Package } from "lucide-react";
import { motion } from "motion/react";

export const Route = createFileRoute("/products/$productId")({
  component: ProductDetail,
  head: ({ params }) => {
    const product = getProductById(params.productId);
    if (!product) {
      return {
        meta: [{ title: "Product Not Found — Freshly Frozen" }],
      };
    }
    return {
      meta: [
        { title: `${product.name} — Freshly Frozen` },
        { name: "description", content: product.description },
        { property: "og:title", content: `${product.name} — Freshly Frozen` },
        { property: "og:description", content: product.description },
      ],
    };
  },
  loader: async ({ params }): Promise<{ product: Product }> => {
    const product = getProductById(params.productId);
    if (!product) {
      throw notFound();
    }
    return { product };
  },
});

function ProductDetail() {
  const { product } = useLoaderData({ from: "/products/$productId" }) as {
    product: Product;
  };

  console.log({ product });

  return (
    <div className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.a
          href="/products"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-sm font-medium text-forest/60 hover:text-harvest transition-colors mb-12"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </motion.a>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="aspect-square rounded-2xl overflow-hidden bg-sage/20">
              <img
                src={product.image}
                alt={product.name}
                width={1200}
                height={1200}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col"
          >
            <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-4">
              {product.specifications.category}
            </span>
            <h1 className="font-display text-5xl md:text-6xl leading-tight mb-4">
              {product.name}
            </h1>
            <p className="text-sm text-forest/60 mb-6">{product.origin}</p>
            <div className="text-3xl font-medium mb-8">{product.price}</div>

            <div className="prose prose-forest max-w-none mb-12">
              <p className="text-lg leading-relaxed text-forest/80">
                {product.description}
              </p>
            </div>

            <div className="border-t border-forest/10 pt-8 mb-12">
              <h2 className="font-display text-2xl mb-6">Specifications</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Calendar className="w-5 h-5 text-harvest shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] font-medium text-forest/60 mb-1">
                      Seasonality
                    </dt>
                    <dd className="text-sm">
                      {product.specifications.seasonality}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-harvest shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] font-medium text-forest/60 mb-1">
                      Shelf Life
                    </dt>
                    <dd className="text-sm">
                      {product.specifications.shelfLife}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Box className="w-5 h-5 text-harvest shrink-0 mt-1" />
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] font-medium text-forest/60 mb-1">
                      Packaging Options
                    </dt>
                    <dd className="text-sm">
                      {product.specifications.packagingOptions.join(", ")}
                    </dd>
                  </div>
                </div>
              </div>
            </div>

            {product.nutritional && (
              <div className="border-t border-forest/10 pt-8 mb-12">
                <h2 className="font-display text-2xl mb-6">
                  Nutritional Information
                </h2>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] font-medium text-forest/60 mb-2">
                      Calories
                    </dt>
                    <dd className="text-2xl font-display text-harvest">
                      {product.nutritional.calories.split(" ")[0]}
                    </dd>
                    <dd className="text-xs text-forest/60">per 100g</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] font-medium text-forest/60 mb-2">
                      Fiber
                    </dt>
                    <dd className="text-2xl font-display text-harvest">
                      {product.nutritional.fiber.split(" ")[0]}
                    </dd>
                    <dd className="text-xs text-forest/60">per 100g</dd>
                  </div>
                  <div>
                    <dt className="text-xs uppercase tracking-[0.2em] font-medium text-forest/60 mb-2">
                      Vitamin C
                    </dt>
                    <dd className="text-2xl font-display text-harvest">
                      {product.nutritional.vitaminC.split(" ")[0]}
                    </dd>
                    <dd className="text-xs text-forest/60">per 100g</dd>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-sage/20 rounded-xl p-8 border border-forest/10">
              <div className="flex items-start gap-4 mb-6">
                <Package className="w-6 h-6 text-harvest shrink-0" />
                <div>
                  <h3 className="font-display text-xl mb-2">
                    Request a Wholesale Quote
                  </h3>
                  <p className="text-sm text-forest/70">
                    Interested in bulk orders? Contact us for wholesale pricing
                    and custom packaging options.
                  </p>
                </div>
              </div>
              <a
                href="/wholesale"
                className="inline-flex items-center justify-center w-full bg-forest text-cream px-6 py-3 rounded-full font-medium text-sm tracking-wide hover:bg-forest-deep transition-colors"
              >
                Get Wholesale Quote
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
