import { useSelector } from '@xstate/react'
import { Button } from '@/components/ui/Button'
import type { NotificationFilter } from '@/machines/notificationsMachine'
import { useNotificationsActor } from './NotificationCenter.utils'

const FILTERS: { value: NotificationFilter; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'unread', label: 'Unread' },
  { value: 'archived', label: 'Archived' },
]

export function NotificationFilters() {
  const actor = useNotificationsActor()
  const activeFilter = useSelector(actor, (snapshot) => snapshot.context.filter)
  const unreadCount = useSelector(
    actor,
    (snapshot) => snapshot.context.notifications.filter((n) => n.status === 'unread').length,
  )

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div role="group" aria-label="Filter notifications" className="flex gap-1">
        {FILTERS.map(({ value, label }) => {
          const active = value === activeFilter
          return (
            <Button
              key={value}
              size="sm"
              variant={active ? 'primary' : 'ghost'}
              aria-pressed={active}
              onClick={() => actor.send({ type: 'SET_FILTER', filter: value })}
            >
              {label}
            </Button>
          )
        })}
      </div>
      <Button
        size="sm"
        variant="ghost"
        disabled={unreadCount === 0}
        onClick={() => actor.send({ type: 'MARK_ALL_READ' })}
      >
        Mark all as read
      </Button>
    </div>
  )
}
