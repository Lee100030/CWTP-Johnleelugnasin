import { useEffect } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

export default function LightboxModal({ photos, index, onClose, onIndexChange }) {
  const photo = photos[index]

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

  if (!photo) return null

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={photo.alt || 'Mission photo'}
      onClick={onClose}
    >
      <button
        type="button"
        className="absolute top-4 right-4 rounded-full bg-white p-2 text-ink"
        onClick={onClose}
      >
        <X size={18} aria-hidden="true" />
        <span className="sr-only">Close photo</span>
      </button>

      {photos.length > 1 ? (
        <>
          <button
            type="button"
            className="absolute left-4 rounded-full bg-white p-2 text-ink"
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
            className="absolute right-4 rounded-full bg-white p-2 text-ink"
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

      <figure className="max-h-[88vh] max-w-5xl" onClick={(event) => event.stopPropagation()}>
        <img
          src={photo.url}
          alt={photo.alt || 'Mission photo'}
          className="max-h-[80vh] w-full object-contain"
        />
        {photo.alt ? <figcaption className="mt-3 text-center text-sm text-white">{photo.alt}</figcaption> : null}
      </figure>
    </div>
  )
}
