import { apiBaseUrl } from './config'
import type { CartItem } from '../cart/cart'

export type CheckoutState = 'idle' | 'submitting' | 'succeeded' | 'failed'

export async function submitOrder(cartItems: CartItem[]) {
  const response = await fetch(`${apiBaseUrl}/api/orders`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      line_items: cartItems.map((item) => ({
        id: item.id,
        quantity: item.quantity,
      })),
    }),
  })

  if (!response.ok) {
    throw new Error(`Checkout request failed: ${response.status}`)
  }
}
