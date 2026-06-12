/**
 * A single status field (rather than separate `read`/`archived` booleans) keeps the
 * states mutually exclusive and makes both filtering and future statuses trivial.
 */
export type NotificationStatus = 'unread' | 'read' | 'archived'

export interface Notification {
  id: string
  title: string
  body: string
  /** ISO 8601 timestamp. */
  createdAt: string
  status: NotificationStatus
}

export type NotificationFilter = 'all' | 'unread' | 'archived'

export interface NotificationsContext {
  notifications: Notification[]
  filter: NotificationFilter
  error: string | null
}

export type NotificationsEvent =
  | { type: 'MARK_READ'; id: string }
  | { type: 'MARK_ALL_READ' }
  | { type: 'ARCHIVE'; id: string }
  | { type: 'SET_FILTER'; filter: NotificationFilter }
  | { type: 'RETRY' }
