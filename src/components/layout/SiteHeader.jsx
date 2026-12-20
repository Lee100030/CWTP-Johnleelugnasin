import { Link } from 'react-router-dom'

export default function SiteHeader({ tab, onTabChange, profile, siteContent }) {
  return (
    <header className="sticky top-0 z-30 px-3 pt-3 sm:px-5">
      <div className="glass-bar mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 rounded-[1.6rem] px-4 py-2.5">
        <Link to="/" className="flex items-center gap-3 no-underline">
          <img
            src="/media/cwtp-logo.png"
            alt="Companion With The Poor"
            className="h-12 w-12 object-contain sm:h-14 sm:w-14"
          />
          <span className="hidden leading-tight sm:block">
            <span className="block font-display text-lg text-heading">
              {profile?.name || 'Johnlee Lugnasin'}
            </span>
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-2" aria-label="Site">
          {onTabChange ? (
            <div className="flex rounded-full bg-paper p-1">
              <HeaderTab selected={tab === 'mission'} onClick={() => onTabChange('mission')}>
                Mission Work
              </HeaderTab>
              <HeaderTab selected={tab === 'professional'} onClick={() => onTabChange('professional')}>
                Professional
              </HeaderTab>
            </div>
          ) : (
            <Link to="/" className="rounded-full px-3 py-2 text-sm text-ink no-underline hover:text-navy">
              Home
            </Link>
          )}
          <a
            href={siteContent?.cwtpUrl || 'https://companionwiththepoor.org/'}
            className="rounded-full border border-line px-4 py-2 text-sm font-medium text-navy no-underline hover:bg-paper"
            target="_blank"
            rel="noreferrer"
          >
            CWTP
          </a>
        </nav>
      </div>
    </header>
  )
}

function HeaderTab({ selected, onClick, children }) {
  return (
    <button
      type="button"
      className={`rounded-full px-3 py-1.5 text-sm font-medium sm:px-4 ${
        selected
          ? 'bg-[linear-gradient(135deg,#003c6e,#007540)] text-white shadow-sm'
          : 'text-ink hover:text-navy'
      }`}
      aria-current={selected ? 'page' : undefined}
      onClick={onClick}
    >
      {children}
    </button>
  )
}
