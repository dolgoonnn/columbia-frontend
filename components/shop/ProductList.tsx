"use client";

import { useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useProducts } from "@/hooks/useProducts";
import { useCart } from "@/hooks/useCart";
import ProductCard from "@/components/shop/ProductCard";
import ProductFilters from "@/components/shop/ProductFilters";
import { Drawer, Select } from "antd";
import ChevronDownIcon from "@/assets/icons/chevron-down.svg";
import FilterIcon from "@/assets/icons/filter.svg";

interface ProductListProps {
  category?: string | string[];
  tag?: string | string[];
}

export default function ProductList({ category, tag }: ProductListProps) {
  const [openFilter, setOpenFilter] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  const categorySlug = category?.[category.length - 1] || "";
  const tagSlug = Array.isArray(tag) ? tag.join("/") : tag;

  const filters = {
    category: categorySlug || searchParams.get("category") || undefined,
    tag: tagSlug || searchParams.get("tag") || undefined,
    search: searchParams.get("search") || undefined,
    min_price: searchParams.get("min_price")
      ? parseInt(searchParams.get("min_price")!)
      : undefined,
    max_price: searchParams.get("max_price")
      ? parseInt(searchParams.get("max_price")!)
      : undefined,
    orderby:
      (searchParams.get("orderby") as "date" | "price" | "popularity") ||
      "date",
    order: (searchParams.get("order") as "asc" | "desc") || "desc",
    per_page: 12,
    attributes: searchParams.get("attributes")
      ? JSON.parse(searchParams.get("attributes")!)
      : undefined,
  };

  const { products, loading } = useProducts(filters);
  const { add } = useCart();

  const handleFilterChange = (
    newFilters: Partial<typeof filters>,
    categorySlug?: string,
  ) => {
    const params = new URLSearchParams();

    // Build query params (excluding category)
    Object.entries(newFilters).forEach(([key, value]) => {
      if (value && key !== "category") {
        if (key === "attributes") {
          params.set(key, JSON.stringify(value));
        } else {
          params.set(key, String(value));
        }
      }
    });

    const queryString = params.toString();

    // If category changed, navigate to category page
    if (categorySlug) {
      router.push(
        `/product-category/${categorySlug}${queryString ? `?${queryString}` : ""}`,
      );
    } else {
      // Stay on current page, just update query params
      const currentPath = window.location.pathname;
      router.push(`${currentPath}${queryString ? `?${queryString}` : ""}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Ачаалж байна...</div>
      </div>
    );
  }

  return (
    <>
      {filters.search && (
        <div className="mb-4 text-gray-600">
          Хайлтын үр дүн: &quot;<strong>{filters.search}</strong>&quot;
        </div>
      )}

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
            onChange={(value) =>
              handleFilterChange({ ...filters, orderby: value })
            }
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
            onAddToCart={() => {
              add(product.id, 1, product.variations[0]);
            }}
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
    </>
  );
}
