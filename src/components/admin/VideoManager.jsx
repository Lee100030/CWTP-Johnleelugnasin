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
  duration: '',
  campName: '',
  description: '',
  thumbnailUrl: '',
  sourceType: 'link',
  videoUrl: '',
  storagePath: '',
  order: 0,
}

function titleFromFile(fileName) {
  return fileName.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim()
}

function isVideoFile(file) {
  return file.type.startsWith('video/') || /\.(mp4|webm|ogg|mov|m4v)$/i.test(file.name)
}

export default function VideoManager({ videos, onChanged }) {
  const items = videos || []
  const [draft, setDraft] = useState(emptyVideo)
  const [status, setStatus] = useState(null)
  const [progress, setProgress] = useState(null)

  async function persistVideo(nextVideo, successMessage) {
    const result = await saveYouthCampVideo({
      ...nextVideo,
      order: nextVideo.order || items.length + 1,
    })
    setStatus({ ok: result.ok, message: result.ok ? successMessage : result.error })
    if (result.ok) {
      setDraft({ ...nextVideo, id: result.data.id, order: result.data.order })
      onChanged?.()
    }
    return result
  }

  async function saveDraft(event) {
    event.preventDefault()
    if (!draft.videoUrl?.trim()) {
      setStatus({ ok: false, message: 'Upload a video file or paste a video link before saving.' })
      return
    }
    await persistVideo(draft, 'Video saved.')
  }

  async function removeVideo(video) {
    if (video.storagePath) {
      await deleteStoredFile(video.storagePath)
    }
    const result = await deleteYouthCampVideo(video.id)
    setStatus({ ok: result.ok, message: result.ok ? 'Video deleted.' : result.error })
    if (result.ok) {
      if (draft.id === video.id) setDraft(emptyVideo)
      onChanged?.()
    }
  }

  async function uploadVideo(event, video = draft) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    if (!isVideoFile(file)) {
      setStatus({ ok: false, message: 'Choose a video file such as MP4, WebM, or MOV.' })
      return
    }

    setDraft(video)
    setProgress(0)
    setStatus({ ok: true, message: `Uploading ${file.name}…` })
    const result = await uploadFile(file, `videos/${Date.now()}-${file.name}`, setProgress)
    setProgress(null)
    if (!result.ok) {
      setStatus({ ok: false, message: result.error })
      return
    }

    const nextVideo = {
      ...video,
      title: video.title?.trim() || titleFromFile(file.name),
      campName: video.campName?.trim() || 'Youth Camp',
      sourceType: 'file',
      videoUrl: result.url,
      storagePath: result.path,
    }
    setDraft(nextVideo)
    await persistVideo(nextVideo, 'Video uploaded and saved.')
  }

  async function uploadThumb(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return
    setProgress(0)
    const result = await uploadFile(file, `thumbnails/${Date.now()}-${file.name}`, setProgress)
    setProgress(null)
    if (!result.ok) {
      setStatus({ ok: false, message: result.error })
      return
    }
    setDraft((current) => ({ ...current, thumbnailUrl: result.url }))
    setStatus({ ok: true, message: 'Thumbnail uploaded. Save the video to publish it.' })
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
            <p className="mt-2 text-xs text-muted">
              {video.videoUrl ? 'Video attached' : 'No video uploaded yet'}
            </p>
            <div className="mt-3 flex flex-wrap gap-3 text-sm">
              <button type="button" onClick={() => setDraft(video)}>
                Edit
              </button>
              <label className="cursor-pointer underline-offset-4 hover:underline">
                Upload video
                <input
                  className="sr-only"
                  type="file"
                  accept="video/mp4,video/webm,video/ogg,video/quicktime,video/*"
                  onChange={(event) => uploadVideo(event, video)}
                />
              </label>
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
        <Field label="Duration">
          <input
            className={inputClass}
            value={draft.duration || ''}
            onChange={(e) => setDraft({ ...draft, duration: e.target.value })}
          />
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
        <Field label="Upload video file">
          <input
            className="text-sm"
            type="file"
            accept="video/mp4,video/webm,video/ogg,video/quicktime,video/*"
            onChange={(event) => uploadVideo(event, draft)}
          />
        </Field>
        <ProgressBar value={progress} />
        {draft.videoUrl ? (
          <video className="aspect-video w-full rounded-2xl bg-black" src={draft.videoUrl} controls playsInline />
        ) : (
          <p className="text-sm text-muted">No video uploaded yet. Choose an MP4, WebM, or MOV file.</p>
        )}
        <Field label="YouTube, Vimeo, Drive, or MP4 link">
          <input
            className={inputClass}
            value={draft.videoUrl}
            onChange={(e) => setDraft({ ...draft, videoUrl: e.target.value, sourceType: 'link', storagePath: '' })}
          />
        </Field>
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
