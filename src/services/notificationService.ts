import type { Notification } from '@/machines/notificationsMachine'
import { notificationsFixture } from './fixtures/notifications'

/**
 * Fetches the current notifications. Async-shaped so the fixture can later be
 * replaced by a real network call without changing callers. Returns fresh copies
 * so consumers can mutate their own state without touching the fixture.
 */
export async function getNotifications(): Promise<Notification[]> {
  return notificationsFixture.map((notification) => ({ ...notification }))
}
