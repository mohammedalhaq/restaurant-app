type CartButtonProps = {
  cartCount: number
  onNavigate: (path: string) => void
}

function CartButton({ cartCount, onNavigate }: CartButtonProps) {
  return (
    <a
      className="focus-ring inline-flex min-h-11 shrink-0 items-center justify-center gap-2.5 rounded-lg border border-teal-700 bg-teal-700 px-3.5 py-2.5 font-bold text-white no-underline hover:brightness-95"
      href="/cart"
      aria-label={`${cartCount} items in cart`}
      onClick={(event) => {
        event.preventDefault()
        onNavigate('/cart')
      }}
    >
      <span aria-hidden="true">Cart</span>
      <span className="grid h-6 min-w-6 place-items-center rounded-full bg-white px-1.5 text-xs leading-none text-teal-700">
        {cartCount}
      </span>
    </a>
  )
}

export default CartButton
