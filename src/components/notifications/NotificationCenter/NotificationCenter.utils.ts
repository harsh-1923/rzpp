import type { Notification, NotificationFilter } from '@/machines/notificationsMachine'
import { createSafeContext } from '@/utils/createSafeContext'
import type { NotificationsActorRef } from './NotificationCenter.types'

const [NotificationContext, useNotificationsActorInternal] = createSafeContext<NotificationsActorRef>(
  'useNotificationsActor',
  'NotificationCenter',
)

export { NotificationContext as NotificationCenterContext }
export const useNotificationsActor = useNotificationsActorInternal

/**
 * "All" is the inbox: everything except archived. "Unread" and "Archived" are their
 * own buckets. Archiving therefore removes an item from "All".
 */
export function filterNotifications(
  notifications: Notification[],
  filter: NotificationFilter,
): Notification[] {
  switch (filter) {
    case 'unread':
      return notifications.filter((n) => n.status === 'unread')
    case 'archived':
      return notifications.filter((n) => n.status === 'archived')
    case 'all':
    default:
      return notifications.filter((n) => n.status !== 'archived')
  }
}

/** Reusable selector — used by both NotificationCenter and NotificationFilters. */
export function selectUnreadCount(snapshot: { context: { notifications: Notification[] } }): number {
  return snapshot.context.notifications.filter((n) => n.status === 'unread').length
}

export const EMPTY_MESSAGE: Record<NotificationFilter, string> = {
  all: "You're all caught up.",
  unread: 'No unread notifications.',
  archived: 'No archived notifications.',
}
