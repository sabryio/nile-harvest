// Product catalog page — grid view of all products
// Links to individual product detail pages

import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { getProducts } from "@/lib/products-data";

export const Route = createFileRoute("/products/")({
  component: ProductsIndex,
  head: () => ({
    meta: [
      { title: "Our Products — Freshly Frozen" },
      {
        name: "description",
        content:
          "Browse our selection of IQF berries and vegetables. Heritage raspberries, emerald okra, midnight berries, and super-sweet corn — all picked at peak ripeness and flash-frozen.",
      },
      { property: "og:title", content: "Our Products — Freshly Frozen" },
      {
        property: "og:description",
        content:
          "Browse our selection of IQF berries and vegetables, picked at peak ripeness and flash-frozen.",
      },
    ],
  }),
});

function ProductsIndex() {
  const products = getProducts();

  return (
    <div className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-xs font-medium tracking-[0.3em] uppercase text-harvest mb-4 block">
            Our Collection
          </span>
          <h1 className="font-display text-6xl md:text-7xl leading-tight mb-6">
            Premium IQF Produce
          </h1>
          <p className="text-lg text-forest/70 max-w-[60ch]">
            Every item is individually quick-frozen within hours of harvest to
            lock in peak nutrition, vibrant color, and farm-fresh flavor. No
            additives, no preservatives—just nature, perfectly preserved.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <Link
              key={product.id}
              to="/products/$productId"
              params={{ productId: product.id }}
            >
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="group cursor-pointer"
              >
                <div className="aspect-square rounded-xl overflow-hidden mb-6 bg-sage/30">
                  <img
                    src={product.image}
                    alt={product.name}
                    width={800}
                    height={800}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-harvest font-medium">
                    {product.specifications.category}
                  </span>
                  <h2 className="font-display text-2xl">{product.name}</h2>
                  <p className="text-sm text-forest/60">{product.origin}</p>
                  <div className="pt-2">
                    <span className="text-lg font-medium">{product.price}</span>
                  </div>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
