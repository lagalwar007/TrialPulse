import { render, screen, fireEvent } from '@testing-library/react'
import { ThemeProvider } from '../context/ThemeContext'
import { ThemeToggle } from './ThemeToggle'

test('renders switch with current theme label', () => {
  render(<ThemeProvider><ThemeToggle /></ThemeProvider>)
  const button = screen.getByRole('switch', { name: /dark mode/i })
  expect(button).toBeInTheDocument()
})

test('shows sun icon in dark mode and moon icon in light mode', () => {
  render(<ThemeProvider><ThemeToggle /></ThemeProvider>)
  expect(screen.getByTestId('sun')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('switch'))
  expect(screen.getByTestId('moon')).toBeInTheDocument()
})

test('announces theme change to screen readers', () => {
  render(<ThemeProvider><ThemeToggle /></ThemeProvider>)
  const button = screen.getByRole('switch')
  fireEvent.click(button)
  expect(button).toHaveAttribute('aria-checked', 'true')
})

test('keyboard accessible — Enter/Space toggles', () => {
  render(<ThemeProvider><ThemeToggle /></ThemeProvider>)
  const button = screen.getByRole('switch')
  fireEvent.keyDown(button, { key: 'Enter' })
  expect(screen.getByRole('switch')).toHaveAttribute('aria-checked', 'true')
})