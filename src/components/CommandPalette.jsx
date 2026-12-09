import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import Modal from './Modal'
import { useStore } from '../store/useStore'
import { search } from '../lib/data'
const pages = [['Home', '/'], ['Explore', '/explore'], ['Stacks', '/stacks'], ['Saved', '/saved'], ['Compare', '/compare'], ['Settings', '/settings'], ['About', '/about']]
export default function CommandPalette() {
  const open = useStore((s) => s.ui.palette)
  const setUi = useStore((s) => s.setUi)
  const nav = useNavigate()
  const [q, setQ] = useState('')
  const [hi, setHi] = useState(0)
  const res = useMemo(() => {
    const p = pages.filter(([n]) => n.toLowerCase().includes(q.toLowerCase())).map(([n, to]) => ({ label: n, to, kind: 'page' }))
    const s = q ? search(q).slice(0, 8).map((i) => ({ label: i.name, to: '/s/' + i.slug, kind: i.category })) : []
    return [...p, ...s]
  }, [q])
  const close = () => { setUi('palette', false); setQ(''); setHi(0) }
  const go = (r) => { if (r) { nav(r.to); close() } }
  const key = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi((h) => Math.min(res.length - 1, h + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(0, h - 1)) }
    else if (e.key === 'Enter') go(res[hi])
  }
  return (
    <Modal open={open} onClose={close} title="Command palette">
      <div className="cli" style={{ margin: 'var(--sp-3) 0' }}><span aria-hidden="true">&gt;</span>
        <input data-autofocus value={q} onChange={(e) => { setQ(e.target.value); setHi(0) }} onKeyDown={key} placeholder="jump to page or service" aria-label="Command input" autoComplete="off" spellCheck={false} /></div>
      <div className="palette" role="listbox" aria-label="Results">
        {res.map((r, i) => (<button type="button" role="option" aria-selected={i === hi} key={r.to} className={'prow' + (i === hi ? ' hi' : '')} onPointerEnter={() => setHi(i)} onClick={() => go(r)}><span>{r.label}</span><small className="label">{r.kind}</small></button>))}
        {!res.length && <p className="muted">No results</p>}
      </div>
    </Modal>
  )
}
