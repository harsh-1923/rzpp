import { forwardRef, type ButtonHTMLAttributes } from 'react'

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Required accessible label since there is no visible text. */
  'aria-label': string
}

export const iconButtonClass =
  'relative inline-flex h-10 w-10 items-center justify-center rounded-full ' +
  'text-slate-600 transition hover:bg-slate-100 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ' +
  'motion-reduce:transition-none dark:text-slate-300 dark:hover:bg-slate-800'

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton({ type = 'button', className = '', ...rest }, ref) {
    return (
      <button
        ref={ref}
        type={type}
        className={`${iconButtonClass} ${className}`}
        {...rest}
      />
    )
  },
)
