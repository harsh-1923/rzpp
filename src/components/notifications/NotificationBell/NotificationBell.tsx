import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { Badge } from '@/components/ui/Badge'
import { IconButton } from '@/components/ui/IconButton'

export interface NotificationBellProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  unreadCount: number
}

export const NotificationBell = forwardRef<HTMLButtonElement, NotificationBellProps>(
  function NotificationBell({ unreadCount, ...rest }, ref) {
    const hasUnread = unreadCount > 0
    const label = hasUnread ? `Notifications, ${unreadCount} unread` : 'Notifications'

    return (
      <IconButton ref={ref} aria-label={label} {...rest}>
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
        <Badge count={unreadCount} aria-hidden="true" className="absolute right-1 top-1" />
      </IconButton>
    )
  },
)
