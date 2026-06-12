import { useSelector } from '@xstate/react'
import { useMemo } from 'react'
import { Button } from '@/components/ui/Button'
import { NotificationItem } from './NotificationItem'
import { EMPTY_MESSAGE, filterNotifications, useNotificationsActor } from './NotificationCenter.utils'

export function NotificationList() {
  const actor = useNotificationsActor()
  const isLoading = useSelector(actor, (snapshot) => snapshot.matches('loading'))
  const isError = useSelector(actor, (snapshot) => snapshot.matches('error'))
  const errorMessage = useSelector(actor, (snapshot) => snapshot.context.error)
  const notifications = useSelector(actor, (snapshot) => snapshot.context.notifications)
  const filter = useSelector(actor, (snapshot) => snapshot.context.filter)

  const visible = useMemo(
    () => filterNotifications(notifications, filter),
    [notifications, filter],
  )

  if (isLoading) {
    return (
      <p role="status" className="py-8 text-center text-sm text-slate-500">
        Loading notifications…
      </p>
    )
  }

  if (isError) {
    return (
      <div role="alert" className="flex flex-col items-center gap-3 py-8 text-center">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {errorMessage ?? 'Something went wrong.'}
        </p>
        <Button size="sm" variant="secondary" onClick={() => actor.send({ type: 'RETRY' })}>
          Try again
        </Button>
      </div>
    )
  }

  if (visible.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-slate-500">{EMPTY_MESSAGE[filter]}</p>
    )
  }

  return (
    <ul className="flex flex-col gap-2 overflow-y-auto">
      {visible.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} />
      ))}
    </ul>
  )
}
