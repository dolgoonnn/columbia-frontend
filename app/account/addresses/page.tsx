"use client";

import { useEffect, useState } from "react";
import { Form, Input, Button, Card, Row, Col, message } from "antd";
import { useAtomValue } from "jotai";
import { userAtom } from "@/lib/woocommerce/auth";
import { customers } from "@/lib/woocommerce/customers";
import { Address } from "@/lib/woocommerce/types";

export default function AddressesPage() {
  const user = useAtomValue(userAtom);
  const [loading, setLoading] = useState(false);
  const [billingForm] = Form.useForm();
  const [shippingForm] = Form.useForm();

  useEffect(() => {
    if (!user) return;
    loadAddresses();
  }, [user]);

  const loadAddresses = async () => {
    try {
      const customer = await customers.get(user!.id);
      billingForm.setFieldsValue(customer.billing);
      shippingForm.setFieldsValue(customer.shipping);
    } catch (error) {
      message.error("Хаяг татахад алдаа гарлаа");
    }
  };

  const updateAddress = async (
    type: "billing" | "shipping",
    values: Address,
  ) => {
    setLoading(true);
    try {
      await customers.update(user!.id, { [type]: values });
      message.success("Амжилттай шинэчлэгдлээ");
    } catch (error) {
      message.error("Шинэчлэхэд алдаа гарлаа");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <Row gutter={16}>
      <Col span={12}>
        <Card title="Захиалагчийн мэдээлэл">
          <Form
            form={billingForm}
            layout="vertical"
            onFinish={(v) => updateAddress("billing", v)}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="Нэр"
                  name="first_name"
                  rules={[{ required: true }]}
                >
                  <Input />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Овог"
                  name="last_name"
                  rules={[{ required: true }]}
                >
                  <Input />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="Имэйл"
              name="email"
              rules={[{ required: true, type: "email" }]}
            >
              <Input />
            </Form.Item>

            <Form.Item
              label="Утасны дугаар"
              name="phone"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading}>
                Хадгалах
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Col>

      <Col span={12}>
        <Card title="Хүргэлтийн хаяг">
          <Form
            form={shippingForm}
            layout="vertical"
            onFinish={(v) => updateAddress("shipping", v)}
          >
            <Row gutter={16}>
              <Col span={12}>
                <Form.Item
                  label="Хот/Аймаг"
                  name="city"
                  rules={[{ required: true }]}
                >
                  <Input />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Дүүрэг/Сум"
                  name="state"
                  rules={[{ required: true }]}
                >
                  <Input />
                </Form.Item>
              </Col>
            </Row>

            <Form.Item
              label="Бичгэн/Дуудагдлаг хаяг"
              name="address_1"
              rules={[{ required: true }]}
            >
              <Input.TextArea rows={3} />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" loading={loading}>
                Хадгалах
              </Button>
            </Form.Item>
          </Form>
        </Card>
      </Col>
    </Row>
  );
}
