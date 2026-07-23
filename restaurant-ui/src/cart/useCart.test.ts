import { act, renderHook } from '@testing-library/react'
import { beforeEach, describe, expect, test } from 'vitest'
import type { Item } from '../catalog/items'
import { useCart } from './useCart'

const salad: Item = {
  id: '2',
  name: 'Super Taco Salad',
  desc: 'Black beans, corn, avocado, salsa, and tortilla strips.',
  price: 1125,
  url: 'https://example.com/salad.jpg',
}

describe('useCart', () => {
  beforeEach(() => {
    window.localStorage.clear()
  })

  test('adds an item to the cart', () => {
    const { result } = renderHook(() => useCart())

    act(() => {
      result.current.addToCart(salad)
    })

    expect(result.current.cartCount).toBe(1)
    expect(result.current.cartItems).toMatchObject([
      {
        id: salad.id,
        name: salad.name,
        quantity: 1,
      },
    ])
  })

  test('updates an item quantity', () => {
    const { result } = renderHook(() => useCart())

    act(() => {
      result.current.addToCart(salad)
    })

    const cartLineId = result.current.cartItems[0].cartLineId

    act(() => {
      result.current.updateCartItemQuantity(cartLineId, 1)
    })

    expect(result.current.cartCount).toBe(2)
    expect(result.current.cartItems[0].quantity).toBe(2)
  })

  test('removes an item from the cart', () => {
    const { result } = renderHook(() => useCart())

    act(() => {
      result.current.addToCart(salad)
    })

    const cartLineId = result.current.cartItems[0].cartLineId

    act(() => {
      result.current.removeCartItem(cartLineId)
    })

    expect(result.current.cartCount).toBe(0)
    expect(result.current.cartItems).toEqual([])
  })
})
