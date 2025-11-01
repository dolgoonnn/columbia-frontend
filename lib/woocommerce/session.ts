import { atom } from "jotai"

// lib/woocommerce/session.ts
export const sessionAtom = atom<string | null>(
  typeof window !== 'undefined'
    ? localStorage.getItem('woo-session-token')
    : null
)

export const nonceAtom = atom<string | null>(
  typeof window !== 'undefined'
    ? localStorage.getItem('woo-nonce')
    : null
)