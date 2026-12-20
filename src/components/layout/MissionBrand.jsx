import { useState } from 'react'
import SupportModal from '../ui/SupportModal.jsx'

export default function MissionBrand({ profile, siteContent, support }) {
  const [mode, setMode] = useState(null)
  const [modalKey, setModalKey] = useState(0)

  function openMode(nextMode) {
    setModalKey((current) => current + 1)
    setMode(nextMode)
  }

  return (
    <section className="px-4 pt-8 sm:px-6" aria-labelledby="mission-brand-title">
      <div className="mission-brand mx-auto max-w-6xl overflow-hidden rounded-[1.8rem] px-6 py-10 text-center sm:px-10 sm:py-12">
        <h2 id="mission-brand-title" className="font-display text-4xl text-heading sm:text-5xl">
          {siteContent?.brandTitle || 'Be part of our mission'}
        </h2>
        <p className="mt-4 font-display text-2xl text-navy sm:text-3xl">
          {siteContent?.brandLead || 'I can’t do this alone.'}
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-ink sm:text-lg">
          {siteContent?.brandBody ||
            'Send us as your missionaries for the poor and share the gospel.'}
        </p>
        <button type="button" className="btn-brand mt-7" onClick={() => openMode('mission')}>
          {siteContent?.brandButton || 'Work with me in mission'}
        </button>
      </div>

      <SupportModal
        key={modalKey}
        mode={mode}
        profile={profile}
        support={support}
        onClose={() => setMode(null)}
        onDonate={() => openMode('donate')}
      />
    </section>
  )
}
