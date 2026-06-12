import { forwardRef, type ButtonHTMLAttributes } from 'react'

export interface NotificationBellProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  unreadCount: number
}

/**
 * Presentational bell trigger with an unread badge. The count lives in the
 * accessible name (so screen readers announce it); the visual badge is
 * `aria-hidden` to avoid a double announcement. Forwards its ref so it can be a
 * Radix `Dialog.Trigger asChild`.
 */
export const NotificationBell = forwardRef<HTMLButtonElement, NotificationBellProps>(
  function NotificationBell({ unreadCount, className = '', ...rest }, ref) {
    const hasUnread = unreadCount > 0
    const label = hasUnread ? `Notifications, ${unreadCount} unread` : 'Notifications'

    return (
      <button
        ref={ref}
        type="button"
        aria-label={label}
        className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-600 transition hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 motion-reduce:transition-none dark:text-slate-300 dark:hover:bg-slate-800 ${className}`}
        {...rest}
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          className="h-6 w-6"
        >
          <path d="M6 8a6 6 0 1112 0c0 7 3 9 3 9H3s3-2 3-9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M9.5 21a2.5 2.5 0 005 0" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {hasUnread ? (
          <span
            aria-hidden="true"
            className="absolute right-1 top-1 inline-flex min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[0.625rem] font-semibold leading-4 text-white"
          >
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        ) : null}
      </button>
    )
  },
)
