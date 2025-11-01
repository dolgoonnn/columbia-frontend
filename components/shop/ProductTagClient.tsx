"use client";

import { useState } from "react";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import ProductCard from "@/components/shop/ProductCard";
import ProductFilters from "@/components/shop/ProductFilters";
import { Drawer, Select } from "antd";
import FilterIcon from "@/assets/icons/filter.svg";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg";
import { ProductFiltersParam } from "@/lib/woocommerce/types";

export default function ProductTagClient({ slug }: { slug: string }) {
  const [openFilter, setOpenFilter] = useState(false);

  const [filters, setFilters] = useState<ProductFiltersParam>({
    tag: slug,
    orderby: "date",
    order: "desc",
    per_page: 12,
  });

  const { products, loading } = useProducts(filters);
  const { add } = useCart();

  const handleFilterChange = (newFilters: Partial<ProductFiltersParam>) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Ачаалж байна...</div>
      </div>
    );
  }

  return (
    <div className="tc-container">
      <h1 className="main-title mb-4 capitalize">{slug}</h1>

      <div className="product-filter">
        <div className="filter-left">
          <div className="filter-btn" onClick={() => setOpenFilter(true)}>
            <FilterIcon />
            <p>Шүүлтүүр</p>
          </div>
        </div>
        <div className="filter-right">
          <p className="total-count">
            Нийт <strong>{products.length}</strong> бараа
          </p>
          <Select
            defaultValue={filters.orderby}
            onChange={(value) => handleFilterChange({ orderby: value })}
            suffixIcon={<ChevronDownIcon />}
            options={[
              { value: "date", label: "Шинэ эхэлж" },
              { value: "popularity", label: "Алдартай" },
              { value: "price", label: "Үнэ: Багаас их" },
            ]}
          />
        </div>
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

      {products.length === 0 && (
        <div className="text-center text-gray-500 py-12">
          Бүтээгдэхүүн олдсонгүй
        </div>
      )}

      <Drawer
        onClose={() => setOpenFilter(false)}
        open={openFilter}
        width={320}
        placement="left"
      >
        <ProductFilters filters={filters} onChange={handleFilterChange} />
      </Drawer>
    </div>
  );
}
