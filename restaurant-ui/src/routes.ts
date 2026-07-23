export type AppRoute =
  | { name: 'catalog'; modalItemId: string }
  | { name: 'cart' }

export function getCurrentLocation() {
  return `${window.location.pathname}${window.location.search}`
}

export function getRoute(location: string): AppRoute {
  const routeUrl = new URL(location, window.location.origin)
  const itemModalMatch = routeUrl.pathname.match(/^\/items\/([^/]+)$/)

  if (routeUrl.pathname === '/cart') {
    return { name: 'cart' }
  }

  return {
    name: 'catalog',
    modalItemId: itemModalMatch?.[1]
      ? decodeURIComponent(itemModalMatch[1])
      : routeUrl.searchParams.get('item') ?? '',
  }
}

export function itemPath(itemId: string) {
  return `/items/${encodeURIComponent(itemId)}`
}
