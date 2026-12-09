import { Inbox } from 'lucide-react'
export default function EmptyState({ title = 'Nothing here', hint, children }) {
  return (<div className="panel center"><Inbox size={28} color="var(--muted)" aria-hidden="true" /><p className="label" style={{ marginTop: 'var(--sp-3)' }}>{title}</p>{hint && <p className="muted">{hint}</p>}{children}</div>)
}
