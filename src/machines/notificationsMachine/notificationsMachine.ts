import { assign, fromPromise, setup } from 'xstate'
import { getNotifications } from '@/services/notificationService'
import type {
  Notification,
  NotificationsContext,
  NotificationsEvent,
} from './notificationsMachine.types'

/**
 * Owns the notification collection and the active filter. The filtered list and
 * unread count are derived in selectors (see the UI), never stored, so they cannot
 * drift from the source data. A real `loading → ready` flow models fetching the
 * data; `error` is recoverable via RETRY.
 */
export const notificationsMachine = setup({
  types: {
    context: {} as NotificationsContext,
    events: {} as NotificationsEvent,
  },
  actors: {
    loadNotifications: fromPromise<Notification[]>(() => getNotifications()),
  },
  actions: {
    markRead: assign({
      notifications: ({ context, event }): Notification[] => {
        if (event.type !== 'MARK_READ') return context.notifications
        return context.notifications.map((n): Notification =>
          n.id === event.id && n.status === 'unread' ? { ...n, status: 'read' } : n,
        )
      },
    }),
    markAllRead: assign({
      notifications: ({ context }): Notification[] =>
        context.notifications.map((n): Notification =>
          // Only non-archived unread items are affected.
          n.status === 'unread' ? { ...n, status: 'read' } : n,
        ),
    }),
    archive: assign({
      notifications: ({ context, event }): Notification[] => {
        if (event.type !== 'ARCHIVE') return context.notifications
        return context.notifications.map((n): Notification =>
          n.id === event.id ? { ...n, status: 'archived' } : n,
        )
      },
    }),
    setFilter: assign({
      filter: ({ context, event }) =>
        event.type === 'SET_FILTER' ? event.filter : context.filter,
    }),
  },
}).createMachine({
  id: 'notifications',
  context: { notifications: [], filter: 'all', error: null },
  initial: 'loading',
  states: {
    loading: {
      invoke: {
        src: 'loadNotifications',
        onDone: {
          target: 'ready',
          actions: assign({
            notifications: ({ event }) => event.output,
            error: () => null,
          }),
        },
        onError: {
          target: 'error',
          actions: assign({
            error: ({ event }) =>
              event.error instanceof Error
                ? event.error.message
                : 'Failed to load notifications',
          }),
        },
      },
    },
    ready: {
      on: {
        MARK_READ: { actions: 'markRead' },
        MARK_ALL_READ: { actions: 'markAllRead' },
        ARCHIVE: { actions: 'archive' },
        SET_FILTER: { actions: 'setFilter' },
      },
    },
    error: {
      on: {
        RETRY: 'loading',
      },
    },
  },
})
