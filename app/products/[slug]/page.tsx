"use client";

import { useProduct } from "@/hooks/useProducts";
import { useParams } from "next/navigation";
import React from "react";

export default function Page() {
  const params = useParams();
  const { product, loading } = useProduct(params.slug as string);

  if (loading) return <div>Loading...</div>;
  if (!product) return <div>Not found</div>;

  return <div>{product.name}</div>;
}
