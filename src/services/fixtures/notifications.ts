import type { Notification } from '@/machines/notificationsMachine'

/**
 * Mock notification data. Behind the `notificationService` boundary so it can be
 * swapped for a real API without touching the machine or UI.
 */
export const notificationsFixture: Notification[] = [
  {
    id: 'n1',
    title: 'Order shipped',
    body: 'Your order #10432 is on its way and will arrive in 2–3 days.',
    createdAt: '2026-06-12T09:30:00.000Z',
    status: 'unread',
  },
  {
    id: 'n2',
    title: 'Price drop',
    body: 'An item on your wishlist just dropped by 15%.',
    createdAt: '2026-06-11T16:05:00.000Z',
    status: 'unread',
  },
  {
    id: 'n3',
    title: 'Delivery delayed',
    body: 'Order #10410 is delayed by a day due to weather.',
    createdAt: '2026-06-10T11:20:00.000Z',
    status: 'read',
  },
  {
    id: 'n4',
    title: 'Welcome to the store',
    body: 'Thanks for signing up — here is a tour of what you can do.',
    createdAt: '2026-06-08T08:00:00.000Z',
    status: 'read',
  },
  {
    id: 'n5',
    title: 'Payment received',
    body: 'We received your payment for order #10380.',
    createdAt: '2026-06-05T14:45:00.000Z',
    status: 'archived',
  },
]
