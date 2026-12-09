import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
export default function Modal({ open, onClose, title, children, sheet }) {
  const ref = useRef(null)
  const cb = useRef(onClose)
  cb.current = onClose
  useEffect(() => {
    if (!open) return
    const prev = document.activeElement
    const el = ref.current
    const first = el.querySelector('[data-autofocus]') || el.querySelector('input,textarea,button,[tabindex]')
    if (first) first.focus()
    const k = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); cb.current() }
      if (e.key === 'Tab') {
        const n = [...el.querySelectorAll('button,input,textarea,a[href],[tabindex]:not([tabindex="-1"])')].filter((x) => !x.disabled)
        if (!n.length) return
        const a = n[0], z = n[n.length - 1]
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
      }
    }
    document.addEventListener('keydown', k)
    return () => { document.removeEventListener('keydown', k); if (prev && prev.focus) prev.focus() }
  }, [open])
  if (!open) return null
  return createPortal(
    <div className={'back' + (sheet ? ' end' : '')} onPointerDown={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div ref={ref} role="dialog" aria-modal="true" aria-label={title} className={sheet ? 'sheet' : 'modal'}>
        <header className="mhead"><b className="label">{title}</b><button type="button" className="ib" aria-label="Close" onClick={onClose}><X size={18} /></button></header>
        {children}
      </div>
    </div>, document.body)
}
