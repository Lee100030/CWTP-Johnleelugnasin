import { useState } from 'react'
import { saveMissionSupport } from '../../services/firestoreService.js'
import { Field, inputClass, StatusMessage } from './fields.jsx'

export default function SupportEditor({ support, onSaved }) {
  const [form, setForm] = useState(support)
  const [status, setStatus] = useState(null)

  function update(name, value) {
    setForm((current) => ({ ...current, [name]: value }))
  }

  function updateBank(name, value) {
    setForm((current) => ({
      ...current,
      bank: { ...(current.bank || {}), [name]: value },
    }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    const result = await saveMissionSupport(form)
    setStatus({
      ok: result.ok,
      message: result.ok ? 'Mission support details saved.' : result.error,
    })
    if (result.ok) onSaved?.(result.data)
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <Field label="Bible verse">
        <textarea
          className={inputClass}
          rows="2"
          value={form.verse || ''}
          onChange={(e) => update('verse', e.target.value)}
        />
      </Field>
      <Field label="Verse reference">
        <input
          className={inputClass}
          value={form.verseRef || ''}
          onChange={(e) => update('verseRef', e.target.value)}
        />
      </Field>
      <Field label="Invitation message">
        <textarea
          className={inputClass}
          rows="7"
          value={form.invitation || ''}
          onChange={(e) => update('invitation', e.target.value)}
        />
      </Field>
      <Field label="Question prompt">
        <input
          className={inputClass}
          value={form.questionPrompt || ''}
          onChange={(e) => update('questionPrompt', e.target.value)}
        />
      </Field>
      <Field label="Facebook URL">
        <input
          className={inputClass}
          value={form.facebookUrl || ''}
          onChange={(e) => update('facebookUrl', e.target.value)}
        />
      </Field>
      <Field label="Donate button label">
        <input
          className={inputClass}
          value={form.donateButton || ''}
          onChange={(e) => update('donateButton', e.target.value)}
        />
      </Field>
      <Field label="Bank name">
        <input
          className={inputClass}
          value={form.bank?.name || ''}
          onChange={(e) => updateBank('name', e.target.value)}
        />
      </Field>
      <Field label="Account name">
        <input
          className={inputClass}
          value={form.bank?.accountName || ''}
          onChange={(e) => updateBank('accountName', e.target.value)}
        />
      </Field>
      <Field label="Account type">
        <input
          className={inputClass}
          value={form.bank?.accountType || ''}
          onChange={(e) => updateBank('accountType', e.target.value)}
        />
      </Field>
      <Field label="Account number">
        <input
          className={inputClass}
          value={form.bank?.accountNumber || ''}
          onChange={(e) => updateBank('accountNumber', e.target.value)}
        />
      </Field>
      <button type="submit" className="btn-brand">
        Save mission support
      </button>
      <StatusMessage status={status} />
    </form>
  )
}
