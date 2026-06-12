import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { UserEvent } from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { Notification } from '@/machines/notificationsMachine'
import { NotificationCenter } from '../NotificationCenter'

vi.mock('@/services/notificationService', () => ({ getNotifications: vi.fn() }))
const { getNotifications } = await import('@/services/notificationService')
const mockGet = vi.mocked(getNotifications)

const sample: Notification[] = [
  { id: 'a', title: 'Alpha', body: 'Body A', createdAt: '2026-06-12T09:00:00.000Z', status: 'unread' },
  { id: 'b', title: 'Bravo', body: 'Body B', createdAt: '2026-06-11T09:00:00.000Z', status: 'unread' },
  { id: 'c', title: 'Charlie', body: 'Body C', createdAt: '2026-06-10T09:00:00.000Z', status: 'read' },
  { id: 'd', title: 'Delta', body: 'Body D', createdAt: '2026-06-09T09:00:00.000Z', status: 'archived' },
]

function freshSample() {
  return sample.map((n) => ({ ...n }))
}

async function openDrawer(user: UserEvent) {
  await user.click(await screen.findByRole('button', { name: /notifications/i }))
}

beforeEach(() => {
  mockGet.mockReset()
  mockGet.mockResolvedValue(freshSample())
})

describe('NotificationCenter', () => {
  it('shows the unread count on the bell', async () => {
    render(<NotificationCenter />)
    expect(
      await screen.findByRole('button', { name: 'Notifications, 2 unread' }),
    ).toBeInTheDocument()
  })

  it('lists non-archived notifications when opened', async () => {
    const user = userEvent.setup()
    render(<NotificationCenter />)
    await openDrawer(user)

    expect(await screen.findByText('Alpha')).toBeInTheDocument()
    expect(screen.getByText('Bravo')).toBeInTheDocument()
    expect(screen.getByText('Charlie')).toBeInTheDocument()
    // Archived items are not part of the "All" inbox.
    expect(screen.queryByText('Delta')).not.toBeInTheDocument()
  })

  it('marks a single notification as read', async () => {
    const user = userEvent.setup()
    render(<NotificationCenter />)
    await openDrawer(user)
    await screen.findByText('Alpha')

    await user.click(screen.getByRole('button', { name: 'Mark "Alpha" as read' }))
    expect(
      screen.queryByRole('button', { name: 'Mark "Alpha" as read' }),
    ).not.toBeInTheDocument()

    // Close the drawer (the bell is aria-hidden while it is open) and confirm the
    // live badge dropped to one unread.
    await user.keyboard('{Escape}')
    expect(
      screen.getByRole('button', { name: 'Notifications, 1 unread' }),
    ).toBeInTheDocument()
  })

  it('marks all as read and disables the action', async () => {
    const user = userEvent.setup()
    render(<NotificationCenter />)
    await openDrawer(user)
    await screen.findByText('Alpha')

    await user.click(screen.getByRole('button', { name: 'Mark all as read' }))

    expect(screen.queryByRole('button', { name: /Mark ".*" as read/ })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Mark all as read' })).toBeDisabled()

    await user.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: 'Notifications' })).toBeInTheDocument()
  })

  it('archives a notification, removing it from All and showing it under Archived', async () => {
    const user = userEvent.setup()
    render(<NotificationCenter />)
    await openDrawer(user)
    await screen.findByText('Alpha')

    await user.click(screen.getByRole('button', { name: 'Archive "Alpha"' }))
    expect(screen.queryByText('Alpha')).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Archived' }))
    expect(screen.getByText('Alpha')).toBeInTheDocument()
    expect(screen.getByText('Delta')).toBeInTheDocument()
  })

  it('filters to unread only', async () => {
    const user = userEvent.setup()
    render(<NotificationCenter />)
    await openDrawer(user)
    await screen.findByText('Alpha')

    await user.click(screen.getByRole('button', { name: 'Unread' }))
    expect(screen.getByText('Alpha')).toBeInTheDocument()
    expect(screen.getByText('Bravo')).toBeInTheDocument()
    expect(screen.queryByText('Charlie')).not.toBeInTheDocument()
  })

  it('shows an empty state when there is nothing to show', async () => {
    mockGet.mockReset()
    mockGet.mockResolvedValue([])
    const user = userEvent.setup()
    render(<NotificationCenter />)
    await openDrawer(user)
    expect(await screen.findByText(/all caught up/i)).toBeInTheDocument()
  })

  it('shows an error state and recovers on retry', async () => {
    mockGet.mockReset()
    mockGet.mockRejectedValueOnce(new Error('network down')).mockResolvedValue(freshSample())
    const user = userEvent.setup()
    render(<NotificationCenter />)
    await openDrawer(user)

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent('network down')

    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByText('Alpha')).toBeInTheDocument()
  })

  it('has no accessibility violations when open', async () => {
    const user = userEvent.setup()
    render(<NotificationCenter />)
    await openDrawer(user)
    await screen.findByText('Alpha')
    expect(await axe(document.body)).toHaveNoViolations()
  })
})
