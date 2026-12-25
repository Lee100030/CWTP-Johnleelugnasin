import { useEffect } from 'react'
import { X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { parseVideoSource } from '../../utils/video.js'

export default function VideoPlayerModal({ video, onClose }) {
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!video) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [video, onClose])

  const source = parseVideoSource(video?.videoUrl, video?.sourceType)

  return (
    <AnimatePresence>
      {video ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-title"
          onClick={onClose}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="surface-card w-full max-w-4xl overflow-hidden rounded-[1.4rem] text-ink"
            onClick={(event) => event.stopPropagation()}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-4 py-3">
              <h2 id="video-title" className="text-base font-medium text-heading">
                {video.title}
              </h2>
              <button type="button" className="rounded-full border border-line p-2" onClick={onClose}>
                <X size={18} aria-hidden="true" />
                <span className="sr-only">Close video</span>
              </button>
            </div>

            <div className="bg-black">
              {source.kind === 'file' ? (
                <video className="aspect-video w-full" src={source.src} controls autoPlay playsInline />
              ) : null}
              {source.kind === 'embed' ? (
                <iframe
                  title={video.title}
                  src={source.src}
                  className="aspect-video w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : null}
              {source.kind === 'empty' ? (
                <div className="grid aspect-video place-items-center bg-panel px-6 text-center text-muted">
                  This video is ready for an upload or link from /admin.
                </div>
              ) : null}
            </div>

            <div className="px-4 py-4">
              <p className="text-sm text-muted">
                {[video.campName, video.year, video.duration].filter(Boolean).join(' · ')}
              </p>
              {video.description ? <p className="mt-2 text-sm text-ink">{video.description}</p> : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
