import { api } from "./api";
import {
  Order,
  CheckoutData,
  PaymentGateway,
  ShippingMethod,
  ShippingAddress,
  ShippingRate,
} from "./types";

export const checkout = {
  create: (data: CheckoutData) => api.post<Order>("/checkout", data),

  getPaymentMethods: () => api.get<PaymentGateway[]>("/payment_gateways"),

  getShippingMethods: () => api.get<ShippingMethod[]>("/shipping_methods"),

  calculateShipping: (address: ShippingAddress) =>
    api.post<ShippingRate[]>("/cart/calculate-shipping", address),
};
