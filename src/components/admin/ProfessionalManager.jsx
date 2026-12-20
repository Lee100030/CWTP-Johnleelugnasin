import { useState } from 'react'
import {
  deleteProfessionalItem,
  saveProfessionalItem,
  uploadFile,
} from '../../services/firestoreService.js'
import { Field, inputClass, ProgressBar, StatusMessage } from './fields.jsx'

const emptyItem = {
  id: '',
  type: 'project',
  title: '',
  subtitle: '',
  description: '',
  url: '',
  imageUrl: '',
  tags: '',
  order: 0,
}

export default function ProfessionalManager({ items, onChanged }) {
  const [list] = useState(items)
  const [draft, setDraft] = useState(emptyItem)
  const [status, setStatus] = useState(null)
  const [progress, setProgress] = useState(null)

  async function uploadImage(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setProgress(0)
    const result = await uploadFile(file, `professional/${Date.now()}-${file.name}`, setProgress)
    setProgress(null)
    if (!result.ok) {
      setStatus({ ok: false, message: result.error })
      return
    }
    setDraft((current) => ({ ...current, imageUrl: result.url }))
    setStatus({ ok: true, message: 'Image uploaded. Save the item to publish it.' })
  }

  function editItem(item) {
    setDraft({
      ...item,
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : item.tags || '',
    })
  }

  async function saveDraft(event) {
    event.preventDefault()
    const result = await saveProfessionalItem({
      ...draft,
      order: draft.order || list.length + 1,
    })
    setStatus({ ok: result.ok, message: result.ok ? 'Professional item saved.' : result.error })
    if (result.ok) {
      setDraft(emptyItem)
      onChanged?.()
    }
  }

  async function removeItem(item) {
    const result = await deleteProfessionalItem(item.id)
    setStatus({ ok: result.ok, message: result.ok ? 'Professional item deleted.' : result.error })
    if (result.ok) onChanged?.()
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-3">
        {list.map((item) => (
          <article key={item.id} className="rounded-2xl border border-line bg-panel p-4">
            <p className="text-xs tracking-wide text-muted uppercase">{item.type}</p>
            <h3 className="mt-1 font-medium">{item.title}</h3>
            <div className="mt-3 flex gap-3 text-sm">
              <button type="button" onClick={() => editItem(item)}>
                Edit
              </button>
              <button type="button" onClick={() => removeItem(item)}>
                Delete
              </button>
            </div>
          </article>
        ))}
        <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={() => setDraft(emptyItem)}>
          Add item
        </button>
      </div>

      <form className="space-y-4" onSubmit={saveDraft}>
        <Field label="Type">
          <select
            className={inputClass}
            value={draft.type}
            onChange={(e) => setDraft({ ...draft, type: e.target.value })}
          >
            <option value="education">Education</option>
            <option value="role">Role</option>
            <option value="skill">Skill</option>
            <option value="project">Project</option>
            <option value="creative">Creative</option>
          </select>
        </Field>
        <Field label="Title">
          <input className={inputClass} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        </Field>
        <Field label="Subtitle">
          <input
            className={inputClass}
            value={draft.subtitle}
            onChange={(e) => setDraft({ ...draft, subtitle: e.target.value })}
          />
        </Field>
        <Field label="Description">
          <textarea
            className={inputClass}
            rows="4"
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          />
        </Field>
        <Field label="URL">
          <input className={inputClass} value={draft.url} onChange={(e) => setDraft({ ...draft, url: e.target.value })} />
        </Field>
        <Field label="Image URL">
          <input
            className={inputClass}
            value={draft.imageUrl}
            onChange={(e) => setDraft({ ...draft, imageUrl: e.target.value })}
          />
        </Field>
        <Field label="Upload image">
          <input className="text-sm" type="file" accept="image/*" onChange={uploadImage} />
        </Field>
        <ProgressBar value={progress} />
        <Field label="Tags, comma separated">
          <input className={inputClass} value={draft.tags} onChange={(e) => setDraft({ ...draft, tags: e.target.value })} />
        </Field>
        <button type="submit" className="btn-brand">
          Save item
        </button>
        <StatusMessage status={status} />
      </form>
    </div>
  )
}
