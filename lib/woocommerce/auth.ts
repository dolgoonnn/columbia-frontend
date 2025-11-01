// lib/woocommerce/auth.ts
import { api } from "./api";
import { atomWithStorage } from "jotai/utils";
import { User } from "./types";

export const userAtom = atomWithStorage<User | null>("wc-user", null);
//todo DG: refresh token or token verification system
export const auth = {
  login: async (username: string, password: string) => {
    const res = await fetch("/api/wc/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || "Login failed");
    }

    const data = await res.json();
    console.log("data", data);

    // Decode JWT to get user ID
    const payload = JSON.parse(atob(data.token.split(".")[1]));
    const userId = payload.data.user.id;

    const user: User = {
      id: parseInt(userId),
      email: data.user_email,
      username: data.user_nicename,
      first_name: data.user_display_name,
      last_name: "",
      token: data.token,
    };

    localStorage.setItem("wc-user", JSON.stringify(user));
    localStorage.setItem("wc-token", data.token);
    return user;
  },

  register: async (data: {
    username: string;
    email: string;
    password: string;
    first_name?: string;
    last_name?: string;
  }) => {
    return api.post<unknown>("/customers", data);
  },

  logout: () => {
    localStorage.removeItem("wc-user");
    localStorage.removeItem("wc-token");
  },

  getToken: () => {
    return typeof window !== "undefined"
      ? localStorage.getItem("wc-token")
      : null;
  },
};
