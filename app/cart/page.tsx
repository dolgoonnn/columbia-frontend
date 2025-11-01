"use client";

import { useCart } from "@/hooks/useCart";
import { DeleteOutlined, ShoppingCartOutlined } from "@ant-design/icons";
import { Button, Empty, InputNumber } from "antd";
import React from "react";
import Image from "next/image";

export default function CartPage() {
  const { cart, update, remove } = useCart();

  return (
    <div>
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
                <h4>{item.name}</h4>
                <p className="item-price">{item.prices.price}</p>
                <div className="item-actions">
                  <InputNumber
                    min={1}
                    value={item.quantity}
                    onChange={(val) => update(item.key, val || 1)}
                    size="small"
                  />
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    onClick={() => remove(item.key)}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
