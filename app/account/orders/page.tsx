"use client";

import { useEffect, useState } from "react";
import { List, Card, Spin, Pagination, Empty } from "antd";
import { useAtomValue } from "jotai";
import { userAtom } from "@/lib/woocommerce/auth";
import { orders } from "@/lib/woocommerce/orders";
import Link from "next/link";
import { Order } from "@/lib/woocommerce/types";

export default function OrdersPage() {
  const user = useAtomValue(userAtom);
  const [data, setData] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [perPage] = useState(8);
  const [totalItems, setTotalItems] = useState<number | null>(null);

  useEffect(() => {
    if (!user) return;
    fetchOrders(page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, page]);

  const fetchOrders = async (p = 1) => {
    setLoading(true);
    try {
      // Note: WooCommerce returns total pages/count in headers. Your proxy currently
      // doesn't forward those to the client except "Nonce" and "X-WC-Session".
      // If you want total count you can return `x-wp-total` and `x-wp-totalpages` from the proxy.
      const res = await orders.list(user!.id, p, perPage);
      setData(res);
      // If you add header forwarding, parse response headers for total and setTotalItems
    } catch (err) {
      console.error("Failed to fetch orders", err);
      setData([]);
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <>
      <h2 style={{ marginBottom: 16 }}>Your Orders</h2>

      {loading ? (
        <div style={{ textAlign: "center", padding: 40 }}>
          <Spin />
        </div>
      ) : data.length === 0 ? (
        <Empty description="No orders found" />
      ) : (
        <>
          <List
            grid={{ gutter: 16, column: 2 }}
            dataSource={data}
            renderItem={(item) => (
              <List.Item>
                <Card
                  title={`#${item.id} — ${item.status}`}
                  extra={<Link href={`/account/orders/${item.id}`}>View</Link>}
                >
                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(item.date_created).toLocaleString()}
                  </p>
                  <p>
                    <strong>Total:</strong> {item.total}
                  </p>
                  <p>
                    <strong>Items:</strong>{" "}
                    {item.line_items.map((li) => li.name).join(", ")}
                  </p>
                  <p>
                    <strong>Shipping:</strong>{" "}
                    {item.shipping?.first_name || "—"}
                  </p>
                </Card>
              </List.Item>
            )}
          />

          <div style={{ textAlign: "center", marginTop: 16 }}>
            <Pagination
              current={page}
              pageSize={perPage}
              onChange={(p) => setPage(p)}
              // If you get X-WP-Total from proxy, pass total={totalItems || undefined}
            />
          </div>
        </>
      )}
    </>
  );
}
