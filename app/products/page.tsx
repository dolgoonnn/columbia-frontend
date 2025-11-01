"use client";

import Image from "next/image";
import Link from "next/link";
import { lookData } from "../(pages)/exampleData";
import ChevronRightIcon from "@/assets/icons/chevron-right.svg";
import ProductList from "@/components/shop/ProductList";
import { Suspense } from "react";

export default function ProductsPage() {
  //todo dg: product variation support
  //todo dg: lookdata filter support

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <div className="product-page">
        <div className="full-banner mb-8">
          <Image
            src="/images/full-banner.png"
            alt="Full Banner"
            width={1920}
            height={754}
            quality={80}
            className="banner-img"
          />
          <div className="banner-content">
            <p className="desc">
              Байгаль хатуу зангаа үзүүлэх өдрүүдэд танд зориулан бүтээгдсэн.
            </p>
            <Link href="#" className="link-btn">
              Дэлгэрэнгүй
            </Link>
          </div>
        </div>

        <div className="tc-container">
          <div className="looking-more mb-8">
            <h3 className="main-title mb-4">Эрэгтэй</h3>
            <div className="list">
              {lookData.map((item, index: number) => (
                <Link href="#" className="link-item" key={index}>
                  <div className="img">
                    <Image
                      src={item.img}
                      alt={item.title}
                      width={300}
                      height={375}
                      quality={90}
                    />
                  </div>
                  <div className="title">
                    <p>{item.title}</p>
                    <div className="icon">
                      <ChevronRightIcon />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <ProductList />
        </div>
      </div>
    </Suspense>
  );
}
