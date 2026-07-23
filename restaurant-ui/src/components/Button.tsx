import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  className?: string
}

const buttonClasses =
  'inline-flex min-h-11 items-center justify-center rounded-lg border border-teal-700 bg-white px-4 py-2.5 font-bold text-teal-700 hover:bg-teal-700 hover:text-white focus-ring'

function Button({
  children,
  className = '',
  type = 'button',
  ...buttonProps
}: ButtonProps) {
  return (
    <button
      className={`${buttonClasses} ${className}`}
      type={type}
      {...buttonProps}
    >
      {children}
    </button>
  )
}

export default Button
