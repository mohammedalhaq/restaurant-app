import { useEffect, useState } from 'react'
import { fetchCatalogItems } from '../api/catalogApi'
import CatalogItemCard from '../catalog/CatalogItemCard'
import ItemDetailModal from '../catalog/ItemDetailModal'
import { type Item } from '../catalog/items'
import type { LoadState } from '../utils/loadState'
 
function CatalogPage() {
  const [items, setItems] = useState<Item[]>([])
  const [loadState, setLoadState] = useState<LoadState>('idle')
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null)
  const modalItem = items.find((item) => item.id === selectedItemId)

  useEffect(() => {
    async function loadItems() {
      setLoadState('loading')

      try {
        setItems(await fetchCatalogItems())
        setLoadState('loaded')
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return
        }

        setLoadState('failed')
      }
    }

    loadItems()
  }, [])

  return (
    <>
      <main className="w-full max-w-5xl px-4 py-8 mx-auto sm:px-6 sm:py-12">
        <section className="grid gap-4" aria-label="Catalog items">
          {loadState === 'loading' && (
            <p className="px-5 py-6 m-0 bg-white border rounded-lg border-slate-300">
              Loading catalog...
            </p>
          )}

          {loadState === 'failed' && (
            <p className="px-5 py-6 m-0 text-red-700 bg-white border rounded-lg border-slate-300">
              Could not load catalog items.
            </p>
          )}

          {loadState === 'loaded' && items.length === 0 && (
            <p className="px-5 py-6 m-0 bg-white border rounded-lg border-slate-300">
              No catalog items found.
            </p>
          )}

          {items.length > 0 && (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <CatalogItemCard
                  item={item}
                  key={item.id}
                  onOpenItem={(item) => setSelectedItemId(item.id)}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {modalItem && (
        <ItemDetailModal
          item={modalItem}
          onClose={() => setSelectedItemId(null)}
        />
      )}
    </>
  )
}

export default CatalogPage
