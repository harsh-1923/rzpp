import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it, vi } from 'vitest'
import { SearchBar } from '../SearchBar'

describe('SearchBar', () => {
  it('is labelled and forwards typed input', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<SearchBar value="" onChange={onChange} />)

    await user.type(screen.getByRole('searchbox', { name: /search products/i }), 'a')
    expect(onChange).toHaveBeenCalledWith('a')
  })

  it('has no accessibility violations', async () => {
    const { container } = render(<SearchBar value="laptop" onChange={() => {}} />)
    expect(await axe(container)).toHaveNoViolations()
  })
})
