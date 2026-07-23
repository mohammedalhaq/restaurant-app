import PageHeader from '../components/PageHeader'
import { getItemPrice } from '../catalog/items'
import Button from '../components/Button'
import type { CartItem } from '../cart/cart'
import { formatCurrency } from '../utils/currency'

export type OrderState = 'idle' | 'submitting' | 'succeeded' | 'failed'

type CartPageProps = {
  cartItems: CartItem[]
  orderError: string
  orderState: OrderState
  onCheckout: () => void
  onNavigate: (path: string) => void
  onRemoveItem: (cartLineId: string) => void
  onUpdateQuantity: (cartLineId: string, quantityChange: number) => void
}

function CartPage({
  cartItems,
  orderError,
  orderState,
  onCheckout,
  onNavigate,
  onRemoveItem,
  onUpdateQuantity,
}: CartPageProps) {
  const cartTotal = cartItems.reduce(
    (total, item) => total + getItemPrice(item) * item.quantity,
    0,
  )

  return (
    <main className="w-full max-w-5xl px-4 py-8 mx-auto sm:px-6 sm:py-12">
      <PageHeader
        title="Cart"
        titleId="cart-title"
        showBackLink
        onNavigate={onNavigate}
      />

      <section
        className="overflow-hidden bg-white border rounded-lg border-slate-300"
        aria-label="Cart items"
      >
        <div className="hidden min-h-11 grid-cols-[minmax(220px,1fr)_96px_112px_96px_96px] items-center gap-6 px-5 py-4 text-xs font-bold uppercase text-slate-500 sm:grid">
          <span>Item</span>
          <span className="text-center">Qty</span>
          <span className="text-right">Price</span>
          <span className="text-right">Subtotal</span>
          <span className="sr-only">Actions</span>
        </div>

        {cartItems.length === 0 && (
          <div className="px-5 py-6 border-t border-slate-300">
            {orderState === 'succeeded' && (
              <p className="mt-0 mb-2 font-semibold text-teal-700">
                Order placed.
              </p>
            )}
            <p className="m-0">Your cart is empty.</p>
          </div>
        )}

        {cartItems.map((item) => {
          const price = getItemPrice(item)
          const subtotal = price * item.quantity

          return (
            <article
              className="grid min-h-14 grid-cols-1 items-center gap-4 border-t border-slate-300 px-5 py-4 hover:bg-slate-100 sm:grid-cols-[minmax(220px,1fr)_96px_112px_96px_96px] sm:gap-6"
              key={item.cartLineId}
            >
              <div className="grid grid-cols-[72px_minmax(0,1fr)] items-center gap-4">
                <div className="overflow-hidden rounded-md aspect-square bg-slate-100">
                  {item.url ? (
                    <img
                      className="object-cover w-full h-full"
                      src={item.url}
                      alt={item.name}
                    />
                  ) : (
                    <div
                      className="grid w-full h-full text-xs font-bold uppercase place-items-center text-slate-400"
                      aria-hidden="true"
                    >
                      No image
                    </div>
                  )}
                </div>
                <span className="font-semibold leading-tight text-slate-950">
                  {item.name}
                </span>
              </div>
              <span
                className="inline-grid w-28 justify-self-start overflow-hidden rounded-lg border border-slate-300 bg-white grid-cols-[32px_minmax(28px,1fr)_32px] sm:justify-self-center"
                aria-label={`${item.name} quantity`}
              >
                <button
                  className="grid font-bold leading-none text-teal-700 bg-transparent border-0 focus-ring-inset size-8 place-items-center hover:bg-slate-100"
                  type="button"
                  aria-label={`Decrease ${item.name} quantity`}
                  onClick={() => onUpdateQuantity(item.cartLineId, -1)}
                >
                  -
                </button>
                <span className="font-semibold leading-8 text-center tabular-nums text-slate-950">
                  {item.quantity}
                </span>
                <button
                  className="grid font-bold leading-none text-teal-700 bg-transparent border-0 focus-ring-inset size-8 place-items-center hover:bg-slate-100"
                  type="button"
                  aria-label={`Increase ${item.name} quantity`}
                  onClick={() => onUpdateQuantity(item.cartLineId, 1)}
                >
                  +
                </button>
              </span>
              <span className="flex items-center justify-between gap-4 font-semibold text-left tabular-nums text-slate-950 sm:block sm:text-right">
                <span className="text-xs font-bold uppercase text-slate-500 sm:hidden">
                  Price
                </span>
                <span>{formatCurrency(price)}</span>
              </span>
              <span className="flex items-center justify-between gap-4 font-semibold text-left tabular-nums text-slate-950 sm:block sm:text-right">
                <span className="text-xs font-bold uppercase text-slate-500 sm:hidden">
                  Subtotal
                </span>
                <span>{formatCurrency(subtotal)}</span>
              </span>
              <Button
                className="w-full px-3 py-2 text-sm font-semibold rounded-md min-h-9 sm:w-auto sm:justify-self-end"
                aria-label={`Remove ${item.name} from cart`}
                onClick={() => onRemoveItem(item.cartLineId)}
              >
                Remove
              </Button>
            </article>
          )
        })}

        {cartItems.length > 0 && (
          <div className="grid gap-4 border-t border-slate-300 px-5 py-4.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div className="text-sm text-slate-600">
              {orderState === 'succeeded' && 'Order placed.'}
              {orderState === 'failed' && orderError}
            </div>
            <div className="flex flex-col gap-3 sm:items-end">
              <div className="flex items-center justify-between gap-6 text-lg text-slate-950 sm:justify-end">
                <span>Total</span>
                <strong className="text-right min-w-30">
                  {formatCurrency(cartTotal)}
                </strong>
              </div>
              <Button
                className="w-full sm:w-auto"
                disabled={orderState === 'submitting'}
                onClick={onCheckout}
              >
                {orderState === 'submitting' ? 'Checking out...' : 'Checkout'}
              </Button>
            </div>
          </div>
        )}
      </section>
    </main>
  )
}

export default CartPage
