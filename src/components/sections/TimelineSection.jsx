import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import LightboxModal from '../ui/LightboxModal.jsx'

function EraPhotos({ era, onOpen }) {
  if (era.photos?.length) {
    return (
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {era.photos.map((photo, photoIndex) => (
          <button
            key={photo.url || photoIndex}
            type="button"
            className="photo-lift overflow-hidden rounded-2xl border border-line"
            onClick={() => onOpen(era.photos, photoIndex)}
          >
            <img
              src={photo.url}
              alt={photo.alt || `${era.title} photo ${photoIndex + 1}`}
              className="aspect-[4/3] w-full object-cover"
            />
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="mt-5 rounded-2xl border border-dashed border-line px-4 py-8 text-center text-sm text-muted">
      Photos for this area will appear here once they are added.
    </div>
  )
}

export default function TimelineSection({ timeline, siteContent }) {
  const reduceMotion = useReducedMotion()
  const [lightbox, setLightbox] = useState({ photos: [], index: -1 })

  return (
    <section id="timeline" className="scroll-mt-28 pt-16 sm:pt-20">
      <p className="section-kicker">2018 – Present</p>
      <h2 className="mt-4 font-display text-3xl text-heading sm:text-4xl">
        {siteContent?.timelineTitle || 'Mission timeline'}
      </h2>

      <ol className="mt-8 grid gap-4">
        {timeline.map((era, eraIndex) => (
          <motion.li
            key={era.id}
            className="surface-card rounded-[1.5rem] p-5 sm:p-6"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.4, delay: eraIndex * 0.04 }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="timeline-index">0{eraIndex + 1}</p>
              <p className="rounded-full border border-line px-3 py-1 text-xs font-semibold tracking-[0.14em] text-stone uppercase">
                {era.years}
              </p>
            </div>
            <h3 className="mt-3 font-display text-2xl text-heading sm:text-3xl">{era.title}</h3>
            {era.id === 'maly' ? (
              <p className="mt-2 text-sm text-muted">Head of ICT, Companion With The Poor</p>
            ) : null}
            <p className="mt-3 max-w-2xl text-muted">{era.story}</p>
            <EraPhotos era={era} onOpen={(photos, index) => setLightbox({ photos, index })} />
          </motion.li>
        ))}
      </ol>

      <LightboxModal
        photos={lightbox.photos}
        index={lightbox.index}
        onClose={() => setLightbox({ photos: [], index: -1 })}
        onIndexChange={(index) => setLightbox((current) => ({ ...current, index }))}
      />
    </section>
  )
}
