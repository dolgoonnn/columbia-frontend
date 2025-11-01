// lib/woocommerce/cart-state.ts
import { atom } from 'jotai'
import { Cart } from './types'

export const cartAtom = atom<Cart | null>(null)
export const cartLoadingAtom = atom<boolean>(false)