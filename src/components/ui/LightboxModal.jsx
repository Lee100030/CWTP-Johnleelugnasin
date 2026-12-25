import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function LightboxModal({ photos, index, onClose, onIndexChange }) {
  const photo = photos[index]
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!photo) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault()
        onIndexChange((index + 1) % photos.length)
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        onIndexChange((index - 1 + photos.length) % photos.length)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [photo, index, photos.length, onClose, onIndexChange])

  return (
    <AnimatePresence>
      {photo ? (
        <motion.div
          className="overlay-scrim fixed inset-0 z-50 grid place-items-center p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={photo.alt || 'Mission photo'}
          onClick={onClose}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <button
            type="button"
            className="overlay-btn absolute top-4 right-4 rounded-full p-2"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
            <span className="sr-only">Close photo</span>
          </button>

          {photos.length > 1 ? (
            <>
              <button
                type="button"
                className="overlay-btn absolute left-3 rounded-full p-2 sm:left-4"
                onClick={(event) => {
                  event.stopPropagation()
                  onIndexChange((index - 1 + photos.length) % photos.length)
                }}
              >
                <ChevronLeft size={18} aria-hidden="true" />
                <span className="sr-only">Previous photo</span>
              </button>
              <button
                type="button"
                className="overlay-btn absolute right-3 rounded-full p-2 sm:right-4"
                onClick={(event) => {
                  event.stopPropagation()
                  onIndexChange((index + 1) % photos.length)
                }}
              >
                <ChevronRight size={18} aria-hidden="true" />
                <span className="sr-only">Next photo</span>
              </button>
            </>
          ) : null}

          <motion.figure
            className="max-h-[88vh] w-full max-w-5xl"
            onClick={(event) => event.stopPropagation()}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <img
              src={photo.url}
              alt={photo.alt || 'Mission photo'}
              className="max-h-[80vh] w-full object-contain"
            />
            {photo.alt ? <figcaption className="overlay-caption mt-3 text-center text-sm">{photo.alt}</figcaption> : null}
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}
