import { useEffect, useState } from 'react'
import { saveMissionSupport } from '../../services/firestoreService.js'
import { Field, inputClass, StatusMessage } from './fields.jsx'

export default function SupportEditor({ support, onSaved }) {
  const [form, setForm] = useState(support)
  const [status, setStatus] = useState(null)

  useEffect(() => {
    setForm(support)
  }, [support])

  function update(name, value) {
    setForm((current) => ({ ...current, [name]: value }))
  }

  function updatePayment(id, key, value) {
    setForm((current) => ({
      ...current,
      payments: (current.payments || []).map((payment) =>
        payment.id === id ? { ...payment, [key]: value } : payment,
      ),
    }))
  }

  async function onSubmit(event) {
    event.preventDefault()
    const bdo = (form.payments || []).find((payment) => payment.id === 'bdo')
    const result = await saveMissionSupport({
      ...form,
      bank: {
        ...(form.bank || {}),
        name: form.bank?.name || 'BANCO DE ORO',
        accountName: bdo?.accountName || form.bank?.accountName || '',
        accountNumber: bdo?.accountNumber || form.bank?.accountNumber || '',
      },
    })
    setStatus({
      ok: result.ok,
      message: result.ok ? 'Support and goal details saved.' : result.error,
    })
    if (result.ok) onSaved?.(result.data)
  }

  return (
    <form className="space-y-4" onSubmit={onSubmit}>
      <Field label="Heading">
        <input
          className={inputClass}
          value={form.heading || ''}
          onChange={(e) => update('heading', e.target.value)}
        />
      </Field>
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
      <Field label="Fundraising message">
        <textarea
          className={inputClass}
          rows="7"
          value={form.invitation || ''}
          onChange={(e) => update('invitation', e.target.value)}
        />
      </Field>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Goal amount">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={form.goalPesos ?? 30000}
            onChange={(e) => update('goalPesos', e.target.value)}
          />
        </Field>
        <Field label="Current raised amount">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={form.currentAmount ?? 0}
            onChange={(e) => update('currentAmount', e.target.value)}
          />
        </Field>
        <Field label="Partner slots">
          <input
            className={inputClass}
            type="number"
            min="1"
            value={form.partnersNeeded ?? 6}
            onChange={(e) => update('partnersNeeded', e.target.value)}
          />
        </Field>
        <Field label="Filled partner slots">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={form.partnersFilled ?? 0}
            onChange={(e) => update('partnersFilled', e.target.value)}
          />
        </Field>
        <Field label="Amount per partner">
          <input
            className={inputClass}
            type="number"
            min="0"
            value={form.partnerAmount ?? 5000}
            onChange={(e) => update('partnerAmount', e.target.value)}
          />
        </Field>
      </div>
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

      {(form.payments || []).map((payment) => (
        <div key={payment.id} className="space-y-3 rounded-2xl border border-line p-4">
          <p className="text-sm font-medium text-heading">{payment.label}</p>
          <Field label="Account name">
            <input
              className={inputClass}
              value={payment.accountName || ''}
              onChange={(e) => updatePayment(payment.id, 'accountName', e.target.value)}
            />
          </Field>
          <Field label="Account number">
            <input
              className={inputClass}
              value={payment.accountNumber || ''}
              onChange={(e) => updatePayment(payment.id, 'accountNumber', e.target.value)}
            />
          </Field>
          <Field label="Note">
            <input
              className={inputClass}
              value={payment.note || ''}
              onChange={(e) => updatePayment(payment.id, 'note', e.target.value)}
            />
          </Field>
        </div>
      ))}

      <button type="submit" className="btn-brand">
        Save support and goal
      </button>
      <StatusMessage status={status} />
    </form>
  )
}
