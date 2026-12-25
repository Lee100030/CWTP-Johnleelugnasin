import { useState } from 'react'
import { Copy } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { formatPesos } from '../../data/normalize.js'

export default function SupportSection({ support, profile }) {
  const reduceMotion = useReducedMotion()
  const [toast, setToast] = useState('')
  const goal = Number(support?.goalPesos) || 30000
  const current = Number(support?.currentAmount) || 0
  const partnersNeeded = Number(support?.partnersNeeded) || 6
  const partnerAmount = Number(support?.partnerAmount) || 5000
  const filledFromAmount = Math.min(partnersNeeded, Math.floor(current / partnerAmount))
  const partnersFilled = Math.min(partnersNeeded, Number(support?.partnersFilled) || filledFromAmount)
  const progress = Math.min(100, Math.round((current / goal) * 100))

  async function copyValue(value, label) {
    if (!value) return
    try {
      await navigator.clipboard.writeText(value)
      setToast(`${label} copied`)
      window.setTimeout(() => setToast(''), 1800)
    } catch {
      setToast('Copy failed')
      window.setTimeout(() => setToast(''), 1800)
    }
  }

  return (
    <motion.section
      id="support"
      className="scroll-mt-28 pt-16 pb-8 sm:pt-20"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
    >
      <div className="surface-card rounded-[1.6rem] p-5 sm:p-8">
        <p className="section-kicker">Support</p>
        <p className="mt-5 font-display text-2xl leading-snug text-heading sm:text-3xl">
          {support?.verse || '“The harvest is plentiful, but the workers are few.”'}
        </p>
        <p className="mt-2 text-sm tracking-[0.08em] text-muted uppercase">
          {support?.verseRef || '(Matthew 9:37)'}
        </p>
        <h2 className="mt-6 font-display text-3xl text-heading sm:text-4xl">
          {support?.heading || 'Partner with My Mission'}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-8 text-muted">{support?.invitation}</p>

        <div className="mt-8">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <p className="text-sm text-muted">Fundraising goal</p>
            <p className="font-display text-2xl text-heading">
              {formatPesos(current)} <span className="text-muted">/ {formatPesos(goal)}</span>
            </p>
          </div>
          <div className="goal-track mt-3 h-2 overflow-hidden rounded-full">
            <div className="goal-fill h-full rounded-full" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Array.from({ length: partnersNeeded }, (_, index) => {
            const filled = index < partnersFilled
            return (
              <div
                key={`partner-${index + 1}`}
                className={`rounded-2xl border px-3 py-4 ${
                  filled ? 'partner-slot is-filled' : 'border-line bg-transparent'
                }`}
              >
                <p className="text-xs tracking-[0.14em] text-muted uppercase">Partner {index + 1}</p>
                <p className="mt-2 text-sm text-ink">{formatPesos(partnerAmount)}</p>
                <p className="mt-1 text-xs text-muted">{filled ? 'Filled' : 'Open'}</p>
              </div>
            )
          })}
        </div>

        <div className="mt-8 grid gap-3">
          {(support?.payments || []).map((payment) => (
            <div key={payment.id} className="rounded-2xl border border-line p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold tracking-[0.12em] text-stone uppercase">{payment.label}</p>
                  <p className="mt-2 text-sm text-muted">
                    {payment.accountName || 'Add account name in /admin'}
                  </p>
                  <p className="mt-1 font-medium tracking-wide text-ink">
                    {payment.accountNumber || 'Add account number in /admin'}
                  </p>
                  {payment.note ? <p className="mt-2 text-xs leading-6 text-muted">{payment.note}</p> : null}
                </div>
                <button
                  type="button"
                  className="btn-outline"
                  disabled={!payment.accountNumber}
                  onClick={() => copyValue(payment.accountNumber, payment.label)}
                >
                  <Copy size={15} aria-hidden="true" />
                  Copy
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-sm text-muted">
          {support?.questionPrompt || 'If you have another question, please contact me on'}{' '}
          <a
            href={support?.facebookUrl}
            className="text-stone underline-offset-4 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Facebook
          </a>
          {profile?.name ? ` · ${profile.name}` : ''}.
        </p>
      </div>

      {toast ? (
        <div className="copy-toast" role="status">
          {toast === 'Copy failed' ? toast : 'Copied!'}
        </div>
      ) : null}
    </motion.section>
  )
}
