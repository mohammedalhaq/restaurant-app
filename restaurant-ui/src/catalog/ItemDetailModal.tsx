import Button from '../components/Button'
import Modal from '../components/Modal'
import { formatMenuPrice } from '../utils/currency'
import { type Item } from './items'

type ItemDetailModalProps = {
  item: Item
  onClose: () => void
}

function ItemDetailModal({
  item,
  onClose,
}: ItemDetailModalProps) {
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

          <p className="m-0 text-base leading-7 text-slate-700">
            {item.desc}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-5 border-t border-slate-200">
            <span className="text-xl font-bold tabular-nums text-slate-950">
              {formatMenuPrice(item.price)}
            </span>

            <Button
              className="flex-1 sm:flex-none"
              onClick={() => {
                onClose()
              }}
            >
              Add to cart
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  )
}

export default ItemDetailModal
