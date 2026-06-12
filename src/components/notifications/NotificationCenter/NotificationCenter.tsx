import { useActorRef, useSelector } from '@xstate/react'
import { NotificationBell } from '@/components/notifications/NotificationBell'
import { Dialog } from '@/components/ui/Dialog'
import { notificationsMachine } from '@/machines/notificationsMachine'
import { NotificationCenterContext } from './NotificationCenter.utils'
import { NotificationFilters } from './NotificationFilters'
import { NotificationList } from './NotificationList'

/**
 * Self-contained notification center: owns the machine actor, shares it with its
 * parts via context, and renders a bell trigger that opens a drawer containing the
 * filters and the list. The bell's unread badge and the drawer read the same actor.
 */
export function NotificationCenter() {
  const actorRef = useActorRef(notificationsMachine)
  const unreadCount = useSelector(
    actorRef,
    (snapshot) => snapshot.context.notifications.filter((n) => n.status === 'unread').length,
  )

  return (
    <NotificationCenterContext.Provider value={actorRef}>
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <NotificationBell unreadCount={unreadCount} />
        </Dialog.Trigger>
        <Dialog.Content title="Notifications" description="Your recent notifications">
          <NotificationFilters />
          <NotificationList />
        </Dialog.Content>
      </Dialog.Root>
    </NotificationCenterContext.Provider>
  )
}
