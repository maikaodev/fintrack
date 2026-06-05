import React from 'react'
import { test, expect } from '@jest/globals'
import { render, screen } from '@testing-library/react-native'
import { HintRow } from '@/components/hint-row'

test('renders a hint row with title and hint text', () => {
  render(<HintRow title="Try editing" hint="app/index.tsx" />)

  expect(screen.getByText(/try editing/i)).toBeTruthy()
  expect(screen.getByText(/app\/index\.tsx/i)).toBeTruthy()
})
