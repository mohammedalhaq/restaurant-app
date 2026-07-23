import { apiBaseUrl } from './config'
import type { Item } from '../catalog/items'

export async function fetchCatalogItems() {
  const response = await fetch(`${apiBaseUrl}/api/items`)

  if (!response.ok) {
    throw new Error(`Catalog request failed: ${response.status}`)
  }

  return (await response.json()) as Item[]
}
