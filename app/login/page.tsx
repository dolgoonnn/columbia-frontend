// app/login/page.tsx
"use client";

import { useState } from "react";
import { Form, Input, Button, Card, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { auth } from "@/lib/woocommerce/auth";
import { useSetAtom } from "jotai";
import { userAtom } from "@/lib/woocommerce/auth";

export default function LoginPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const setUser = useSetAtom(userAtom);

  const onFinish = async (values: { username: string; password: string }) => {
    setLoading(true);
    try {
      const user = await auth.login(values.username, values.password);

      setUser(user); // this writes to localStorage automatically

      message.success("Login successful!");
      router.push("/account");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Login failed";
      message.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-center mb-6">Login</h1>

        <Form
          name="login"
          onFinish={onFinish}
          autoComplete="off"
          layout="vertical"
        >
          <Form.Item
            name="username"
            rules={[{ required: true, message: "Please input your username!" }]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Username or Email"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "Please input your password!" }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Password"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              size="large"
              block
            >
              Log in
            </Button>
          </Form.Item>

          <div className="text-center">
            <span className="text-gray-600">Don&apos;t have an account? </span>
            <Link
              href="/register"
              className="text-blue-600 hover:text-blue-500"
            >
              Register now
            </Link>
          </div>
        </Form>
      </Card>
    </div>
  );
}
