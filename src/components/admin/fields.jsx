export function Field({ label, children }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-muted">{label}</span>
      {children}
    </label>
  )
}

export const inputClass =
  'w-full rounded-xl border border-line bg-panel px-3 py-2 text-ink outline-none'

export function StatusMessage({ status }) {
  if (!status) return null
  return (
    <p className={`text-sm ${status.ok ? 'text-stone' : 'text-danger'}`} role="status">
      {status.message}
    </p>
  )
}

export function ProgressBar({ value }) {
  if (value == null) return null
  return (
    <div className="mt-2">
      <div className="h-1.5 overflow-hidden rounded-full bg-line">
        <div className="goal-fill h-full" style={{ width: `${value}%` }} />
      </div>
      <p className="mt-1 text-xs text-muted">{value}%</p>
    </div>
  )
}
