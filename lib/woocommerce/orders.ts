// lib/woocommerce/orders.ts
import { api } from "./api";
import { Order } from "./types";

export const orders = {
  list: (customerId: number, page = 1, perPage = 10, status?: string) =>
    api.get<Order[]>(
      `/orders?customer=${customerId}&page=${page}&per_page=${perPage}&orderby=date&order=desc${
        status ? `&status=${encodeURIComponent(status)}` : ""
      }`,
    ),

  get: (orderId: number) => api.get<Order>(`/orders/${orderId}`),
};
