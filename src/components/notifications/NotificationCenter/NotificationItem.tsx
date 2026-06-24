import { Button } from '@/components/ui/Button'
import type { Notification } from '@/machines/notificationsMachine'
import { useNotificationsActor } from './NotificationCenter.utils'

const timestampFormatter = new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium',
  timeStyle: 'short',
})

function formatTimestamp(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return timestampFormatter.format(date)
}

interface NotificationItemProps {
  notification: Notification
}

export function NotificationItem({ notification }: NotificationItemProps) {
  const actor = useNotificationsActor()
  const { id, title, body, createdAt, status } = notification
  const isUnread = status === 'unread'

  return (
    <li
      className={`rounded-lg border p-3 ${
        isUnread
          ? 'border-sky-200 bg-sky-50 dark:border-sky-900 dark:bg-sky-950/40'
          : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      <p className="flex items-center gap-2 font-medium text-slate-900 dark:text-slate-100">
        {isUnread ? (
          <span className="inline-flex items-center gap-1 rounded-full bg-sky-600 px-2 py-0.5 text-xs font-semibold text-white">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-white" />
            Unread
          </span>
        ) : null}
        <span className="truncate">{title}</span>
      </p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{body}</p>
      <time dateTime={createdAt} className="mt-1 block text-xs text-slate-400">
        {formatTimestamp(createdAt)}
      </time>

      <div className="mt-2 flex gap-2">
        {isUnread ? (
          <Button
            size="sm"
            variant="ghost"
            aria-label={`Mark "${title}" as read`}
            onClick={() => actor.send({ type: 'MARK_READ', id })}
          >
            Mark as read
          </Button>
        ) : null}
        {status !== 'archived' ? (
          <Button
            size="sm"
            variant="ghost"
            aria-label={`Archive "${title}"`}
            onClick={() => actor.send({ type: 'ARCHIVE', id })}
          >
            Archive
          </Button>
        ) : null}
      </div>
    </li>
  )
}
