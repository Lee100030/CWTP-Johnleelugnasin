import { useState } from 'react'
import {
  deleteStoredFile,
  deleteYouthCampVideo,
  saveYouthCampVideo,
  uploadFile,
} from '../../services/firestoreService.js'
import { Field, inputClass, ProgressBar, StatusMessage } from './fields.jsx'

const emptyVideo = {
  id: '',
  title: '',
  year: '',
  campName: '',
  description: '',
  thumbnailUrl: '',
  sourceType: 'link',
  videoUrl: '',
  storagePath: '',
  order: 0,
}

export default function VideoManager({ videos, onChanged }) {
  const [items] = useState(videos)
  const [draft, setDraft] = useState(emptyVideo)
  const [status, setStatus] = useState(null)
  const [progress, setProgress] = useState(null)

  async function saveDraft(event) {
    event.preventDefault()
    const result = await saveYouthCampVideo({
      ...draft,
      order: draft.order || items.length + 1,
    })
    setStatus({ ok: result.ok, message: result.ok ? 'Video saved.' : result.error })
    if (result.ok) {
      setDraft(emptyVideo)
      onChanged?.()
    }
  }

  async function removeVideo(video) {
    if (video.storagePath) {
      await deleteStoredFile(video.storagePath)
    }
    const result = await deleteYouthCampVideo(video.id)
    setStatus({ ok: result.ok, message: result.ok ? 'Video deleted.' : result.error })
    if (result.ok) onChanged?.()
  }

  async function uploadVideo(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setProgress(0)
    const result = await uploadFile(file, `videos/${Date.now()}-${file.name}`, setProgress)
    setProgress(null)
    if (!result.ok) {
      setStatus({ ok: false, message: result.error })
      return
    }
    setDraft((current) => ({
      ...current,
      sourceType: 'file',
      videoUrl: result.url,
      storagePath: result.path,
    }))
    setStatus({ ok: true, message: 'Video uploaded. Save the entry to publish it.' })
  }

  async function uploadThumb(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setProgress(0)
    const result = await uploadFile(file, `thumbnails/${Date.now()}-${file.name}`, setProgress)
    setProgress(null)
    if (!result.ok) {
      setStatus({ ok: false, message: result.error })
      return
    }
    setDraft((current) => ({ ...current, thumbnailUrl: result.url }))
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="space-y-3">
        {items.map((video) => (
          <article key={video.id} className="rounded-2xl border border-line bg-panel p-4">
            <h3 className="font-medium">{video.title}</h3>
            <p className="mt-1 text-sm text-muted">
              {[video.campName, video.year].filter(Boolean).join(' · ')}
            </p>
            <div className="mt-3 flex gap-3 text-sm">
              <button type="button" onClick={() => setDraft(video)}>
                Edit
              </button>
              <button type="button" onClick={() => removeVideo(video)}>
                Delete
              </button>
            </div>
          </article>
        ))}
        <button type="button" className="text-sm underline-offset-4 hover:underline" onClick={() => setDraft(emptyVideo)}>
          Add video
        </button>
      </div>

      <form className="space-y-4" onSubmit={saveDraft}>
        <Field label="Title">
          <input className={inputClass} value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
        </Field>
        <Field label="Year">
          <input className={inputClass} value={draft.year} onChange={(e) => setDraft({ ...draft, year: e.target.value })} />
        </Field>
        <Field label="Camp name">
          <input
            className={inputClass}
            value={draft.campName}
            onChange={(e) => setDraft({ ...draft, campName: e.target.value })}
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
        <Field label="YouTube, Vimeo, Drive, or MP4 link">
          <input
            className={inputClass}
            value={draft.videoUrl}
            onChange={(e) => setDraft({ ...draft, videoUrl: e.target.value, sourceType: 'link' })}
          />
        </Field>
        <Field label="Upload video file">
          <input className="text-sm" type="file" accept="video/*" onChange={uploadVideo} />
        </Field>
        <ProgressBar value={progress} />
        <Field label="Thumbnail URL">
          <input
            className={inputClass}
            value={draft.thumbnailUrl}
            onChange={(e) => setDraft({ ...draft, thumbnailUrl: e.target.value })}
          />
        </Field>
        <Field label="Upload thumbnail">
          <input className="text-sm" type="file" accept="image/*" onChange={uploadThumb} />
        </Field>
        <button type="submit" className="btn-brand">
          Save video
        </button>
        <StatusMessage status={status} />
      </form>
    </div>
  )
}
