// hooks.ts
import { useState, useEffect } from "react";
import { products } from "@/lib/woocommerce/products";
import { Product, ProductFiltersParam } from "@/lib/woocommerce/types";

export function useProducts(params?: ProductFiltersParam) {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    products
      .list(params)
      .then(setData)
      .finally(() => setLoading(false));
  }, [JSON.stringify(params)]);

  return { products: data, loading };
}

export function useProduct(slug: string) {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    products
      .getBySlug(slug)
      .then((result) => setProduct(result[0] || null)) // getBySlug returns array
      .finally(() => setLoading(false));
  }, [slug]);

  return { product, loading };
}
