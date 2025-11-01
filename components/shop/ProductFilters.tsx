"use client";

import { useState } from "react";
import { useProductFilters } from "@/hooks/useProductFilters";

interface Props {
  filters: any;
  onChange: (filters: any, categorySlug?: string) => void;
}

interface CategoryTree {
  id: number;
  name: string;
  slug: string;
  parent: number;
  count: number;
  children: CategoryTree[];
}

export default function ProductFilters({ filters, onChange }: Props) {
  const { categories, colors, sizes, priceRange, loading } =
    useProductFilters();

  const [showAllCategories, setShowAllCategories] = useState(false);
  const [currentPriceRange, setCurrentPriceRange] = useState([0, 1200000]);
  const [selectedColors, setSelectedColors] = useState<number[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<number[]>([]);

  if (loading)
    return <div className="animate-pulse">Шүүлтүүр ачаалж байна...</div>;

  const buildCategoryTree = (
    categories: any[],
    parentId = 0,
  ): CategoryTree[] => {
    return categories
      .filter((cat) => cat.parent === parentId)
      .map((cat) => ({
        ...cat,
        children: buildCategoryTree(categories, cat.id),
      }));
  };

  const categoryTree = buildCategoryTree(categories);
  const visibleCategories = showAllCategories
    ? categoryTree
    : categoryTree.slice(0, 5);

  const handleCategoryChange = (category: any) => {
    // Pass category slug to navigate to category page
    onChange(
      {
        ...filters,
        category: filters.category === category.id ? undefined : category.id,
      },
      filters.category === category.id ? undefined : category.slug,
    );
  };

  const renderCategory = (cat: any, level = 0) => (
    <div key={cat.id}>
      <label
        className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-1 rounded"
        style={{ paddingLeft: `${level * 16}px` }}
      >
        <div className="flex items-center">
          <input
            type="checkbox"
            checked={filters.category === cat.id}
            onChange={() => handleCategoryChange(cat)}
            className="mr-2"
          />
          <span className="text-sm">{cat.name}</span>
        </div>
        <span className="text-xs bg-gray-200 px-2 py-1 rounded">
          {cat.count}
        </span>
      </label>
      {cat.children?.map((child: any) => renderCategory(child, level + 1))}
    </div>
  );

  const handleColorChange = (colorId: number) => {
    const newColors = selectedColors.includes(colorId)
      ? selectedColors.filter((id) => id !== colorId)
      : [...selectedColors, colorId];

    setSelectedColors(newColors);
    onChange({
      ...filters,
      attributes: {
        ...filters.attributes,
        color: newColors.length > 0 ? newColors : undefined,
      },
    });
  };

  const handleSizeChange = (sizeId: number) => {
    const newSizes = selectedSizes.includes(sizeId)
      ? selectedSizes.filter((id) => id !== sizeId)
      : [...selectedSizes, sizeId];

    setSelectedSizes(newSizes);
    onChange({
      ...filters,
      attributes: {
        ...filters.attributes,
        size: newSizes.length > 0 ? newSizes : undefined,
      },
    });
  };

  return (
    <div className="space-y-6 p-4 bg-white">
      <h2 className="text-xl font-bold">ШҮҮЛТҮҮР</h2>

      {/* Categories */}
      <div>
        <h3 className="font-semibold mb-3">АНГИЛАЛ</h3>
        <div className="space-y-1">
          {visibleCategories.map((cat) => renderCategory(cat))}
          {categoryTree.length > 5 && (
            <button
              onClick={() => setShowAllCategories(!showAllCategories)}
              className="text-sm text-blue-600 hover:underline mt-2"
            >
              {showAllCategories
                ? "Хураах"
                : `+${categoryTree.length - 5} more`}
            </button>
          )}
        </div>
      </div>

      {/* Status */}
      <div>
        <h3 className="font-semibold mb-3">ТӨЛӨВ</h3>
        <div className="flex gap-2">
          <button
            onClick={() =>
              onChange({ ...filters, featured: !filters.featured })
            }
            className={`px-4 py-2 border rounded ${filters.featured ? "bg-black text-white" : "hover:border-black"}`}
          >
            Bestseller
          </button>
          <button
            onClick={() => onChange({ ...filters, orderby: "date" })}
            className={`px-4 py-2 border rounded ${filters.orderby === "date" ? "bg-black text-white" : "hover:border-black"}`}
          >
            New
          </button>
        </div>
      </div>

      {/* Price */}
      <div>
        <h3 className="font-semibold mb-3">ҮНЭ</h3>
        <div className="space-y-4">
          <div className="relative h-8">
            <input
              type="range"
              min={0}
              max={1200000}
              step={10000}
              value={currentPriceRange[0]}
              onChange={(e) =>
                setCurrentPriceRange([+e.target.value, currentPriceRange[1]])
              }
              className="absolute w-full"
            />
            <input
              type="range"
              min={0}
              max={1200000}
              step={10000}
              value={currentPriceRange[1]}
              onChange={(e) =>
                setCurrentPriceRange([currentPriceRange[0], +e.target.value])
              }
              className="absolute w-full"
            />
          </div>
          <div className="text-sm">
            Үнэ: {currentPriceRange[0].toLocaleString()} ₮ —{" "}
            {currentPriceRange[1].toLocaleString()} ₮
          </div>
          <button
            onClick={() =>
              onChange({
                ...filters,
                min_price: currentPriceRange[0],
                max_price: currentPriceRange[1],
              })
            }
            className="w-full py-2 bg-blue-600 text-white rounded"
          >
            ШҮҮЛТҮҮР
          </button>
        </div>
      </div>

      {/* Colors & Sizes - same as before */}
      {colors.length > 0 && (
        <div>
          <h3 className="font-semibold mb-3">ӨНГӨ</h3>
          <div className="grid grid-cols-7 gap-2">
            {colors.map((color) => (
              <button
                key={color.id}
                onClick={() => handleColorChange(color.id)}
                className={`w-10 h-10 rounded-full border-2 ${selectedColors.includes(color.id) ? "border-black" : "border-gray-300"}`}
                style={{ backgroundColor: color.slug }}
                title={color.name}
              />
            ))}
          </div>
        </div>
      )}

      {sizes.length > 0 && (
        <div>
          <h3 className="font-semibold mb-3">ХЭМЖЭЭ</h3>
          <div className="space-y-2">
            {sizes.map((size) => (
              <label
                key={size.id}
                className="flex items-center justify-between cursor-pointer hover:bg-gray-50 p-2 rounded"
              >
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={selectedSizes.includes(size.id)}
                    onChange={() => handleSizeChange(size.id)}
                    className="mr-2"
                  />
                  <span>{size.name}</span>
                </div>
                <span className="text-xs bg-black text-white px-2 py-1 rounded">
                  {size.count || 0}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => {
          setSelectedColors([]);
          setSelectedSizes([]);
          onChange(
            {
              category: undefined,
              min_price: undefined,
              max_price: undefined,
              attributes: undefined,
            },
            undefined,
          );
        }}
        className="w-full py-2 border rounded hover:bg-gray-50"
      >
        Бүх шүүлтүүрийг арилгах
      </button>
    </div>
  );
}
