import { useState } from 'react'
import { saveSiteContent } from '../../services/firestoreService.js'
import { Field, inputClass, StatusMessage } from './fields.jsx'

export default function SiteContentEditor({ siteContent, onSaved }) {
  const [form, setForm] = useState(siteContent)
  const [status, setStatus] = useState(null)

  function update(name, value) {
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    const result = await saveSiteContent(form)
    setStatus({
      ok: result.ok,
      message: result.ok ? 'Landing page text saved.' : result.error,
    })
    if (result.ok) onSaved?.(result.data)
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <Field label="Header CWTP link">
        <input
          className={inputClass}
          value={form.cwtpUrl || ''}
          onChange={(e) => update('cwtpUrl', e.target.value)}
        />
      </Field>
      <Field label="Mission brand title">
        <input
          className={inputClass}
          value={form.brandTitle || ''}
          onChange={(e) => update('brandTitle', e.target.value)}
        />
      </Field>
      <Field label="Mission brand lead">
        <input
          className={inputClass}
          value={form.brandLead || ''}
          onChange={(e) => update('brandLead', e.target.value)}
        />
      </Field>
      <Field label="Mission brand body">
        <textarea
          className={inputClass}
          rows="3"
          value={form.brandBody || ''}
          onChange={(e) => update('brandBody', e.target.value)}
        />
      </Field>
      <Field label="Mission brand button">
        <input
          className={inputClass}
          value={form.brandButton || ''}
          onChange={(e) => update('brandButton', e.target.value)}
        />
      </Field>
      <Field label="Mission timeline heading">
        <input
          className={inputClass}
          value={form.timelineTitle || ''}
          onChange={(e) => update('timelineTitle', e.target.value)}
        />
      </Field>
      <Field label="Youth Camp eyebrow">
        <input
          className={inputClass}
          value={form.youthCampEyebrow || ''}
          onChange={(e) => update('youthCampEyebrow', e.target.value)}
        />
      </Field>
      <Field label="Youth Camp heading">
        <input
          className={inputClass}
          value={form.youthCampTitle || ''}
          onChange={(e) => update('youthCampTitle', e.target.value)}
        />
      </Field>
      <Field label="Professional eyebrow">
        <input
          className={inputClass}
          value={form.professionalEyebrow || ''}
          onChange={(e) => update('professionalEyebrow', e.target.value)}
        />
      </Field>
      <Field label="Professional heading">
        <input
          className={inputClass}
          value={form.professionalTitle || ''}
          onChange={(e) => update('professionalTitle', e.target.value)}
        />
      </Field>
      <Field label="Education heading">
        <input
          className={inputClass}
          value={form.educationTitle || ''}
          onChange={(e) => update('educationTitle', e.target.value)}
        />
      </Field>
      <Field label="Roles heading">
        <input
          className={inputClass}
          value={form.rolesTitle || ''}
          onChange={(e) => update('rolesTitle', e.target.value)}
        />
      </Field>
      <Field label="Stack heading">
        <input
          className={inputClass}
          value={form.stackTitle || ''}
          onChange={(e) => update('stackTitle', e.target.value)}
        />
      </Field>
      <Field label="Software project heading">
        <input
          className={inputClass}
          value={form.projectTitle || ''}
          onChange={(e) => update('projectTitle', e.target.value)}
        />
      </Field>
      <Field label="Creative work heading">
        <input
          className={inputClass}
          value={form.creativeTitle || ''}
          onChange={(e) => update('creativeTitle', e.target.value)}
        />
      </Field>
      <Field label="Footer organization name">
        <input
          className={inputClass}
          value={form.footerOrg || ''}
          onChange={(e) => update('footerOrg', e.target.value)}
        />
      </Field>
      <button type="submit" className="btn-brand">
        Save landing page text
      </button>
      <StatusMessage status={status} />
    </form>
  )
}
