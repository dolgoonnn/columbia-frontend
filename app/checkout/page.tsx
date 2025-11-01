"use client";

import { useCart } from "@/hooks/useCart";
import { useCheckout } from "@/hooks/useCheckout";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Form, Input, Radio, Button, message } from "antd";
import { customers } from "@/lib/woocommerce/customers";
import { useAtom } from "jotai";
import { userAtom } from "@/lib/woocommerce/auth";

export default function CheckoutPage() {
  const { cart } = useCart();
  const {
    formData,
    loading,
    error,
    order,
    updateBilling,
    updateShipping,
    setPaymentMethod,
    submit,
  } = useCheckout();
  const router = useRouter();
  const [user] = useAtom(userAtom);
  const [form] = Form.useForm();
  const loadUserData = async () => {
    try {
      const customer = await customers.get(user!.id);

      // Set form values
      form.setFieldsValue({
        first_name: customer.first_name,
        last_name: customer.last_name,
        email: customer.email,
        phone: customer.billing.phone,
        shipping_city: customer.shipping.city,
        shipping_state: customer.shipping.state,
        shipping_address: customer.shipping.address_1,
      });

      // Update billing state
      updateBilling("first_name", customer.first_name);
      updateBilling("last_name", customer.last_name);
      updateBilling("email", customer.email);
      if (customer.billing.phone)
        updateBilling("phone", customer.billing.phone);

      // Update shipping state
      updateShipping("city", customer.shipping.city);
      updateShipping("state", customer.shipping.state);
      updateShipping("address_1", customer.shipping.address_1);
    } catch (err) {
      message.error("Хэрэглэгчийн мэдээлэл татахад алдаа гарлаа");
    }
  };

  useEffect(() => {
    if (user) loadUserData();
  }, [user]);

  useEffect(() => {
    if (order) router.push(`/order-confirmation/${order.order_id}`);
  }, [order, router]);

  useEffect(() => {
    if (error) {
      message.error(error);
    }
  }, [error]);

  const handleSubmit = async () => {
    await submit();
  };

  if (!cart) return <div>Ачааллаж байна...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Захиалга баталгаажуулах</h1>

      <Form form={form} onFinish={handleSubmit} layout="vertical">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column - Forms */}
          <div className="md:col-span-2 space-y-6">
            {/* Customer Info - stored in billing */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Захиалагч</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Form.Item name="first_name" rules={[{ required: true }]}>
                  <Input
                    placeholder="Нэр"
                    onChange={(e) =>
                      updateBilling("first_name", e.target.value)
                    }
                  />
                </Form.Item>
                <Form.Item name="last_name" rules={[{ required: true }]}>
                  <Input
                    placeholder="Овог"
                    onChange={(e) => updateBilling("last_name", e.target.value)}
                  />
                </Form.Item>
                <Form.Item
                  name="email"
                  rules={[{ required: true, type: "email" }]}
                >
                  <Input
                    placeholder="Имэйл"
                    onChange={(e) => updateBilling("email", e.target.value)}
                  />
                </Form.Item>
                <Form.Item name="phone" rules={[{ required: true }]}>
                  <Input
                    placeholder="Утасны дугаар"
                    onChange={(e) => updateBilling("phone", e.target.value)}
                  />
                </Form.Item>
              </div>
            </div>

            {/* Delivery Address - stored in shipping */}
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4">Хүргүүлэх хаяг</h2>
              <div className="grid md:grid-cols-2 gap-4">
                <Form.Item name="shipping_city" rules={[{ required: true }]}>
                  <Input
                    placeholder="Хот/Аймаг"
                    onChange={(e) => updateShipping("city", e.target.value)}
                  />
                </Form.Item>
                <Form.Item name="shipping_state" rules={[{ required: true }]}>
                  <Input
                    placeholder="Дүүрэг/Сум"
                    onChange={(e) => updateShipping("state", e.target.value)}
                  />
                </Form.Item>
                <Form.Item
                  name="shipping_address"
                  rules={[{ required: true }]}
                  className="md:col-span-2"
                >
                  <Input.TextArea
                    placeholder="Бичгэн/Дуудагдлаг хаяг"
                    rows={3}
                    onChange={(e) =>
                      updateShipping("address_1", e.target.value)
                    }
                  />
                </Form.Item>
              </div>
            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow sticky top-4">
              <h2 className="text-xl font-semibold mb-4">
                Захиалгын дэлгэрэнгүй
              </h2>

              <div className="space-y-3 mb-4 border-b pb-4">
                {cart.items.map((item) => (
                  <div key={item.key} className="flex justify-between text-sm">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span>{item.totals.line_total}₮</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span>Нийт дүн:</span>
                  <span>{cart.totals.total_items}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Төлөх дүн:</span>
                  <span>{cart.totals.total_price}</span>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                <h3 className="font-semibold">Төлбөрийн хэлбэр</h3>
                <Radio.Group
                  value={formData.paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                >
                  {cart.payment_methods.map((method) => (
                    <Radio key={method} value={method}>
                      {method === "bacs" ? "Дансаар" : "Бэлнээр"}
                    </Radio>
                  ))}
                </Radio.Group>
              </div>

              {/* {error && message.error(error)} */}

              <Button
                type="primary"
                htmlType="submit"
                loading={loading}
                block
                size="large"
              >
                {loading ? "Боловсруулж байна..." : "Захиалга өгөх"}
              </Button>
            </div>
          </div>
        </div>
      </Form>
    </div>
  );
}
