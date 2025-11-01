//app/product-category/[...slug]/page.tsx
import ProductCategoryClient from "@/components/shop/ProductCategoryClient";
import ProductList from "@/components/shop/ProductList";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const resolvedParams = await params;

  console.log("resolved slug:", resolvedParams.slug);

  return (
    <div className="product-page">
      <div className="tc-container py-8 ">
        <h1 className="text-2xl font-bold mb-6">
          Category: {resolvedParams.slug}
        </h1>
        <ProductList category={resolvedParams.slug} />
      </div>
    </div>
  );
}
