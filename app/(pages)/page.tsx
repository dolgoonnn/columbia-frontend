'use client';

import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';

import ChevronRightIcon from '@/assets/icons/chevron-right.svg';
import { guideData, lookData } from "./exampleData";

const HomePage = () => {
  return (
    <div className="home-page">
      
      <div className="cover-section">
        <div className="announcement-top">
          <h5 className="title">UP TO 50% OFF</h5>
          <Link href="#" className="link-btn">Дэлгэрэнгүй</Link>
        </div>
        <div className="cover">
          <Image
            src="/images/cover2.jpg"
            alt="Columbia"
            width={2276}
            height={1280}
            quality={100}
          />
          <div className="cover-content">
            <p className="desc">Discover the best products curated just for you.</p>
            <Link href="/products" className="link-btn">Дэлгэрэнгүй</Link>
          </div>
        </div>
        <div className="announcement-full">
          <p className="title">Members get 15% off first online purchase. Join For Free</p>
        </div>
      </div>

      <div className="tc-container">
        <div className="features-section">
          <div className="category-list">
            <div className="category-item">
              <Link href="#">Эрэгтэй</Link>
            </div>
            <div className="category-item">
              <Link href="#">Эмэгтэй</Link>
            </div>
            <div className="category-item">
              <Link href="#">Хүүхдийн</Link>
            </div>
            <div className="category-item">
              <Link href="#">Гутал</Link>
            </div>
            <div className="category-item">
              <Link href="#">Аяны хэрэгсэл</Link>
            </div>
            <div className="category-item">
              <Link href="#">Ажлын хувцас</Link>
            </div>
          </div>
          <h6 className="main-title mb-2.5">Features</h6>
          <div className="banner-card mb-8">
            <Image
              src="/images/banner.jpg"
              alt="Feature 1"
              width={2276}
              height={1280}
              quality={90}
            />
            <div className="banner-content">
              <p className="desc">Байгаль хатуу зангаа үзүүлэх өдрүүдэд танд зориулан бүтээгдсэн.</p>
              <Link href="#" className="link-btn">Дэлгэрэнгүй</Link>
            </div>
          </div>
          <h6 className="main-title mb-8">Features</h6>
          <div className="banner-list">
            <Swiper
              spaceBetween={32}
              slidesPerView={3}
              loop
              autoplay
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <SwiperSlide key={n}>
                  <div className="banner-item">
                    <div className="img">
                      <Image
                        src="/images/banner-item.png"
                        alt="Feature 2"
                        width={442}
                        height={528}
                        quality={90}
                      />
                    </div>
                    <div className="banner-detail">
                      <h6 className="title">Сургуульдаа бэлтгэцгээе</h6>
                      <p className="desc">Шинэ улирлыг гайхалтай болон өдөр тутмын адал явдалд зориулсан манай хамгийн сүүлийн үеийн тоног хэрэгслүүдтэй угтаарай.</p>
                      <Link href="#" className="link-btn dark">Дэлгэрэнгүй</Link>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>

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
          <p className="desc">Байгаль хатуу зангаа үзүүлэх өдрүүдэд танд зориулан бүтээгдсэн.</p>
          <Link href="#" className="link-btn">Дэлгэрэнгүй</Link>
        </div>
      </div>

      <div className="tc-container">
        
        <div className="new-products">
          <div className="product-item">
            
          </div>
        </div>

        <div className="looking-more mb-12">
          <h3 className="main-title text-center mb-4">Looking For More?</h3>
          <div className="list">
            {lookData.map((item: any, index: number) => (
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
                  <div className="icon"><ChevronRightIcon/></div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="guide">
          <h3 className="main-title mb-4">Гадаа үйл ажиллагааны гарын авлага</h3>
          <div className="list">
            {guideData.map((item: any, index: number) => (
              <div className="item" key={index}>
                <div className="img">
                  <Link href="#">
                    <Image
                      src={item.img}
                      alt={item.title}
                      width={768}
                      height={390}
                      quality={90}
                    />
                  </Link>
                </div>
                <div className="detail">
                  <Link href="#"><h4 className="title">{item.title}</h4></Link>
                  <div className="desc">{item.desc}</div>
                  <Link href="#" className="link-btn dark">Дэлгэрэнгүй</Link>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
      
      <div className="full-banner">
        <Image
          src="/images/full-banner2.png"
          alt="Full Banner"
          width={1920}
          height={754}
          quality={80}
          className="banner-img"
        />
        <div className="banner-content">
          <Image
            src="/logo.svg"
            alt="Columbia"
            width={110}
            height={20}
            className="banner-logo"
          />
          <h3 className="title">Not a member? Let’s fix that.</h3>
          <p className="text">Free shipping. 15% off your first order. Point & rewards. Members get all that and more when they join Greater Rewards.</p>
          <Link href="#" className="link-btn">Дэлгэрэнгүй</Link>
        </div>
      </div>
      <div className="announcement-full">
        <p className="title">Members get 15% off first online purchase. Join For Free</p>
      </div>
    </div>
  );
}

export default HomePage; 