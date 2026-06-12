import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { Button } from '@/components/ui/Button'
import { Dialog } from '..'

function Example() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button>Open panel</Button>
      </Dialog.Trigger>
      <Dialog.Content title="Panel title" description="Panel description">
        <p>Panel body</p>
        <Dialog.Close asChild>
          <Button variant="secondary">Done</Button>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Root>
  )
}

describe('Dialog', () => {
  it('is closed until the trigger is clicked', () => {
    render(<Example />)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens with an accessible name and description', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Open panel' }))
    const dialog = screen.getByRole('dialog', { name: 'Panel title' })
    expect(dialog).toBeInTheDocument()
    expect(dialog).toHaveAccessibleDescription('Panel description')
  })

  it('closes via the close button', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Open panel' }))
    await user.click(screen.getByRole('button', { name: 'Done' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('closes on Escape', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Open panel' }))
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('has no accessibility violations when open', async () => {
    const user = userEvent.setup()
    render(<Example />)
    await user.click(screen.getByRole('button', { name: 'Open panel' }))
    expect(await axe(document.body)).toHaveNoViolations()
  })
})
