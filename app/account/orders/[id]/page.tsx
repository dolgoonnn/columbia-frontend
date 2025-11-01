"use client";

import { useRouter, useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Card, Spin, Descriptions, List } from "antd";
import { orders } from "@/lib/woocommerce/orders";
import { Order } from "@/lib/woocommerce/types";
import { useAtomValue } from "jotai";
import { userAtom } from "@/lib/woocommerce/auth";

export default function OrderDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const user = useAtomValue(userAtom);
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  const orderId = Number(params?.id);

  useEffect(() => {
    if (!user) return;
    if (!orderId) {
      router.push("/account/orders");
      return;
    }

    (async () => {
      try {
        setLoading(true);
        const o = await orders.get(orderId);

        // Security check: ensure the order belongs to this user
        if (o && o.billing) {
          const orderCustomerId = o.customer_id ?? 0;
          if (Number(user.id) !== Number(orderCustomerId)) {
            router.push("/account/orders");
            return;
          }
        }
        setOrder(o);
      } catch (err) {
        console.error("Failed to fetch order", err);
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, orderId]);
  if (!user) return null;

  if (loading)
    return (
      <div style={{ textAlign: "center", padding: 40 }}>
        <Spin />
      </div>
    );
  if (!order) return <div>Order not found</div>;

  return (
    <Card title={`Order #${order.id}`}>
      <Descriptions column={1} bordered>
        <Descriptions.Item label="Date">
          {new Date(order.date_created).toLocaleString()}
        </Descriptions.Item>
        <Descriptions.Item label="Status">{order.status}</Descriptions.Item>
        <Descriptions.Item label="Total">{order.total}</Descriptions.Item>
        <Descriptions.Item label="Billing">
          {order.billing?.first_name} {order.billing?.last_name}
          <br />
          {order.billing?.address_1} {order.billing?.city}{" "}
          {order.billing?.postcode}
        </Descriptions.Item>
        <Descriptions.Item label="Shipping">
          {order.shipping?.first_name} {order.shipping?.last_name}
          <br />
          {order.shipping?.address_1} {order.shipping?.city}{" "}
          {order.shipping?.postcode}
        </Descriptions.Item>
      </Descriptions>

      <h3 style={{ marginTop: 16 }}>Items</h3>
      <List
        dataSource={order.line_items}
        renderItem={(li) => (
          <List.Item>
            <List.Item.Meta
              title={li.name}
              description={`Qty: ${li.quantity} — Total: ${li.total ?? "—"}`}
            />
          </List.Item>
        )}
      />
    </Card>
  );
}
