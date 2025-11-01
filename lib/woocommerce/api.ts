/* eslint-disable @typescript-eslint/no-explicit-any */
import { atom, createStore } from "jotai";
import { sessionAtom } from "./session";
import { auth } from "./auth";

export const nonceAtom = atom<string | null>(
  typeof window !== "undefined" ? localStorage.getItem("wc-nonce") : null,
);

const store = createStore();
async function request<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const nonce = store.get(nonceAtom);
  const sessionToken = store.get(sessionAtom); // Now contains "name=value"
  const token = auth.getToken();

  const isStoreAPI =
    endpoint.startsWith("/cart") || endpoint.startsWith("/checkout");

  const res = await fetch(`/api/wc${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(nonce && { "X-WC-Store-API-Nonce": nonce }),
      ...(sessionToken && { "X-WC-Session": sessionToken }),
      ...(token && isStoreAPI && { Authorization: `Bearer ${token}` }), // Only for Store API
      ...options.headers,
    },
    credentials: "include",
  });

  const newNonce = res.headers.get("Nonce");
  const newSession = res.headers.get("X-WC-Session");

  if (newNonce) {
    store.set(nonceAtom, newNonce);
    localStorage.setItem("woo-nonce", newNonce);
  }

  if (newSession) {
    store.set(sessionAtom, newSession);
    localStorage.setItem("woo-session-token", newSession);
  }

  if (!res.ok) throw new Error(`API Error: ${res.status}`);
  return res.json();
}
export const api = {
  get: <T>(url: string) => request<T>(url),
  post: <T>(url: string, data: any) =>
    request<T>(url, { method: "POST", body: JSON.stringify(data) }),
  put: <T>(url: string, data: any) =>
    request<T>(url, { method: "PUT", body: JSON.stringify(data) }),
  delete: <T>(url: string) => request<T>(url, { method: "DELETE" }),
};
