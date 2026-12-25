import { useEffect, useState } from 'react'
import {
  deleteMissionEra,
  deleteStoredFile,
  saveMissionEra,
  uploadFile,
} from '../../services/firestoreService.js'
import { Field, inputClass, ProgressBar, StatusMessage } from './fields.jsx'

const emptyEra = {
  id: '',
  years: '',
  title: '',
  story: '',
  photos: [],
  order: 0,
}

export default function TimelineManager({ timeline, onChanged }) {
  const [eras, setEras] = useState(timeline)
  const [draft, setDraft] = useState(emptyEra)
  const [status, setStatus] = useState(null)
  const [progress, setProgress] = useState(null)

  useEffect(() => {
    setEras(timeline)
  }, [timeline])

  function editEra(era) {
    setDraft({ ...era, photos: era.photos || [] })
  }

  async function saveDraft(event) {
    event.preventDefault()
    const result = await saveMissionEra({
      ...draft,
      order: draft.order || eras.length + 1,
    })
    setStatus({ ok: result.ok, message: result.ok ? 'Mission era saved.' : result.error })
    if (result.ok) {
      setDraft(emptyEra)
      onChanged?.()
    }
  }

  async function removeEra(era) {
    const result = await deleteMissionEra(era.id)
    setStatus({ ok: result.ok, message: result.ok ? 'Mission era deleted.' : result.error })
    if (result.ok) onChanged?.()
  }

  async function moveEra(index, direction) {
    const next = [...eras]
    const target = index + direction
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    const updated = next.map((era, eraIndex) => ({ ...era, order: eraIndex + 1 }))
    setEras(updated)
    const results = await Promise.all(updated.map((era) => saveMissionEra(era)))
    const failed = results.find((result) => !result.ok)
    setStatus({
      ok: !failed,
      message: failed ? failed.error : 'Timeline order saved.',
    })
    if (!failed) onChanged?.()
  }

  async function uploadPhotos(event) {
    const files = [...(event.target.files || [])]
    if (!files.length) return
    const eraId = draft.id || `era-${Date.now()}`
    const uploaded = []

    for (const file of files) {
      setProgress(0)
      const result = await uploadFile(file, `mission/${eraId}/${Date.now()}-${file.name}`, setProgress)
      if (!result.ok) {
        setProgress(null)
        setStatus({ ok: false, message: result.error })
        return
      }
      uploaded.push({ url: result.url, path: result.path, alt: file.name })
    }

    setProgress(null)
    setDraft((current) => ({
      ...current,
      id: current.id || eraId,
      photos: [...(current.photos || []), ...uploaded],
    }))
    setStatus({ ok: true, message: 'Photos uploaded. Save the era to publish them.' })
  }

  async function removePhoto(photo) {
    if (photo.path) {
      await deleteStoredFile(photo.path)
    }
    setDraft((current) => ({
      ...current,
      photos: current.photos.filter((item) => item.url !== photo.url),
    }))
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-3">
        {eras.map((era, index) => (
          <article key={era.id} className="rounded-2xl border border-line bg-panel p-4">
            <p className="text-xs text-muted">{era.years}</p>
            <h3 className="mt-1 font-medium">{era.title}</h3>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <button type="button" onClick={() => editEra(era)}>
                Edit
              </button>
              <button type="button" onClick={() => moveEra(index, -1)}>
                Up
              </button>
              <button type="button" onClick={() => moveEra(index, 1)}>
                Down
              </button>
              <button type="button" onClick={() => removeEra(era)}>
                Delete
              </button>
            </div>
          </article>
        ))}
        <button
          type="button"
          className="text-sm underline-offset-4 hover:underline"
          onClick={() => setDraft({ ...emptyEra, order: eras.length + 1 })}
        >
          Add era
        </button>
      </div>

      <form className="space-y-4" onSubmit={saveDraft}>
        <Field label="Years">
          <input className={inputClass} value={draft.years} onChange={(e) => setDraft({ ...draft, years: e.target.value })} />
        </Field>
        <Field label="Area name">
          <input className={inputClass} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        </Field>
        <Field label="Reflection / story">
          <textarea
            className={inputClass}
            rows="5"
            value={draft.story}
            onChange={(e) => setDraft({ ...draft, story: e.target.value })}
          />
        </Field>
        <Field label="Upload mission photos">
          <input className="text-sm" type="file" accept="image/*" multiple onChange={uploadPhotos} />
        </Field>
        <ProgressBar value={progress} />
        <div className="grid grid-cols-3 gap-2">
          {(draft.photos || []).map((photo) => (
            <div key={photo.url} className="overflow-hidden rounded-xl border border-line">
              <img src={photo.url} alt={photo.alt || ''} className="aspect-square w-full object-cover" />
              <button type="button" className="w-full py-1 text-xs" onClick={() => removePhoto(photo)}>
                Delete photo
              </button>
            </div>
          ))}
        </div>
        <button type="submit" className="btn-brand">
          Save era
        </button>
        <StatusMessage status={status} />
      </form>
    </div>
  )
}
