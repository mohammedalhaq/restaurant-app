import CartButton from './CartButton'

type PageHeaderProps = {
  cartCount?: number
  title?: string
  titleId?: string
  showBackLink?: boolean
  showCartButton?: boolean
  onNavigate: (path: string) => void
}

function PageHeader({
  cartCount = 0,
  title,
  titleId,
  showBackLink = false,
  showCartButton = false,
  onNavigate,
}: PageHeaderProps) {
  return (
    <section
      className={`mb-6 ${showCartButton ? 'flex flex-wrap items-center justify-between gap-4 sm:items-start' : ''}`}
    >
      <div>
        <h1>
          <a
            className="inline-block mb-2 font-bold text-teal-700 no-underline uppercase focus-ring hover:text-teal-900"
            href="/"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/')
            }}
          >
            Fred's Fresh Food
          </a>
        </h1>

        {showBackLink && (
          <a
            className="inline-flex items-center gap-2 px-1 mt-3 text-sm font-semibold text-teal-700 no-underline rounded-md focus-ring min-h-9 hover:text-teal-900"
            href="/"
            onClick={(event) => {
              event.preventDefault()
              onNavigate('/')
            }}
          >
            Back to items
          </a>
        )}

        {title && (
          <h1
            className="m-0 text-3xl leading-tight text-slate-950 sm:text-5xl"
            id={titleId}
          >
            {title}
          </h1>
        )}
      </div>

      {showCartButton && (
        <CartButton cartCount={cartCount} onNavigate={onNavigate} />
      )}
    </section>
  )
}

export default PageHeader
