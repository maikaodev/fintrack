import { test, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '../../App'

test('renders the app heading and counter button', () => {
  render(<App />)

  expect(screen.getByText(/get started/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /count is/i })).toBeInTheDocument()
})
