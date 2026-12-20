import { Link } from 'react-router-dom'
import { Lock } from 'lucide-react'

export default function SiteFooter({ profile, siteContent }) {
  return (
    <footer className="mt-8 px-4 pb-6 sm:px-6">
      <div className="clover-stripe mx-auto h-1.5 max-w-6xl rounded-full" />
      <div className="mx-auto mt-6 flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <img
            src="/media/cwtp-logo.png"
            alt="Companion With The Poor"
            className="h-14 w-14 object-contain"
          />
          <p className="text-sm text-muted">{siteContent?.footerOrg || 'Companion With The Poor'}</p>
        </div>

        <div className="flex flex-col gap-2 text-sm sm:items-end">
          {(profile?.socials || []).map((social) => (
            <a
              key={social.id || social.href}
              href={social.href}
              className="text-navy underline-offset-4 hover:underline"
            >
              {social.label}
            </a>
          ))}
          <Link
            to="/admin"
            className="mt-2 inline-flex items-center gap-2 text-xs tracking-wide text-muted uppercase no-underline hover:text-heading"
          >
            <Lock size={12} aria-hidden="true" />
            Admin
          </Link>
        </div>
      </div>
    </footer>
  )
}
