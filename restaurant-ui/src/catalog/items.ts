export type Item = {
  id: string
  name: string
  desc: string
  price: number
  url: string
}

export function getItemPrice(item: { price: number }) {
  return item.price / 100
}
