import { useState } from "react";
import { checkout } from "@/lib/woocommerce/checkout";
import { CheckoutData, Order } from "@/lib/woocommerce/types";
import { userAtom } from "@/lib/woocommerce/auth";
import { useAtomValue } from "jotai";

interface CheckoutState {
  billing: CheckoutData["billing_address"];
  shipping: CheckoutData["shipping_address"];
  paymentMethod: string;
  customerNote: string;
}

export function useCheckout() {
  const [loading, setLoading] = useState(false);
  const user = useAtomValue(userAtom);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<Order | null>(null);

  const [formData, setFormData] = useState<CheckoutState>({
    billing: {
      first_name: "",
      last_name: "",
      address_1: "",
      address_2: "",
      city: "",
      state: "",
      postcode: "",
      country: "MN",
      email: "",
      phone: "",
    },
    shipping: {
      first_name: "",
      last_name: "",
      address_1: "",
      address_2: "",
      city: "",
      state: "",
      postcode: "",
      country: "MN",
      email: "",
      phone: "",
    },
    paymentMethod: "cod",
    customerNote: "",
  });

  const updateBilling = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      billing: { ...prev.billing, [field]: value },
    }));
  };

  const updateShipping = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      shipping: { ...prev.shipping, [field]: value },
    }));
  };

  const setPaymentMethod = (method: string) => {
    setFormData((prev) => ({ ...prev, paymentMethod: method }));
  };

  const setNote = (note: string) => {
    setFormData((prev) => ({ ...prev, customerNote: note }));
  };

  const validate = (): boolean => {
    const { billing, shipping } = formData;

    // Customer info validation
    if (
      !billing.first_name ||
      !billing.last_name ||
      !billing.email ||
      !billing.phone
    ) {
      setError("Захиалагчийн мэдээллийг бүрэн бөглөнө үү");
      return false;
    }

    // Delivery address validation
    if (!shipping.city || !shipping.state || !shipping.address_1) {
      setError("Хүргэлтийн хаягийг бүрэн бөглөнө үү");
      return false;
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(billing.email)) {
      setError("И-мэйл хаяг буруу байна");
      return false;
    }

    setError(null);
    return true;
  };

  const submit = async () => {
    if (!validate()) return;

    setLoading(true);
    setError(null);

    try {
      // Merge shipping address into billing for WooCommerce
      const billingWithAddress = {
        ...formData.billing,
        address_1: formData.shipping.address_1,
        city: formData.shipping.city,
        state: formData.shipping.state,
      };

      const checkoutData: CheckoutData = {
        payment_method: formData.paymentMethod,
        billing_address: billingWithAddress,
        shipping_address: formData.shipping,
        customer_note: formData.customerNote,
        ...(user?.id && { customer_id: user.id }),
      };

      const result = await checkout.create(checkoutData);
      setOrder(result);
      return result;
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Захиалга үүсгэхэд алдаа гарлаа",
      );
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setFormData({
      billing: {
        first_name: "",
        last_name: "",
        address_1: "",
        address_2: "",
        city: "",
        state: "",
        postcode: "",
        country: "MN",
        email: "",
        phone: "",
      },
      shipping: {
        first_name: "",
        last_name: "",
        address_1: "",
        address_2: "",
        city: "",
        state: "",
        postcode: "",
        country: "MN",
        email: "",
        phone: "",
      },
      paymentMethod: "cod",
      customerNote: "",
    });
    setOrder(null);
    setError(null);
  };

  return {
    formData,
    loading,
    error,
    order,
    updateBilling,
    updateShipping,
    setPaymentMethod,
    setNote,
    submit,
    reset,
    validate,
  };
}
