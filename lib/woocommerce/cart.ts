import { atom } from "jotai";
import { api } from "./api";
import { Cart } from "./types";

// Nonce atom
export const nonceAtom = atom<string | null>(null);

export const cart = {
  get: () => api.get<Cart>("/cart"),

  add: (productId: number, quantity = 1, variationId?: number) =>
    api.post<Cart>("/cart/add-item", {
      id: variationId || productId,
      quantity,
      // variation: attributes || []
    }),

  update: (key: string, quantity: number) =>
    api.post<Cart>("/cart/update-item", { key, quantity }),

  remove: (key: string) => api.post<Cart>("/cart/remove-item", { key }),

  clear: () => api.post<Cart>("/cart/clear", {}),

  applyCoupon: (code: string) => api.post<Cart>("/cart/apply-coupon", { code }),

  removeCoupon: (code: string) =>
    api.post<Cart>("/cart/remove-coupon", { code }),

  //todo dg: implement update customer
  // updateCustomer: (data: {
  //   billing_address?: any
  //   shipping_address?: any
  // }) => api.post<Cart>('/cart/update-customer', data)
};
