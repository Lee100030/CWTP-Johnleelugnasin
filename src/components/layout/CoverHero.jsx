import { MapPin } from 'lucide-react'

export default function CoverHero({ profile }) {
  const coverUrl = profile.coverUrl || '/media/cover-mission-walk.jpg'

  return (
    <section className="px-4 pt-5 sm:px-6">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] shadow-[0_24px_60px_rgba(20,32,42,0.14)]">
        <img
          src={coverUrl}
          alt="Mission team walking through a neighborhood street"
          className="h-[42svh] w-full object-cover object-[center_62%] sm:h-[54svh]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(251,247,240,0.08),transparent_38%,rgba(251,247,240,0.55))]" />
        <div className="clover-stripe absolute inset-x-0 bottom-0 h-1.5" />
      </div>

      <div className="relative z-10 mx-auto -mt-16 max-w-3xl px-1 sm:-mt-20">
        <div className="identity-card rounded-[1.8rem] px-6 py-8 text-center sm:px-10">
          <p className="text-xs font-semibold tracking-[0.22em] text-brand uppercase">
            {profile.tagline || 'Missionary'}
          </p>
          <h1 className="mt-3 font-display text-4xl text-heading sm:text-5xl">{profile.name}</h1>
          <p className="mt-3 text-base text-ink sm:text-lg">{profile.title}</p>
          <p className="mt-3 inline-flex items-center justify-center gap-2 text-sm text-muted">
            <MapPin size={16} className="shrink-0 text-green" aria-hidden="true" />
            {profile.location}
          </p>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-muted sm:text-base">{profile.bio}</p>
        </div>
      </div>
    </section>
  )
}
