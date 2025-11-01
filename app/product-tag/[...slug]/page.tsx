//app/product-tag/[...slug]/page.tsx

import ProductList from "@/components/shop/ProductList";

export default async function TagPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <div className="tc-container py-8">
      <h1 className="text-2xl font-bold mb-6">Tag: {slug}</h1>
      <ProductList tag={slug} />
    </div>
  );
}
