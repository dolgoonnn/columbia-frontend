"use client";

import { useAtomValue } from "jotai";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, Drawer, Input } from "antd";
import { MenuOutlined, SearchOutlined } from "@ant-design/icons";
import { useEffect, useRef, useState } from "react";
import CartDrawer from "./drawer/CartDrawer";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { userAtom } from "@/lib/woocommerce/auth";
import { products } from "@/lib/woocommerce/products";
import { Product } from "@/lib/woocommerce/types";

import CartIcon from "@/assets/icons/cart.svg";
import UserIcon from "@/assets/icons/user.svg";
import { useCart } from "@/hooks/useCart";

interface MegaMenuItem {
  title: string;
  url: string;
  children?: MegaMenuItem[];
}

interface MegaMenuContent {
  id: string | number;
  slug: string;
  content: MegaMenuItem[];
}

const Header = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const searchTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [megaMenuContent, setMegaMenuContent] = useState<MegaMenuContent[]>([]);
  const { cart } = useCart();
  const user = useAtomValue(userAtom);

  const isActive = (path: string) => {
    if (path === pathname) return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const fetchSearchResults = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setSearchOpen(false);
      return;
    }

    setSearchLoading(true);
    try {
      const results = await products.list({
        search: query,
        per_page: 6,
      });
      setSearchResults(results);
      setSearchOpen(true);
    } catch (error) {
      console.error("Search failed:", error);
      setSearchResults([]);
    } finally {
      setSearchLoading(false);
    }
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);

    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }

    searchTimeoutRef.current = setTimeout(() => {
      fetchSearchResults(value);
    }, 300);
  };

  const handleSearch = (value: string) => {
    if (value.trim()) {
      setSearchOpen(false);
      router.push(`/products?search=${encodeURIComponent(value.trim())}`);
    }
  };

  const handleProductClick = (productSlug: string) => {
    setSearchOpen(false);
    setSearchQuery("");
    router.push(`/products/${productSlug}`);
  };

  const handleMouseEnter = (menuId: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setActiveMenu(menuId);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  const handleDropdownEnter = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleDropdownLeave = () => {
    setActiveMenu(null);
  };

    const fetchMegaMenuData = async () => {
      try {
        const response = await axios.get<MegaMenuContent[]>(
          `https://columbia.dreamon.mn/wp-json/custom/v1/mega-menus`,
        );
        if (response.status === 200) {
          setMegaMenuContent(response.data);
        }
      } catch (error) {
        console.error("Failed to fetch mega menu data:", error);
      }
    };

    useEffect(() => {
        fetchMegaMenuData();
    }, []);

    useEffect(() => {
    if (cart?.items_count && cart.items_count > 0) {
        setCartOpen(true);
    }
    }, [cart?.items_count]);

  return (
    <>
      <header>
        <div className="main-header">
          <div className="header-left">
            <div className="logo">
              <Link href="/">
                <Image src="/logo.svg" alt="Logo" width={110} height={20} />
              </Link>
            </div>
            <ul className="menu">
              <li
                className={`menu-item ${isActive("/mega-menu-3-2") ? "active" : ""} ${activeMenu === "mega-menu-3-2" ? "menu-open" : ""}`}
                onMouseEnter={() => handleMouseEnter("mega-menu-3-2")}
                onMouseLeave={handleMouseLeave}
              >
                <Link href="#">Эрэгтэй</Link>
              </li>
              <li
                className={`menu-item ${isActive("/emegtei-mega-menu") ? "active" : ""} ${activeMenu === "emegtei-mega-menu" ? "menu-open" : ""}`}
                onMouseEnter={() => handleMouseEnter("emegtei-mega-menu")}
                onMouseLeave={handleMouseLeave}
              >
                <Link href="#">Эмэгтэй</Link>
              </li>
              <li
                className={`menu-item ${isActive("/mega-menu-3") ? "active" : ""} ${activeMenu === "mega-menu-3" ? "menu-open" : ""}`}
                onMouseEnter={() => handleMouseEnter("mega-menu-3")}
                onMouseLeave={handleMouseLeave}
              >
                <Link href="#">Хүүхдийн</Link>
              </li>
              <li className={`menu-item ${isActive("/manga") ? "active" : ""}`}>
                <Link href="#">Цүнх, бусад</Link>
              </li>
              <li
                className={`menu-item ${isActive("/products") ? "active" : ""}`}
              >
                <Link href="/products">Бүтээгдэхүүн</Link>
              </li>
              <li
                className={`menu-item ${isActive("/api-test") ? "active" : ""}`}
              >
                <Link href="/api-test">API Тест</Link>
              </li>
            </ul>
          </div>
          <div className="header-right">
            <div className="search-head" style={{ position: "relative" }}>
              <Input
                className="search-input"
                placeholder="Бараа хайх..."
                prefix={<SearchOutlined style={{ fontSize: "20px" }} />}
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onPressEnter={(e) => handleSearch(e.currentTarget.value)}
                onFocus={() => searchQuery && setSearchOpen(true)}
                onBlur={() => setTimeout(() => setSearchOpen(false), 200)}
                allowClear
                onClear={() => {
                  setSearchResults([]);
                  setSearchOpen(false);
                }}
              />

              {searchOpen && (searchResults.length > 0 || searchLoading) && (
                <div className="search-dropdown">
                  {searchLoading ? (
                    <div className="search-loading">Хайж байна...</div>
                  ) : (
                    <>
                      {searchResults.map((product) => (
                        <div
                          key={product.id}
                          className="search-item"
                          onClick={() => handleProductClick(product.slug)}
                        >
                          <Image
                            src={product.images[0]?.src || "/placeholder.png"}
                            alt={product.name}
                            width={60}
                            height={60}
                            className="search-item-image"
                          />
                          <div className="search-item-info">
                            <p className="search-item-name">{product.name}</p>
                            <div className="search-item-price">
                              {product.sale_price ? (
                                <>
                                  <span className="price-sale">
                                    ${product.sale_price}
                                  </span>
                                  <span className="price-regular">
                                    ${product.price}
                                  </span>
                                </>
                              ) : (
                                <span className="price-regular">
                                  ${product.price}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                      <div
                        className="search-view-all"
                        onClick={() => handleSearch(searchQuery)}
                      >
                        Бүх үр дүнг харах →
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
            <button onClick={() => setCartOpen(true)} className="cart-btn">
                <CartIcon />
                Сагс {cart?.items.length || 0}
            </button>
            <div className="auth-header desktop">
              {!user ? (
                <Link href="/login" className="h-btn active">
                    <UserIcon/> Нэвтрэх
                </Link>
              ) : (
                <Link href="/account/profile">
                  <div className="header-avatar">{user.username}</div>
                </Link>
              )}
            </div>
            <div className="auth-header mobile">
              <button onClick={() => setMenu(true)}>
                <Avatar size={38} icon={<MenuOutlined />} />
              </button>
            </div>
          </div>
        </div>
        <div className="sub-header">
          <Link href="#">Шинэ & Трэнд</Link>
          <Link href="#">Хямдрал</Link>
          <Link href="#">Хэрэглээний төрлөөр</Link>
          <Link href="#">Технологи, бусад</Link>
          <Link href="#">Columbia Hike Society</Link>
        </div>
      </header>
      <AnimatePresence>
        {activeMenu && megaMenuContent.length > 0 && (
          <motion.div
            key={activeMenu}
            className="mega-menu-dropdown"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            <div
              className="mega-menu-content"
              onMouseEnter={handleDropdownEnter}
              onMouseLeave={handleDropdownLeave}
              data-menu-type={activeMenu}
            >
              {megaMenuContent
                .filter((menu) => menu.slug === activeMenu)
                .map((menu) => (
                  <div key={menu.id} className="mega-menu-columns">
                    {menu.content.map((category, idx) => (
                      <div
                        key={idx}
                        className="mega-menu-column"
                        style={{ animationDelay: `${idx * 0.1}s` }}
                      >
                        <Link href={category.url}>
                          <h3 className="mega-menu-title">{category.title}</h3>
                        </Link>
                        {category.children && category.children.length > 0 && (
                          <ul className="mega-menu-list">
                            {category.children.map((item, itemIdx) => (
                              <li
                                key={itemIdx}
                                style={{
                                  animationDelay: `${idx * 0.1 + itemIdx * 0.05}s`,
                                }}
                              >
                                <Link href={item.url}>{item.title}</Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Drawer onClose={() => setMenu(false)} open={menu} width={320}>
        <div className="mobile-drawer">
          <p className="menu-title">Үндсэн цэс</p>
          <ul className="menu-list mb-6">
            
          </ul>
          {!user ? (
            <>
              <p className="menu-title">Хэрэглэгчийн цэс</p>
              <ul className="menu-list">
                <li
                  className={`menu-item ${isActive("/login") ? "active" : ""}`}
                >
                  <Link href="/login" onClick={() => setMenu(false)}>
                    Нэвтрэх
                  </Link>
                </li>
                <li
                  className={`menu-item ${isActive("/register") ? "active" : ""}`}
                >
                  <Link href="/register" onClick={() => setMenu(false)}>
                    Бүртгүүлэх
                  </Link>
                </li>
              </ul>
            </>
          ) : (
            <>
              <p className="menu-title">Хэрэглэгчийн цэс</p>
              <ul className="menu-list">
                
              </ul>
            </>
          )}
        </div>
      </Drawer>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Header;
