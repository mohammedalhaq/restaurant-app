import type { KeyboardEvent, MouseEvent } from 'react'
import { type Item } from './items'
import Button from '../components/Button'
import { formatMenuPrice } from '../utils/currency'
import DictionaryDescription from './DictionaryDescription'

type CatalogItemCardProps = {
  item: Item
  onAddToCart: (item: Item, quantity?: number) => void
  onOpenItem: (item: Item) => void
}

function CatalogItemCard({
  item,
  onAddToCart,
  onOpenItem,
}: CatalogItemCardProps) {
  function openItem(event?: MouseEvent<HTMLElement>) {
    event?.preventDefault()
    onOpenItem(item)
  }

  function openItemFromKeyboard(event: KeyboardEvent<HTMLElement>) {
    if (event.key !== 'Enter' && event.key !== ' ') {
      return
    }

    event.preventDefault()
    onOpenItem(item)
  }

  return (
    <article
      className="grid transition bg-white border rounded-lg cursor-pointer focus-ring border-slate-300 hover:border-teal-700 hover:shadow-sm"
      role="link"
      tabIndex={0}
      aria-label={`View ${item.name}`}
      onClick={openItem}
      onKeyDown={openItemFromKeyboard}
    >
      <div
        className="block overflow-hidden aspect-4/3 bg-slate-100"
        aria-hidden="true"
      >
        <img
          className="object-cover w-full h-full"
          src={item.url}
          alt=""
        />
      </div>

      <div className="grid gap-4 p-4">
        <h2 className="m-0 text-lg font-bold leading-tight text-slate-950">
          {item.name}
        </h2>

        <DictionaryDescription
          className="m-0 text-sm leading-6 text-slate-600"
          description={item.desc}
        />

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="text-lg font-bold tabular-nums text-slate-950">
            {formatMenuPrice(item.price)}
          </span>
          <Button
            className="flex-1 px-3 py-2 min-h-10 sm:flex-none"
            onClick={(event) => {
              event.stopPropagation()
              onAddToCart(item)
            }}
          >
            Add to cart
          </Button>
        </div>
      </div>
    </article>
  )
}

export default CatalogItemCard
