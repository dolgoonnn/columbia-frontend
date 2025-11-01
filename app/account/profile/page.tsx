"use client";

import { useEffect, useState } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { useAtom } from "jotai";
import { userAtom } from "@/lib/woocommerce/auth";
import { customers } from "@/lib/woocommerce/customers";

interface ProfileFormValues {
  username: string;
  email: string;
}

export default function ProfilePage() {
  const [user, setUser] = useAtom(userAtom);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm<ProfileFormValues>();

  useEffect(() => {
    if (!user) return;
    form.setFieldsValue({
      username: user.username,
      email: user.email,
    });
  }, [user, form]);

  const onFinish = async (values: ProfileFormValues) => {
    setLoading(true);
    try {
      await customers.update(user!.id, { email: values.email });
      setUser({ ...user!, email: values.email });
      message.success("Амжилттай шинэчлэгдлээ");
    } catch (error) {
      message.error("Шинэчлэхэд алдаа гарлаа");
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <Card title="Хэрэглэгчийн мэдээлэл">
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item label="Хэрэглэгчийн нэр" name="username">
          <Input disabled />
        </Form.Item>

        <Form.Item
          label="Имэйл"
          name="email"
          rules={[{ required: true, type: "email" }]}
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
  );
}
