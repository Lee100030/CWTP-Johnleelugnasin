import { MapPin } from 'lucide-react'

export default function HeroProfile({ profile }) {
  const portraitUrl = profile.photoUrl || profile.coverUrl || '/media/cover-mission-walk.jpg'
  const mono = profile.photoMono === true

  function scrollToSupport(event) {
    event.preventDefault()
    document.getElementById('support')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function scrollToStory(event) {
    event.preventDefault()
    document.getElementById('story')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="grid items-center gap-10 pt-10 pb-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] lg:gap-14 lg:pt-16">
      <div>
        <p className="section-kicker">{profile.title || 'Missionary IT'}</p>
        <h1 className="mt-5 max-w-xl font-display text-5xl leading-[0.95] font-semibold tracking-tight text-heading sm:text-6xl lg:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink">{profile.subtitle || 'Head of ICT · Companion With The Poor'}</p>
        <p className="mt-3 inline-flex items-start gap-2 text-sm text-muted">
          <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
          {profile.location}
        </p>
        <p className="mt-5 max-w-xl text-base leading-8 text-muted">{profile.bio}</p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <a href="#support" className="btn-glow" onClick={scrollToSupport}>
            Partner With Me
          </a>
          <a href="#story" className="btn-outline" onClick={scrollToStory}>
            Read the journey
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          {(profile.socials || []).map((social) => (
            <a
              key={social.id || social.href}
              href={social.href}
              className="text-sm text-stone underline-offset-4 hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      <div className={`hero-frame ${mono ? 'is-mono' : ''}`}>
        <img
          src={portraitUrl}
          alt={`${profile.name} in the mission field`}
          className="aspect-[4/5] w-full object-cover object-[48%_72%]"
        />
      </div>
    </section>
  )
}
