import { useEffect, useRef } from 'react'
import { useStore } from '../store/useStore'
function Item({ t }) {
  const dismiss = useStore((s) => s.dismiss)
  const ref = useRef(null)
  const x0 = useRef(null)
  useEffect(() => { const id = setTimeout(() => dismiss(t.id), t.action ? 7000 : 3500); return () => clearTimeout(id) }, [t.id, t.action, dismiss])
  const down = (e) => { x0.current = e.clientX; e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => { if (x0.current !== null) { ref.current.style.transform = `translateX(${e.clientX - x0.current}px)`; ref.current.style.opacity = String(1 - Math.min(1, Math.abs(e.clientX - x0.current) / 200)) } }
  const up = (e) => {
    if (x0.current === null) return
    const dx = e.clientX - x0.current; x0.current = null
    if (Math.abs(dx) > 80) dismiss(t.id); else { ref.current.style.transform = ''; ref.current.style.opacity = '' }
  }
  return (
    <div ref={ref} className="toast" role="status" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
      <span>{t.msg}</span>
      {t.action && <button type="button" className="btn primary sm" onClick={() => { t.action.fn(); dismiss(t.id) }}>{t.action.label}</button>}
    </div>
  )
}
export default function Toasts() {
  const toasts = useStore((s) => s.toasts)
  const pos = useStore((s) => s.settings.toastPos)
  return <div className={`toasts ${pos}`} aria-live="polite">{toasts.map((t) => <Item key={t.id} t={t} />)}</div>
}
