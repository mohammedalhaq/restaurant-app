import { useEffect, useState } from 'react'
import CartPage from './pages/CartPage'
import CatalogPage from './pages/CatalogPage'
import { useCart } from './cart/useCart'
import { type Item } from './catalog/items'
import { getCurrentLocation, getRoute, itemPath } from './routes'
import type { OrderState } from './pages/CartPage'

function App() {
  const [location, setLocation] = useState(getCurrentLocation)
  const [orderError, setOrderError] = useState('')
  const [orderState, setOrderState] = useState<OrderState>('idle')
  const {
    addToCart,
    cartCount,
    cartItems,
    checkoutCart,
    removeCartItem,
    updateCartItemQuantity,
  } = useCart()
  const route = getRoute(location)

  useEffect(() => {
    function handlePopState() {
      setLocation(getCurrentLocation())
    }

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function navigate(path: string) {
    window.history.pushState(null, '', path)
    setLocation(getCurrentLocation())
  }

  function openItemModal(item: Item) {
    navigate(itemPath(item.id))
  }

  function closeItemModal() {
    window.history.replaceState(null, '', '/')
    setLocation(getCurrentLocation())
  }

  function resetOrderStatus() {
    setOrderState('idle')
    setOrderError('')
  }

  function handleAddItemToCart(item: Item, quantity?: number) {
    resetOrderStatus()
    addToCart(item, quantity)
  }

  function handleUpdateCartQuantity(
    cartLineId: string,
    quantityChange: number,
  ) {
    resetOrderStatus()
    updateCartItemQuantity(cartLineId, quantityChange)
  }

  function handleRemoveItemFromCart(cartLineId: string) {
    resetOrderStatus()
    removeCartItem(cartLineId)
  }

  async function handleCheckout() {
    if (cartItems.length === 0 || orderState === 'submitting') {
      return
    }

    setOrderState('submitting')
    setOrderError('')

    try {
      await checkoutCart()
      setOrderState('succeeded')
    } catch {
      setOrderError('Checkout failed. Please try again.')
      setOrderState('failed')
    }
  }

  switch (route.name) {
    case 'cart':
      return (
        <CartPage
          cartItems={cartItems}
          orderError={orderError}
          orderState={orderState}
          onCheckout={handleCheckout}
          onNavigate={navigate}
          onRemoveItem={handleRemoveItemFromCart}
          onUpdateQuantity={handleUpdateCartQuantity}
        />
      )

    case 'catalog': {
      return (
        <CatalogPage
          cartCount={cartCount}
          modalItemId={route.modalItemId}
          onAddToCart={handleAddItemToCart}
          onCloseItem={closeItemModal}
          onNavigate={navigate}
          onOpenItem={openItemModal}
        />
      )
    }
  }
}

export default App
