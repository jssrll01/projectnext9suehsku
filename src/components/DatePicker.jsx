import { useState, useEffect, useRef } from 'react'
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react'
import Sheet from './Sheet'
import { iso } from '../lib/util'
const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
export default function DatePicker({ value, onChange, label = 'Date' }) {
  const [open, setOpen] = useState(false)
  const base = value ? new Date(value + 'T00:00') : new Date()
  const [foc, setFoc] = useState(base)
  const grid = useRef(null)
  const today = iso(new Date())
  useEffect(() => { if (open) setFoc(value ? new Date(value + 'T00:00') : new Date()) }, [open, value])
  useEffect(() => { if (open && grid.current) { const b = grid.current.querySelector('[data-d="' + iso(foc) + '"]'); if (b && grid.current.contains(document.activeElement)) b.focus() } }, [foc, open])
  const y = foc.getFullYear(), m = foc.getMonth()
  const lead = new Date(y, m, 1).getDay()
  const n = new Date(y, m + 1, 0).getDate()
  const cells = [...Array(lead).fill(null), ...Array.from({ length: n }, (_, i) => i + 1)]
  const shift = (d, mo = 0) => { const x = new Date(foc); if (mo) x.setMonth(x.getMonth() + mo, 1); else x.setDate(x.getDate() + d); setFoc(x) }
  const key = (e) => {
    const k = { ArrowLeft: () => shift(-1), ArrowRight: () => shift(1), ArrowUp: () => shift(-7), ArrowDown: () => shift(7), PageUp: () => shift(0, -1), PageDown: () => shift(0, 1) }[e.key]
    if (k) { e.preventDefault(); k() }
  }
  const pick = (d) => { onChange(iso(new Date(y, m, d))); setOpen(false) }
  return (
    <>
      <button type="button" className="dd-btn" aria-label={label} onClick={() => setOpen(true)}><span>{value || 'No date set'}</span><Calendar size={16} aria-hidden="true" /></button>
      <Sheet open={open} onClose={() => setOpen(false)} title={label}>
        <div className="dp-head"><button type="button" className="ib" aria-label="Previous month" onClick={() => shift(0, -1)}><ChevronLeft size={18} /></button>
          <b className="mono">{foc.toLocaleString('en', { month: 'long', year: 'numeric' })}</b>
          <button type="button" className="ib" aria-label="Next month" onClick={() => shift(0, 1)}><ChevronRight size={18} /></button></div>
        <div className="dp-grid" role="grid" ref={grid} onKeyDown={key}>
          {DAYS.map((d) => <span key={d} className="label dp-dow">{d}</span>)}
          {cells.map((d, i) => d === null ? <span key={'b' + i} /> : (
            <button type="button" key={d} data-d={iso(new Date(y, m, d))} tabIndex={d === foc.getDate() ? 0 : -1}
              className={'dp-day' + (iso(new Date(y, m, d)) === today ? ' today' : '') + (iso(new Date(y, m, d)) === value ? ' sel' : '')}
              aria-label={new Date(y, m, d).toDateString()} aria-pressed={iso(new Date(y, m, d)) === value} onClick={() => pick(d)}>{d}</button>
          ))}
        </div>
        <div className="actions"><button type="button" className="btn" onClick={() => { onChange(''); setOpen(false) }}>Clear</button>
          <button type="button" className="btn primary" onClick={() => { onChange(today); setOpen(false) }}>Today</button></div>
      </Sheet>
    </>
  )
}
