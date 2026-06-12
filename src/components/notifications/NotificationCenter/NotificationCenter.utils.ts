import { createContext, useContext } from 'react'
import type { Notification, NotificationFilter } from '@/machines/notificationsMachine'
import type { NotificationsActorRef } from './NotificationCenter.types'

/** Shared by the compound parent and its parts (List/Item/Filters). */
export const NotificationCenterContext = createContext<NotificationsActorRef | null>(null)

export function useNotificationsActor(): NotificationsActorRef {
  const actor = useContext(NotificationCenterContext)
  if (!actor) {
    throw new Error('NotificationCenter parts must be rendered within <NotificationCenter>')
  }
  return actor
}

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

export const EMPTY_MESSAGE: Record<NotificationFilter, string> = {
  all: "You're all caught up.",
  unread: 'No unread notifications.',
  archived: 'No archived notifications.',
}
