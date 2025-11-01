"use client";

import { use, useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import ProductCard from "@/components/shop/ProductCard";
import ProductFilters from "@/components/shop/ProductFilters";
import { Drawer, Select } from "antd";
import { ProductFiltersParam } from "@/lib/woocommerce/types";

export default function ProductCategoryClient({ slug }: { slug: string[] }) {
  const [openFilter, setOpenFilter] = useState(false);

  const categorySlug = slug?.[slug.length - 1] || "";
  console.log("slug", slug);

  const [filters, setFilters] = useState<ProductFiltersParam>({
    category: categorySlug,
    orderby: "date",
    order: "desc",
    per_page: 12,
  });

  const { products, loading } = useProducts(filters);
  const { add } = useCart();

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        Ачаалж байна...
      </div>
    );

  return (
    <div className="tc-container">
      <h1 className="main-title mb-4">{categorySlug}</h1>

      <div className="product-filter">
        {/* Same filter UI as your current page */}
      </div>

      <div className="product-list">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={() => add(product.id, 1, product.variations[0])}
          />
        ))}
      </div>

      <Drawer
        onClose={() => setOpenFilter(false)}
        open={openFilter}
        width={320}
      >
        <ProductFilters filters={filters} onChange={handleFilterChange} />
      </Drawer>
    </div>
  );
}
