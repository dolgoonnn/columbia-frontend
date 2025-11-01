"use client";

import { Card } from "antd";
import { useAtomValue } from "jotai";
import { userAtom } from "@/lib/woocommerce/auth";

export default function AccountDashboard() {
  const user = useAtomValue(userAtom);

  return (
    <Card title={`Welcome, ${user?.first_name || user?.username}!`}>
      <p>
        From your account dashboard you can view your recent orders, edit your
        profile, and manage your addresses.
      </p>
    </Card>
  );
}
