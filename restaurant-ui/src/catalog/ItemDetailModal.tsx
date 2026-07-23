import { useState } from 'react'
import Button from '../components/Button'
import Modal from '../components/Modal'
import { formatMenuPrice } from '../utils/currency'
import DictionaryDescription from './DictionaryDescription'
import { type Item } from './items'

type ItemDetailModalProps = {
  item: Item
  onAddToCart: (item: Item, quantity?: number) => void
  onClose: () => void
}

const minimumQuantity = 1
const maximumQuantity = 20

function ItemDetailModal({
  item,
  onAddToCart,
  onClose,
}: ItemDetailModalProps) {
  const [quantity, setQuantity] = useState(minimumQuantity)
  const totalPrice = item.price * quantity

  function updateQuantity(quantityChange: number) {
    setQuantity((currentQuantity) =>
      Math.min(
        maximumQuantity,
        Math.max(minimumQuantity, currentQuantity + quantityChange),
      ),
    )
  }

  return (
    <Modal labelledBy="item-modal-title" onClose={onClose}>
      <div className="relative flex flex-col flex-1 min-h-0">
        <Button
          className="absolute z-10 grid w-10 h-10 p-0 rounded-md shadow-sm right-4 top-4 min-h-10 place-items-center bg-white/95"
          aria-label="Close item details"
          onClick={onClose}
        >
          <svg
            className="scale-200"
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </Button>

        <div className="overflow-hidden h-72 shrink-0 bg-slate-200 sm:h-96">
          <img
            className="object-contain w-full h-full"
            src={item.url}
            alt={item.name}
          />
        </div>

        <div className="flex flex-col min-h-0 gap-5 p-5 overflow-auto sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold text-teal-700 uppercase">
                Item details
              </p>
              <h2
                className="m-0 text-3xl leading-tight text-slate-950 sm:text-4xl"
                id="item-modal-title"
              >
                {item.name}
              </h2>
            </div>
          </div>

          <DictionaryDescription
            className="m-0 text-base leading-7 text-slate-700"
            description={item.desc}
          />

          <div className="grid gap-4 pt-5 border-t border-slate-200 sm:grid-cols-[auto_1fr] sm:items-center">
            <div className="grid gap-1">
              <span className="text-xl font-bold tabular-nums text-slate-950">
                {formatMenuPrice(totalPrice)}
              </span>
              {quantity > 1 && (
                <span className="text-sm text-slate-600">
                  {formatMenuPrice(item.price)} each
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <div
                className="grid grid-cols-[2.75rem_3.5rem_2.75rem] overflow-hidden border rounded-lg border-slate-300"
                aria-label="Item quantity"
              >
                <Button
                  className="w-11 h-11 p-0 border-0 rounded-none min-h-11"
                  aria-label="Decrease quantity"
                  disabled={quantity === minimumQuantity}
                  onClick={() => updateQuantity(-1)}
                >
                  -
                </Button>
                <span className="grid text-lg font-bold tabular-nums border-x border-slate-300 place-items-center text-slate-950">
                  {quantity}
                </span>
                <Button
                  className="w-11 h-11 p-0 border-0 rounded-none min-h-11"
                  aria-label="Increase quantity"
                  disabled={quantity === maximumQuantity}
                  onClick={() => updateQuantity(1)}
                >
                  +
                </Button>
              </div>

              <Button
                className="flex-1 sm:flex-none"
                onClick={() => {
                  onAddToCart(item, quantity)
                  onClose()
                }}
              >
                Add {quantity} to cart
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default ItemDetailModal
