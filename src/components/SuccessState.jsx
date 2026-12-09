export default function SuccessState({ title, hint }) {
  return (<div className="panel center" role="status"><svg className="check" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--led-on)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M7 12.5l3.5 3.5L17 9" /></svg><p className="label" style={{ marginTop: 'var(--sp-3)' }}>{title}</p>{hint && <p className="muted">{hint}</p>}</div>)
}
