import { CircleAlert } from 'lucide-react'
export default function ErrorState({ title = 'Something went wrong', hint, onRetry, retryLabel = 'Retry' }) {
  return (<div className="panel center" role="alert"><CircleAlert size={28} color="var(--led-off)" aria-hidden="true" /><p className="label" style={{ marginTop: 'var(--sp-3)' }}>{title}</p>{hint && <p className="muted">{hint}</p>}
    {onRetry && <button type="button" className="btn primary" style={{ marginTop: 'var(--sp-4)' }} onClick={onRetry}>{retryLabel}</button>}</div>)
}
