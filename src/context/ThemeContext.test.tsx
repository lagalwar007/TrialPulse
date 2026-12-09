import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { ThemeProvider, useTheme } from './ThemeContext'
import { vi, beforeEach, afterEach } from 'vitest'

function TestComponent() {
  const { theme, toggleTheme } = useTheme()
  return (
    <div>
      <span data-testid="theme">{theme}</span>
      <button onClick={toggleTheme} data-testid="toggle">Toggle</button>
    </div>
  )
}

beforeEach(() => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => null)
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {})
  vi.spyOn(Storage.prototype, 'removeItem').mockImplementation(() => {})
  localStorage.clear()
})

afterEach(() => {
  vi.restoreAllMocks()
  cleanup()
})

test('defaults to dark theme', () => {
  render(<ThemeProvider><TestComponent /></ThemeProvider>)
  expect(screen.getByTestId('theme').textContent).toBe('dark')
})

test('toggles theme on button click', () => {
  render(<ThemeProvider><TestComponent /></ThemeProvider>)
  fireEvent.click(screen.getByTestId('toggle'))
  expect(screen.getByTestId('theme').textContent).toBe('light')
  fireEvent.click(screen.getByTestId('toggle'))
  expect(screen.getByTestId('theme').textContent).toBe('dark')
})

test('persists theme to localStorage', () => {
  const setItemSpy = vi.spyOn(Storage.prototype, 'setItem')
  render(<ThemeProvider><TestComponent /></ThemeProvider>)
  fireEvent.click(screen.getByTestId('toggle'))
  expect(setItemSpy).toHaveBeenCalledWith('theme', 'light')
})

test('reads persisted theme on mount', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation((key) => {
    if (key === 'theme') return 'light'
    return null
  })
  render(<ThemeProvider><TestComponent /></ThemeProvider>)
  expect(screen.getByTestId('theme').textContent).toBe('light')
})

test('falls back to dark when localStorage holds a corrupted value', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation((key) => {
    if (key === 'theme') return 'not-a-theme'
    return null
  })
  render(<ThemeProvider><TestComponent /></ThemeProvider>)
  expect(screen.getByTestId('theme').textContent).toBe('dark')
})

test('does not throw when localStorage access is unavailable', () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new Error('SecurityError: storage disabled')
  })
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new Error('SecurityError: storage disabled')
  })
  render(<ThemeProvider><TestComponent /></ThemeProvider>)
  expect(screen.getByTestId('theme').textContent).toBe('dark')
})

test('throws error when useTheme used outside ThemeProvider', () => {
  const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
  expect(() => {
    render(<TestComponent />)
  }).toThrow('useTheme must be used within ThemeProvider')
  consoleError.mockRestore()
})