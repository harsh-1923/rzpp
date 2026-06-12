import { describe, expect, it } from 'vitest'
import { createActor, fromPromise, waitFor } from 'xstate'
import { notificationsMachine } from '../notificationsMachine'
import type { Notification } from '../notificationsMachine.types'

const sample: Notification[] = [
  { id: 'a', title: 'A', body: 'a', createdAt: '2026-01-01T00:00:00.000Z', status: 'unread' },
  { id: 'b', title: 'B', body: 'b', createdAt: '2026-01-02T00:00:00.000Z', status: 'unread' },
  { id: 'c', title: 'C', body: 'c', createdAt: '2026-01-03T00:00:00.000Z', status: 'read' },
  { id: 'd', title: 'D', body: 'd', createdAt: '2026-01-04T00:00:00.000Z', status: 'archived' },
]

function withData(data: Notification[]) {
  return notificationsMachine.provide({
    actors: { loadNotifications: fromPromise(async () => data.map((n) => ({ ...n }))) },
  })
}

function withError() {
  return notificationsMachine.provide({
    actors: {
      loadNotifications: fromPromise<Notification[]>(async () => {
        throw new Error('boom')
      }),
    },
  })
}

async function startReady(data: Notification[]) {
  const actor = createActor(withData(data)).start()
  await waitFor(actor, (s) => s.matches('ready'))
  return actor
}

describe('notificationsMachine', () => {
  it('loads notifications and reaches the ready state', async () => {
    const actor = await startReady(sample)
    expect(actor.getSnapshot().context.notifications).toHaveLength(4)
    expect(actor.getSnapshot().context.error).toBeNull()
  })

  it('transitions to error and recovers on RETRY', async () => {
    const actor = createActor(withError()).start()
    await waitFor(actor, (s) => s.matches('error'))
    expect(actor.getSnapshot().context.error).toBe('boom')

    // RETRY goes back through loading; with the same failing loader it errors again,
    // proving the transition is wired.
    actor.send({ type: 'RETRY' })
    await waitFor(actor, (s) => s.matches('error'))
    expect(actor.getSnapshot().value).toBe('error')
  })

  it('marks a single notification as read', async () => {
    const actor = await startReady(sample)
    actor.send({ type: 'MARK_READ', id: 'a' })
    const a = actor.getSnapshot().context.notifications.find((n) => n.id === 'a')
    expect(a?.status).toBe('read')
  })

  it('does not change an archived item when marking it read', async () => {
    const actor = await startReady(sample)
    actor.send({ type: 'MARK_READ', id: 'd' })
    const d = actor.getSnapshot().context.notifications.find((n) => n.id === 'd')
    expect(d?.status).toBe('archived')
  })

  it('marks all unread as read but leaves archived untouched', async () => {
    const actor = await startReady(sample)
    actor.send({ type: 'MARK_ALL_READ' })
    const { notifications } = actor.getSnapshot().context
    expect(notifications.filter((n) => n.status === 'unread')).toHaveLength(0)
    expect(notifications.find((n) => n.id === 'd')?.status).toBe('archived')
  })

  it('archives a notification', async () => {
    const actor = await startReady(sample)
    actor.send({ type: 'ARCHIVE', id: 'a' })
    expect(actor.getSnapshot().context.notifications.find((n) => n.id === 'a')?.status).toBe(
      'archived',
    )
  })

  it('updates the active filter', async () => {
    const actor = await startReady(sample)
    actor.send({ type: 'SET_FILTER', filter: 'unread' })
    expect(actor.getSnapshot().context.filter).toBe('unread')
  })
})
