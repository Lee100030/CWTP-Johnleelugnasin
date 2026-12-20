import { useEffect, useState } from 'react'
import { Copy, X } from 'lucide-react'

export default function SupportModal({ mode, profile, support, onClose, onDonate }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!mode) return undefined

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
  }, [mode, onClose])

  if (!mode) return null

  const isDonate = mode === 'donate'
  const title = isDonate ? support?.donateButton || 'Donate' : 'Work with me in mission'

  async function copyAccountNumber() {
    try {
      await navigator.clipboard.writeText(support?.bank?.accountNumber || '')
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/55 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="support-modal-title"
      onClick={onClose}
    >
      <div
        className="surface-card relative max-h-[88vh] w-full max-w-lg overflow-y-auto rounded-[1.6rem] p-6 text-left sm:p-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="absolute top-4 right-4 rounded-full bg-paper p-2 text-ink"
          onClick={onClose}
        >
          <X size={18} aria-hidden="true" />
          <span className="sr-only">Close</span>
        </button>

        <h2 id="support-modal-title" className="pr-10 font-display text-3xl text-heading">
          {title}
        </h2>

        {isDonate ? (
          <div className="mt-5 space-y-3 text-ink">
            <p className="text-sm font-semibold tracking-[0.14em] text-navy uppercase">
              {support?.bank?.name}
            </p>
            <p>
              Account Name: <span className="font-medium">{support?.bank?.accountName}</span>
            </p>
            <p>
              Please note missionary name:{' '}
              <span className="font-medium">{profile?.name || 'Johnlee Lugnasin'}</span>
            </p>
            <p>
              {support?.bank?.accountType}#:{' '}
              <span className="font-medium tracking-wide whitespace-nowrap">
                {support?.bank?.accountNumber}
              </span>
            </p>
            <button type="button" className="btn-outline mt-2" onClick={copyAccountNumber}>
              <Copy size={16} aria-hidden="true" />
              {copied ? 'Account number copied' : 'Copy account number'}
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-4 text-ink">
            <blockquote className="border-l-2 border-gold pl-4">
              <p className="font-display text-xl leading-8 text-heading">
                {support?.verse || '“The harvest is plentiful, but the workers are few.”'}
              </p>
              <p className="mt-1 text-sm text-muted">{support?.verseRef || '(Matthew 9:37)'}</p>
            </blockquote>
            <p>{support?.invitation}</p>
            <p>
              {support?.questionPrompt || 'If you have another question, please contact me on'}{' '}
              <a
                href={support?.facebookUrl}
                className="font-medium text-navy underline-offset-4 hover:underline"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
              .
            </p>
            <div className="flex justify-center pt-2">
              <button type="button" className="btn-brand" onClick={onDonate}>
                {support?.donateButton || 'Donate'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
