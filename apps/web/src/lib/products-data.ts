// Deep Module: Product Data Module
// Interface: Simple (2 functions)
// Implementation: Complex (ID normalization, data enrichment, validation)
// SRP: Owns product catalog data and retrieval logic only
// OCP: New products added by extending array, not modifying consumer code

import type { Product } from "@/types/product";
import productRaspberries from "@/assets/product-raspberries.jpg";
import productOkra from "@/assets/product-okra.jpg";
import productBlackberries from "@/assets/product-blackberries.jpg";
import productCorn from "@/assets/product-corn.jpg";

const products: Product[] = [
  {
    id: "heritage-raspberries",
    name: "Heritage Raspberries",
    origin: "Lassen County, CA",
    price: "$14.00 / 1lb",
    image: productRaspberries,
    description:
      "Ruby-red heirloom raspberries picked at peak ripeness and individually quick-frozen within 4 hours of harvest. Each berry retains its delicate structure, vibrant color, and full antioxidant profile. Perfect for smoothies, desserts, or thawing as a fresh topping.",
    specifications: {
      category: "Berries",
      seasonality: "Summer harvest, year-round availability",
      shelfLife: "24 months frozen at -18°C",
      packagingOptions: [
        "1lb retail bags",
        "5lb bulk",
        "Custom wholesale pallets",
      ],
    },
    nutritional: {
      calories: "53 per 100g",
      fiber: "6.5g per 100g",
      vitaminC: "26mg per 100g (43% DV)",
    },
  },
  {
    id: "emerald-okra",
    name: "Emerald Okra",
    origin: "Coastal Lowlands",
    price: "$9.50 / 1lb",
    image: productOkra,
    description:
      "Tender young okra pods harvested at 3-4 inches for optimal texture. Flash-frozen to preserve the natural mucilage and vibrant green color. Ideal for gumbo, stir-fries, and roasting. No sliminess when cooked from frozen.",
    specifications: {
      category: "Vegetables",
      seasonality: "Summer harvest, year-round availability",
      shelfLife: "18 months frozen at -18°C",
      packagingOptions: [
        "1lb retail bags",
        "10lb bulk",
        "Custom wholesale pallets",
      ],
    },
  },
  {
    id: "midnight-berries",
    name: "Midnight Berries",
    origin: "Pacific Northwest",
    price: "$12.00 / 1lb",
    image: productBlackberries,
    description:
      "Wild-cultivated blackberries from the misty forests of the Pacific Northwest. Deep purple, almost black, with a perfect balance of sweetness and tartness. IQF process ensures no clumping—pour exactly what you need for baking, sauces, or breakfast bowls.",
    specifications: {
      category: "Berries",
      seasonality: "Late summer harvest, year-round availability",
      shelfLife: "24 months frozen at -18°C",
      packagingOptions: [
        "1lb retail bags",
        "5lb bulk",
        "Custom wholesale pallets",
      ],
    },
    nutritional: {
      calories: "43 per 100g",
      fiber: "5.3g per 100g",
      vitaminC: "21mg per 100g (35% DV)",
    },
  },
  {
    id: "super-sweet-corn",
    name: "Super-Sweet Corn",
    origin: "Central Plains",
    price: "$8.00 / 1lb",
    image: productCorn,
    description:
      "Golden kernels cut from the cob within 2 hours of harvest, preserving natural sugars before they convert to starch. Each kernel bursts with summer sweetness. Perfect for soups, salads, salsas, or as a vibrant side dish.",
    specifications: {
      category: "Vegetables",
      seasonality: "Summer harvest, year-round availability",
      shelfLife: "18 months frozen at -18°C",
      packagingOptions: [
        "1lb retail bags",
        "10lb bulk",
        "Custom wholesale pallets",
      ],
    },
    nutritional: {
      calories: "86 per 100g",
      fiber: "2.4g per 100g",
      vitaminC: "6.8mg per 100g (11% DV)",
    },
  },
];

function normalizeId(id: string): string {
  return id.toLowerCase().trim();
}

export function getProducts(): Product[] {
  return products;
}

export function getProductById(id: string): Product | null {
  const normalized = normalizeId(id);
  return products.find((p) => p.id === normalized) ?? null;
}
