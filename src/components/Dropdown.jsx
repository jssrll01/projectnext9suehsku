import { useState, useRef, useEffect, useId } from 'react'
import { ChevronDown } from 'lucide-react'
export default function Dropdown({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false)
  const [hi, setHi] = useState(0)
  const ref = useRef(null)
  const id = useId()
  const idx = Math.max(0, options.findIndex((o) => o.value === value))
  const cur = options[idx]
  useEffect(() => {
    if (!open) return
    const f = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener('pointerdown', f)
    return () => document.removeEventListener('pointerdown', f)
  }, [open])
  const pick = (i) => { onChange(options[i].value); setOpen(false) }
  const key = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) { setHi(idx); setOpen(true) } else setHi((h) => Math.max(0, Math.min(options.length - 1, h + (e.key === 'ArrowDown' ? 1 : -1))))
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (open) pick(hi); else { setHi(idx); setOpen(true) }
    } else if (e.key === 'Escape' && open) { e.stopPropagation(); setOpen(false) } else if (e.key === 'Tab') setOpen(false)
  }
  return (
    <div className="dd" ref={ref}>
      <button type="button" className="dd-btn" role="combobox" aria-label={label} aria-haspopup="listbox" aria-expanded={open} aria-controls={id}
        aria-activedescendant={open ? id + '-' + hi : undefined} onClick={() => { setHi(idx); setOpen((o) => !o) }} onKeyDown={key}>
        <span>{cur && cur.label}</span><ChevronDown size={16} className="chev" aria-hidden="true" />
      </button>
      {open && (
        <ul id={id} role="listbox" className="dd-list" aria-label={label}>
          {options.map((o, i) => (
            <li key={String(o.value)} id={id + '-' + i} role="option" aria-selected={i === idx} className={i === hi ? 'hi' : ''}
              onPointerDown={(e) => { e.preventDefault(); pick(i) }} onPointerEnter={() => setHi(i)}>{o.label}</li>
          ))}
        </ul>
      )}
    </div>
  )
}
