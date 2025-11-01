// hooks/useProductFilters.ts
import { useState, useEffect } from "react";
import { products } from "@/lib/woocommerce/products";
import { Category } from "@/lib/woocommerce/types";

export function useProductFilters() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [colors, setColors] = useState<any[]>([]);
  const [sizes, setSizes] = useState<any[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1200000 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const [categoriesData, attributesData] = await Promise.all([
          products.categories({ per_page: 100 }),
          products.attributes(),
        ]);

        setCategories(categoriesData);

        // Get color and size terms
        const colorAttr = attributesData.find(
          (attr) => attr.slug === "color" || attr.slug === "pa_color",
        );
        const sizeAttr = attributesData.find(
          (attr) => attr.slug === "size" || attr.slug === "pa_size",
        );

        if (colorAttr) {
          const colorTerms = await products.attributeTerms(colorAttr.id);
          setColors(colorTerms);
        }

        if (sizeAttr) {
          const sizeTerms = await products.attributeTerms(sizeAttr.id);
          setSizes(sizeTerms);
        }
      } catch (error) {
        console.error("Failed to load filters:", error);
      } finally {
        setLoading(false);
      }
    };

    loadFilters();
  }, []);

  return { categories, colors, sizes, priceRange, loading };
}
