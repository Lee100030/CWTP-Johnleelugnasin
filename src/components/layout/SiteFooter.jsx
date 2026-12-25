export default function SiteFooter({ profile, siteContent }) {
  return (
    <footer className="mt-10 border-t border-line py-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/media/cwtp-logo.png"
            alt="Companion With The Poor"
            className="h-11 w-11 object-contain"
          />
          <p className="text-sm text-muted">{siteContent?.footerOrg || 'Companion With The Poor'}</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm">
          {(profile?.socials || []).map((social) => (
            <a
              key={social.id || social.href}
              href={social.href}
              className="text-stone underline-offset-4 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
