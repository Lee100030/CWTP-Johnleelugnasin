import { useState } from 'react'
import { Play } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import LightboxModal from '../ui/LightboxModal.jsx'
import VideoPlayerModal from '../ui/VideoPlayerModal.jsx'

const eraColors = ['#cba53a', '#007540', '#003c6e', '#9d2719']

function photoAspect(photo) {
  if (photo.ratio === '3/2') return 'aspect-[3/2]'
  if (photo.wide) return 'aspect-[2/1]'
  return 'aspect-[4/3]'
}

function EraPhotos({ era, onOpen }) {
  if (era.photos?.length) {
    return (
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {era.photos.map((photo, photoIndex) => (
          <button
            key={photo.url || photoIndex}
            type="button"
            className="overflow-hidden rounded-2xl"
            onClick={() => onOpen(era.photos, photoIndex)}
          >
            <img
              src={photo.url}
              alt={photo.alt || `${era.title} photo ${photoIndex + 1}`}
              className={`${photoAspect(photo)} w-full object-cover transition duration-300 hover:scale-[1.02]`}
            />
          </button>
        ))}
      </div>
    )
  }

  return (
    <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {[0, 1, 2].map((slot) => (
        <div
          key={slot}
          className="grid aspect-[4/3] place-items-center rounded-2xl border border-dashed border-line bg-paper px-3 text-center text-sm text-muted"
        >
          Mission photo placeholder
        </div>
      ))}
    </div>
  )
}

export default function MissionWorkTab({ timeline, videos, siteContent }) {
  const reduceMotion = useReducedMotion()
  const [lightbox, setLightbox] = useState({ photos: [], index: -1 })
  const [activeVideo, setActiveVideo] = useState(null)
  const graduation = timeline.find((era) => era.id === 'mit-graduation')
  const missionEras = timeline.filter((era) => era.id !== 'mit-graduation')

  function openLightbox(photos, index) {
    setLightbox({ photos, index })
  }

  return (
    <div>
      {graduation ? (
        <motion.section
          className="surface-card mb-14 rounded-[1.5rem] p-5 sm:p-6"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4 }}
        >
          <p className="text-sm font-semibold tracking-[0.14em] text-gold uppercase">
            {graduation.years}
          </p>
          <h2 className="mt-2 font-display text-3xl text-heading sm:text-4xl">{graduation.title}</h2>
          <p className="mt-3 max-w-2xl text-muted">{graduation.story}</p>
          <EraPhotos era={graduation} onOpen={openLightbox} />
        </motion.section>
      ) : null}

      <h2 className="font-display text-3xl text-heading sm:text-4xl">
        {siteContent?.timelineTitle || 'Mission timeline'}
      </h2>

      <ol className="relative mt-10 space-y-10 pl-7 sm:pl-9">
        <span className="timeline-rail absolute top-2 bottom-2 left-[0.4rem] w-1 rounded-full sm:left-[0.55rem]" />
        {missionEras.map((era, eraIndex) => (
          <motion.li
            key={era.id}
            className="surface-card relative rounded-[1.5rem] p-5 sm:p-6"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: eraIndex * 0.04 }}
          >
            <span
              className="absolute top-7 -left-[1.85rem] h-3.5 w-3.5 rounded-full border-2 border-paper sm:-left-[2.15rem]"
              style={{ background: eraColors[eraIndex % eraColors.length] }}
            />
            <p
              className="text-sm font-semibold tracking-[0.14em] uppercase"
              style={{ color: eraColors[eraIndex % eraColors.length] }}
            >
              {era.years}
            </p>
            <h3 className="mt-2 font-display text-3xl text-heading">{era.title}</h3>
            <p className="mt-3 max-w-2xl text-muted">{era.story}</p>

            <EraPhotos era={era} onOpen={openLightbox} />
          </motion.li>
        ))}
      </ol>

      <section className="mt-16">
        <p className="text-xs font-semibold tracking-[0.2em] text-green uppercase">
          {siteContent?.youthCampEyebrow || 'Youth Camp'}
        </p>
        <h3 className="mt-3 font-display text-4xl text-heading">
          {siteContent?.youthCampTitle || 'Camp videos'}
        </h3>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {videos.map((video) => (
            <button
              key={video.id}
              type="button"
              className="surface-card overflow-hidden rounded-[1.5rem] text-left"
              onClick={() => setActiveVideo(video)}
            >
              <div className="relative grid aspect-video place-items-center bg-[linear-gradient(135deg,rgba(203,165,58,0.18),rgba(0,60,110,0.12))]">
                {video.thumbnailUrl ? (
                  <img src={video.thumbnailUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-sm text-muted">{video.campName || 'Youth Camp'}</span>
                )}
                <span className="absolute grid h-12 w-12 place-items-center rounded-full bg-[linear-gradient(135deg,#9d2719,#cba53a)] text-white shadow-lg">
                  <Play size={18} aria-hidden="true" />
                </span>
              </div>
              <div className="p-4">
                <p className="text-sm tracking-[0.12em] text-muted uppercase">
                  {[video.campName, video.year].filter(Boolean).join(' · ') || 'Youth Camp'}
                </p>
                <h4 className="mt-1 text-xl font-medium text-heading">{video.title}</h4>
                {video.description ? <p className="mt-2 text-sm text-muted">{video.description}</p> : null}
              </div>
            </button>
          ))}
        </div>
      </section>

      <LightboxModal
        photos={lightbox.photos}
        index={lightbox.index}
        onClose={() => setLightbox({ photos: [], index: -1 })}
        onIndexChange={(index) => setLightbox((current) => ({ ...current, index }))}
      />
      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </div>
  )
}
