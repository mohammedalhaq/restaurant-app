import { useEffect, useState } from 'react'
import { submitOrder } from '../api/orderApi'
import type { Item } from '../catalog/items'
import {
  createCartLineId,
  loadStoredCart,
  storeCart,
} from './cartStorage'
import type { CartItem } from './cart'

export function useCart() {
  const [cartItems, setCartItems] = useState<CartItem[]>(loadStoredCart)
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0)

  function addToCart(item: Item, quantity = 1) {
    setCartItems((currentCart) => [
      ...currentCart,
      { ...item, cartLineId: createCartLineId(item.id), quantity },
    ])
  }

  function updateCartItemQuantity(cartLineId: string, quantityChange: number) {
    setCartItems((currentCart) =>
      currentCart
        .map((cartItem) =>
          cartItem.cartLineId === cartLineId
            ? { ...cartItem, quantity: cartItem.quantity + quantityChange }
            : cartItem,
        )
        .filter((cartItem) => cartItem.quantity > 0),
    )
  }

  function removeCartItem(cartLineId: string) {
    setCartItems((currentCart) =>
      currentCart.filter((cartItem) => cartItem.cartLineId !== cartLineId),
    )
  }

  async function checkoutCart() {
    if (cartItems.length === 0) {
      return
    }

    await submitOrder(cartItems)
    setCartItems([])
  }

  useEffect(() => {
    storeCart(cartItems)
  }, [cartItems])

  return {
    addToCart,
    cartCount,
    cartItems,
    checkoutCart,
    removeCartItem,
    updateCartItemQuantity,
  }
}
