import type { CartItem } from './cart'

const cartStorageKey = 'restaurant-cart'

type StoredCartItem = Partial<CartItem> & {
  description?: unknown
  imageUrl?: unknown
}

export function createCartLineId(itemId: string) {
  return `${itemId}-${crypto.randomUUID()}`
}

export function loadStoredCart() {
  try {
    const storedCart = window.localStorage.getItem(cartStorageKey)

    if (!storedCart) {
      return []
    }

    const parsedCart = JSON.parse(storedCart) as StoredCartItem[]

    if (!Array.isArray(parsedCart)) {
      return []
    }

    return parsedCart.flatMap((item) => {
      if (
        typeof item.id !== 'string' ||
        typeof item.name !== 'string' ||
        (typeof item.price !== 'number' && typeof item.price !== 'string') ||
        typeof item.quantity !== 'number'
      ) {
        return []
      }

      const quantity = Math.floor(item.quantity)

      if (quantity <= 0) {
        return []
      }

      const cartLineId =
        typeof item.cartLineId === 'string'
          ? item.cartLineId
          : createCartLineId(item.id)
      const normalizedItem = {
        id: item.id,
        name: item.name,
        desc:
          typeof item.desc === 'string'
            ? item.desc
            : typeof item.description === 'string'
              ? item.description
              : '',
        price: Number(item.price),
        url:
          typeof item.url === 'string'
            ? item.url
            : typeof item.imageUrl === 'string'
              ? item.imageUrl
              : '',
      }

      return [
        {
          ...normalizedItem,
          cartLineId,
          quantity,
        },
      ]
    })
  } catch {
    return []
  }
}

export function storeCart(cartItems: CartItem[]) {
  window.localStorage.setItem(cartStorageKey, JSON.stringify(cartItems))
}
