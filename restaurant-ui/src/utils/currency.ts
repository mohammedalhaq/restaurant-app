const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function formatCurrency(amount: number) {
  return currencyFormatter.format(amount)
}

export function formatMenuPrice(priceInCents: number) {
  if (priceInCents === 0) {
    return 'Free'
  }

  return formatCurrency(priceInCents / 100)
}
