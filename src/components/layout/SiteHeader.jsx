import { Link } from 'react-router-dom'
import ThemeToggle from '../ui/ThemeToggle.jsx'

const sections = [
  { id: 'story', label: 'Story' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'videos', label: 'Videos' },
  { id: 'support', label: 'Support' },
]

export default function SiteHeader({ profile, siteContent, activeId, onHome = false }) {
  function goTo(event, id) {
    if (!onHome) return
    event.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function scrollToSupport(event) {
    if (!onHome) return
    event.preventDefault()
    document.getElementById('support')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <header className="site-header">
      <div className="site-pill">
        <Link to="/" className="flex min-w-0 items-center gap-2.5 no-underline">
          <span className="brand-mark" aria-hidden="true">
            JL
          </span>
          <span className="truncate font-display text-sm font-semibold text-heading sm:text-base">
            {profile?.name || 'Johnlee Lugnasin'}
          </span>
        </Link>

        {onHome ? (
          <nav className="hidden items-center gap-5 lg:flex" aria-label="Mission sections">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className="section-nav-link no-underline"
                aria-current={activeId === section.id ? 'true' : undefined}
                onClick={(event) => goTo(event, section.id)}
              >
                {section.label}
              </a>
            ))}
          </nav>
        ) : (
          <nav className="hidden items-center gap-4 text-sm sm:flex" aria-label="Site">
            <Link to="/" className="text-muted no-underline hover:text-ink">
              Home
            </Link>
            <a
              href={siteContent?.cwtpUrl || 'https://companionwiththepoor.org/'}
              className="text-muted no-underline hover:text-ink"
              target="_blank"
              rel="noreferrer"
            >
              CWTP
            </a>
          </nav>
        )}

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {onHome ? (
            <a href="#support" className="btn-brand !px-3 !py-2 !text-xs sm:!px-4 sm:!text-sm" onClick={scrollToSupport}>
              Partner
            </a>
          ) : (
            <Link to="/" className="btn-brand !px-3 !py-2 !text-xs sm:!px-4 sm:!text-sm">
              Home
            </Link>
          )}
        </div>
      </div>

      {onHome ? (
        <nav className="mx-auto mt-3 flex max-w-6xl gap-4 overflow-x-auto px-1 lg:hidden" aria-label="Mission sections">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className="section-nav-link no-underline"
              aria-current={activeId === section.id ? 'true' : undefined}
              onClick={(event) => goTo(event, section.id)}
            >
              {section.label}
            </a>
          ))}
        </nav>
      ) : null}
    </header>
  )
}
