import { describe, it, expect } from "vitest";
import { getProductById } from "@/lib/products-data";

describe("Product Detail Route Loader", () => {
  describe("getProductById", () => {
    it("returns product for valid ID", () => {
      const product = getProductById("heritage-raspberries");
      expect(product).toBeDefined();
      expect(product?.id).toBe("heritage-raspberries");
      expect(product?.name).toBe("Heritage Raspberries");
    });

    it("returns null for invalid ID", () => {
      const product = getProductById("nonexistent-product");
      expect(product).toBeNull();
    });

    it("handles ID normalization (case-insensitive)", () => {
      const product = getProductById("HERITAGE-RASPBERRIES");
      expect(product).toBeDefined();
      expect(product?.id).toBe("heritage-raspberries");
    });

    it("handles ID with leading/trailing whitespace", () => {
      const product = getProductById("  heritage-raspberries  ");
      expect(product).toBeDefined();
      expect(product?.id).toBe("heritage-raspberries");
    });

    it("returns null for empty string", () => {
      const product = getProductById("");
      expect(product).toBeNull();
    });

    it("returns null for special characters", () => {
      const product = getProductById("../../../etc/passwd");
      expect(product).toBeNull();
    });

    it("returns null for SQL injection attempt", () => {
      const product = getProductById("1' OR '1'='1");
      expect(product).toBeNull();
    });
  });
});
