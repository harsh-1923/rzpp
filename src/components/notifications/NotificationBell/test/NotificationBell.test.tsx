import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it, vi } from 'vitest'
import { NotificationBell } from '../NotificationBell'

describe('NotificationBell', () => {
  it('exposes the unread count in its accessible name', () => {
    render(<NotificationBell unreadCount={3} />)
    expect(screen.getByRole('button', { name: 'Notifications, 3 unread' })).toBeInTheDocument()
  })

  it('omits the count when there is nothing unread', () => {
    render(<NotificationBell unreadCount={0} />)
    expect(screen.getByRole('button', { name: 'Notifications' })).toBeInTheDocument()
  })

  it('caps the visible badge at 9+', () => {
    render(<NotificationBell unreadCount={42} />)
    expect(screen.getByText('9+')).toBeInTheDocument()
  })

  it('forwards click events', async () => {
    const user = userEvent.setup()
    const onClick = vi.fn()
    render(<NotificationBell unreadCount={1} onClick={onClick} />)
    await user.click(screen.getByRole('button'))
    expect(onClick).toHaveBeenCalledOnce()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<NotificationBell unreadCount={5} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
