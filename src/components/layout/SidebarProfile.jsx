import { MapPin } from 'lucide-react'

export default function SidebarProfile({ profile }) {
  return (
    <section className="border-b border-line bg-paper">
      <div className="mx-auto max-w-3xl px-5 py-12 text-center sm:py-16">
        <p className="text-sm font-medium tracking-[0.18em] text-brand uppercase">
          {profile.tagline || 'Missionary'}
        </p>
        <h1 className="mt-3 text-4xl font-medium text-heading sm:text-5xl">{profile.name}</h1>
        <p className="mt-4 text-lg text-ink">{profile.title}</p>
        <p className="mt-3 inline-flex items-center justify-center gap-2 text-base text-muted">
          <MapPin size={16} className="shrink-0" aria-hidden="true" />
          {profile.location}
        </p>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-muted">{profile.bio}</p>
      </div>
    </section>
  )
}
