import { ExternalLink } from 'lucide-react'

function byType(items, type) {
  return items.filter((item) => item.type === type)
}

export default function ProfessionalTab({ items, siteContent }) {
  const education = byType(items, 'education')
  const roles = byType(items, 'role')
  const skills = byType(items, 'skill')
  const projects = byType(items, 'project')
  const creative = byType(items, 'creative')

  return (
    <div className="space-y-14">
      <header className="max-w-3xl">
        <p className="pro-muted text-xs font-medium tracking-[0.22em] uppercase">
          {siteContent?.professionalEyebrow || 'Professional'}
        </p>
        <h2 className="pro-display mt-3 text-6xl leading-none sm:text-7xl">
          {siteContent?.professionalTitle || 'Work and study'}
        </h2>
      </header>

      <Section title={siteContent?.educationTitle || 'Education'}>
        <div className="space-y-4">
          {education.map((item) => (
            <article key={item.id} className="pro-card rounded-2xl p-5">
              <h3 className="text-xl font-medium">{item.title}</h3>
              {item.subtitle ? <p className="pro-muted mt-1 text-sm">{item.subtitle}</p> : null}
              {item.description ? <p className="mt-3 text-sm text-[#fcfcfa]/80">{item.description}</p> : null}
            </article>
          ))}
        </div>
      </Section>

      <Section title={siteContent?.rolesTitle || 'Roles'}>
        <div className="grid gap-4 md:grid-cols-2">
          {roles.map((item) => (
            <article key={item.id} className="pro-card rounded-2xl p-5">
              <h3 className="text-xl font-medium">{item.title}</h3>
              {item.subtitle ? <p className="pro-muted mt-1 text-sm">{item.subtitle}</p> : null}
              {item.description ? <p className="mt-3 text-sm text-[#fcfcfa]/80">{item.description}</p> : null}
              {item.url ? (
                <a
                  href={item.url}
                  className="mt-4 inline-flex items-center gap-2 text-sm underline-offset-4 hover:underline"
                >
                  Visit site
                  <ExternalLink size={14} aria-hidden="true" />
                </a>
              ) : null}
            </article>
          ))}
        </div>
      </Section>

      <Section title={siteContent?.stackTitle || 'Software and IT stack'}>
        <ul className="flex flex-wrap gap-2">
          {skills.map((item) => (
            <li key={item.id} className="pro-chip rounded-full px-3 py-1 text-sm">
              {item.title}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={siteContent?.projectTitle || 'Featured software project'}>
        <div className="space-y-4">
          {projects.map((item) => (
            <FeaturedCard key={item.id} item={item} />
          ))}
        </div>
      </Section>

      <Section title={siteContent?.creativeTitle || 'Featured creative work'}>
        <div className="grid gap-4 md:grid-cols-2">
          {creative.map((item) => (
            <FeaturedCard key={item.id} item={item} />
          ))}
        </div>
      </Section>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <section>
      <h3 className="pro-display mb-5 text-4xl leading-none">{title}</h3>
      {children}
    </section>
  )
}

function FeaturedCard({ item }) {
  return (
    <article className="pro-card overflow-hidden rounded-2xl">
      {item.imageUrl ? (
        <img src={item.imageUrl} alt="" className="aspect-[16/9] w-full object-cover" />
      ) : (
        <div className="pro-muted grid aspect-[16/9] place-items-center bg-black text-sm">{item.title}</div>
      )}
      <div className="p-5">
        <h4 className="text-xl font-medium">{item.title}</h4>
        {item.subtitle ? <p className="pro-muted mt-1 text-sm">{item.subtitle}</p> : null}
        {item.description ? <p className="mt-3 text-sm text-[#fcfcfa]/80">{item.description}</p> : null}
        {item.tags?.length ? (
          <ul className="mt-4 flex flex-wrap gap-2">
            {item.tags.map((tag) => (
              <li key={tag} className="pro-chip rounded-full px-3 py-1 text-xs">
                {tag}
              </li>
            ))}
          </ul>
        ) : null}
        {item.url ? (
          <a
            href={item.url}
            className="mt-4 inline-flex items-center gap-2 text-sm underline-offset-4 hover:underline"
          >
            Open project
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        ) : null}
      </div>
    </article>
  )
}
