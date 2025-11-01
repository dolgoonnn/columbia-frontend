import { useState, useEffect } from 'react'
import { cart } from '@/lib/woocommerce/cart'
import { Cart } from '@/lib/woocommerce/types'
import { useAtom } from 'jotai'
import { cartAtom, cartLoadingAtom } from '@/lib/woocommerce/cart-state'

export function useCart() {
  const [data, setData] = useAtom(cartAtom) // Now global
  const [loading, setLoading] = useAtom(cartLoadingAtom) // Now global

  const [initialized, setInitialized] = useState(false)


 const refresh = async () => {
    setLoading(true)
    try {
      const result = await cart.get()
      setData(result)
    } finally {
      setLoading(false)
    }
  }

const add = async (productId: number, quantity = 1, variationId: number) => {
  if (loading || !initialized) return
  setLoading(true)
  try {
    const result = await cart.add(productId, quantity, variationId) // Don't use the result
    // const freshData = await cart.get() // Get fresh cart data
    // console.log('Fresh cart after add:', freshData)
    setData(result)
  } finally {
    setLoading(false)
  }
}



  const update = async (key: string, quantity: number) => {
    const result = await cart.update(key, quantity)
    setData(result) // Remove the extra refresh()
  }

  const remove = async (key: string) => {
    const result = await cart.remove(key)
    setData(result) // Remove the extra refresh()
  }

  const clear = async () => {
    const result = await cart.clear()
    setData(result)
  }

useEffect(() => {
  refresh().then(() => setInitialized(true))
}, [])

  return {
    cart: data,
    loading,
    add,
    update,
    remove,
    clear,
    refresh
  }
}