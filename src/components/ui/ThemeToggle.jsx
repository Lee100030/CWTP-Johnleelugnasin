import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme.jsx'

export default function ThemeToggle({ className = '', compact = false }) {
  const { theme, chooseTheme } = useTheme()

  return (
    <div
      className={`theme-toggle ${compact ? 'is-compact' : ''} ${className}`}
      role="group"
      aria-label="Color theme"
    >
      <button
        type="button"
        className={theme === 'light' ? 'is-active' : ''}
        aria-pressed={theme === 'light'}
        aria-label="Light"
        onClick={() => chooseTheme('light')}
      >
        <Sun size={12} aria-hidden="true" />
        <span>Light</span>
      </button>
      <button
        type="button"
        className={theme === 'dark' ? 'is-active' : ''}
        aria-pressed={theme === 'dark'}
        aria-label="Dark"
        onClick={() => chooseTheme('dark')}
      >
        <Moon size={12} aria-hidden="true" />
        <span>Dark</span>
      </button>
    </div>
  )
}
