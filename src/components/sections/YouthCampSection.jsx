import { useState } from 'react'
import { Play } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import VideoPlayerModal from '../ui/VideoPlayerModal.jsx'

export default function YouthCampSection({ videos, siteContent }) {
  const reduceMotion = useReducedMotion()
  const [activeVideo, setActiveVideo] = useState(null)

  return (
    <section id="videos" className="scroll-mt-28 pt-16 sm:pt-20">
      <p className="section-kicker">
        {siteContent?.youthCampEyebrow || 'Youth Camp'}
      </p>
      <h2 className="mt-4 font-display text-3xl text-heading sm:text-4xl">
        {siteContent?.youthCampTitle || 'Camp videos'}
      </h2>

      {videos.length ? (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {videos.map((video, index) => (
            <motion.button
              key={video.id}
              type="button"
              className="photo-lift surface-card overflow-hidden rounded-[1.5rem] text-left"
              onClick={() => setActiveVideo(video)}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
            >
              <div className="relative grid aspect-video place-items-center bg-panel">
                {video.thumbnailUrl ? (
                  <img src={video.thumbnailUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  <span className="text-sm text-muted">{video.campName || 'Youth Camp'}</span>
                )}
                <span className="play-btn absolute grid h-12 w-12 place-items-center rounded-full">
                  <Play size={18} aria-hidden="true" />
                </span>
                <span className="absolute top-3 left-3 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 text-[0.7rem] tracking-[0.12em] text-white uppercase">
                  {[video.year, video.duration].filter(Boolean).join(' · ') || video.campName || 'Youth Camp'}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-lg font-medium text-heading">{video.title}</h3>
                {video.description ? <p className="mt-2 text-sm text-muted">{video.description}</p> : null}
              </div>
            </motion.button>
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-2xl border border-dashed border-line px-4 py-10 text-center text-sm text-muted">
          Youth Camp videos will appear here once they are added.
        </div>
      )}

      <VideoPlayerModal video={activeVideo} onClose={() => setActiveVideo(null)} />
    </section>
  )
}
