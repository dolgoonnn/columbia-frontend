"use client";

import { Drawer, Button, InputNumber, Empty } from "antd";
import { DeleteOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import CartIcon from "@/assets/icons/cart.svg";
import '@ant-design/v5-patch-for-react-19';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

const CartDrawer = ({ open, onClose }: CartDrawerProps) => {
  const { cart, update, remove } = useCart();
  console.log(cart?.items);
  
  return (
    <Drawer
      title={
        <div className="custom-drawer-title">
          <p className="tt">Сагс</p>
          <p className="item-count">{cart?.items.length || 0} бараа</p>
        </div>
      }
      open={open}
      onClose={onClose}
      width={436}
      className="cart-drawer"
      footer={
        cart?.items.length ? (
          <div className="cart-footer">
            {cart.totals.total_price && (
              <div className="cart-total">
                <p className="txt">Нийт:</p>
                <p className="price">{parseInt(cart.totals.total_price).toLocaleString()} ₮</p>
              </div>
            )}
            <div className="btn-group">
              <Link href="/cart" onClick={onClose} className="btn">
                <CartIcon/>
                Сагс харах
              </Link>
              <Link href="/checkout" onClick={onClose} className="btn primary">
                Худалдан авах
              </Link>
            </div>
          </div>
        ) : null
      }
    >
      {!cart?.items.length ? (
        <Empty
          image={<ShoppingCartOutlined style={{ fontSize: 64 }} />}
          description="Сагс хоосон байна"
        />
      ) : (
        <div className="cart-items">
          {cart.items.map((item) => (
            <div key={item.key} className="cart-item">
              <div className="item-image">
                {item.images[0] && (
                  <Image
                    src={item.images[0].src}
                    width={80}
                    height={80}
                    alt={item.name}
                  />
                )}
              </div>
              <div className="item-details">
                <div className="name">
                  <h4>{item.name}</h4>
                  <div className="remove-btn" onClick={() => remove(item.key)}>
                    <DeleteOutlined />
                  </div>
                </div>
                <div className="variants">
                  {item.variation?.map((variant: any, index: number) => (
                    <p key={index}>
                      {variant.attribute}: {variant.value}
                    </p>
                  ))}
                </div>
                <div className="item-actions">
                  <div className="quantity-control">
                    <div onClick={() => update(item.key, Math.max(1, (item.quantity || 1) - 1))}className="btn minus">−</div>
                    <InputNumber
                      min={1}
                      value={item.quantity}
                      onChange={(val) => {
                        if (typeof val === "number" && val > 0) {
                          update(item.key, val);
                        }
                      }}
                      controls={false}
                      className="quantity"
                    />
                    <div onClick={() => update(item.key, (item.quantity || 1) + 1)} className="btn plus">+</div>
                  </div>
                  <p className="item-price">{item.totals.line_total ? parseInt(item.totals.line_total).toLocaleString() : 0}₮</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Drawer>
  );
};

export default CartDrawer;
