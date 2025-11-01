"use client";

import { Layout, Menu } from "antd";
import Link from "next/link";
import { useAtomValue } from "jotai";
import { userAtom } from "@/lib/woocommerce/auth";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const { Sider, Content } = Layout;

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const user = useAtomValue(userAtom);

  //todo: correct way to make protected page
  // useEffect(() => {
  //   if (!user) router.push("/login");
  // }, [user]);

  if (!user) return null; // Prevent UI flicker

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider width={220} theme="light">
        <div className="p-4 font-bold text-lg">My Account</div>
        <Menu mode="inline" defaultSelectedKeys={["dashboard"]}>
          <Menu.Item key="dashboard">
            <Link href="/account">Dashboard</Link>
          </Menu.Item>
          <Menu.Item key="orders">
            <Link href="/account/orders">Orders</Link>
          </Menu.Item>
          <Menu.Item key="profile">
            <Link href="/account/profile">Profile</Link>
          </Menu.Item>
          <Menu.Item key="addresses">
            <Link href="/account/addresses">Addresses</Link>
          </Menu.Item>
        </Menu>
      </Sider>

      <Layout>
        <Content style={{ padding: "24px" }}>{children}</Content>
      </Layout>
    </Layout>
  );
}
