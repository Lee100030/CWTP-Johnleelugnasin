import { useEffect, useState } from 'react'
import { saveProfile, saveSiteContent, uploadFile } from '../../services/firestoreService.js'
import { Field, inputClass, ProgressBar, StatusMessage } from './fields.jsx'

export default function ProfileEditor({ profile, siteContent, onSaved }) {
  const [form, setForm] = useState(profile)
  const [story, setStory] = useState(siteContent)
  const [status, setStatus] = useState(null)
  const [progress, setProgress] = useState(null)

  useEffect(() => {
    setForm(profile)
  }, [profile])

  useEffect(() => {
    setStory(siteContent)
  }, [siteContent])

  function update(name, value) {
    setForm((current) => ({ ...current, [name]: value }))
  }

  function updateStory(name, value) {
    setStory((current) => ({ ...current, [name]: value }))
  }

  function updateSocial(index, key, value) {
    setForm((current) => ({
      ...current,
      socials: current.socials.map((social, socialIndex) =>
        socialIndex === index ? { ...social, [key]: value } : social,
      ),
    }))
  }

  async function onUpload(event) {
    const file = event.target.files?.[0]
    if (!file) return
    setProgress(0)
    const result = await uploadFile(file, `profile/${Date.now()}-${file.name}`, setProgress)
    setProgress(null)
    if (!result.ok) {
      setStatus({ ok: false, message: result.error })
      return
    }
    update('photoUrl', result.url)
    setStatus({ ok: true, message: 'Profile photo uploaded. Save the profile to publish it.' })
  }

  async function onSubmit(event) {
    event.preventDefault()
    setStatus({ ok: true, message: 'Saving profile…' })
    try {
      const profileResult = await saveProfile(form)
      const storyResult = await saveSiteContent(story)
      const ok = profileResult.ok && storyResult.ok
      setStatus({
        ok,
        message: ok ? 'Profile saved.' : profileResult.error || storyResult.error,
      })
      if (ok) onSaved?.(profileResult.data)
    } catch (error) {
      setStatus({
        ok: false,
        message: error?.message || 'The profile could not be saved.',
      })
    }
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <Field label="Name">
        <input className={inputClass} value={form.name || ''} onChange={(e) => update('name', e.target.value)} />
      </Field>
      <Field label="Title">
        <input className={inputClass} value={form.title || ''} onChange={(e) => update('title', e.target.value)} />
      </Field>
      <Field label="Subtitle">
        <input
          className={inputClass}
          value={form.subtitle || ''}
          onChange={(e) => update('subtitle', e.target.value)}
        />
      </Field>
      <Field label="Location">
        <input className={inputClass} value={form.location || ''} onChange={(e) => update('location', e.target.value)} />
      </Field>
      <Field label="Bio">
        <textarea className={inputClass} rows="4" value={form.bio || ''} onChange={(e) => update('bio', e.target.value)} />
      </Field>
      <Field label="Story heading">
        <input
          className={inputClass}
          value={story.storyTitle || ''}
          onChange={(e) => updateStory('storyTitle', e.target.value)}
        />
      </Field>
      <Field label="Story introduction">
        <textarea
          className={inputClass}
          rows="4"
          value={story.storyBody || ''}
          onChange={(e) => updateStory('storyBody', e.target.value)}
        />
      </Field>
      <Field label="Profile photo URL">
        <input
          className={inputClass}
          value={form.photoUrl || ''}
          onChange={(e) => update('photoUrl', e.target.value)}
        />
      </Field>
      <Field label="Upload profile photo">
        <input className="text-sm" type="file" accept="image/*" onChange={onUpload} />
      </Field>
      <ProgressBar value={progress} />
      <label className="flex items-center gap-2 text-sm text-muted">
        <input
          type="checkbox"
          checked={form.photoMono === true}
          onChange={(e) => update('photoMono', e.target.checked)}
        />
        Show photo in black and white
      </label>

      <div className="space-y-3">
        <p className="text-sm text-muted">Social links</p>
        {(form.socials || []).map((social, index) => (
          <div key={social.id || index} className="grid gap-2 sm:grid-cols-2">
            <input
              className={inputClass}
              value={social.label || ''}
              onChange={(e) => updateSocial(index, 'label', e.target.value)}
              placeholder="Label"
            />
            <input
              className={inputClass}
              value={social.href || ''}
              onChange={(e) => updateSocial(index, 'href', e.target.value)}
              placeholder="https://"
            />
          </div>
        ))}
        <button
          type="button"
          className="text-sm underline-offset-4 hover:underline"
          onClick={() =>
            setForm((current) => ({
              ...current,
              socials: [...(current.socials || []), { id: `social-${Date.now()}`, label: '', href: '' }],
            }))
          }
        >
          Add social link
        </button>
      </div>

      <button type="submit" className="btn-brand">
        Save profile
      </button>
      <StatusMessage status={status} />
    </form>
  )
}
