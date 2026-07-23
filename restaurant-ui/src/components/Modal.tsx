import { useEffect, type ReactNode } from 'react'

type ModalProps = {
  children: ReactNode
  labelledBy: string
  onClose: () => void
}

function Modal({ children, labelledBy, onClose }: ModalProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  return (
    <div
      className="fixed inset-0 z-50 grid p-0 place-items-end bg-slate-950/45 sm:place-items-center sm:p-6"
      role="presentation"
      onMouseDown={(event) => {
        if (event.currentTarget === event.target) {
          onClose()
        }
      }}
    >
      <section
        className="flex max-h-[92svh] w-xl max-w-5xl flex-col overflow-hidden rounded-t-lg bg-white shadow-2xl sm:max-h-[78svh] sm:rounded-lg"
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
      >
        {children}
      </section>
    </div>
  )
}

export default Modal
