import { useState, useRef } from 'react'
import { Plus, Trash2, GripVertical, Download, Upload, Printer, FileText, X, ChevronLeft } from 'lucide-react'
import TopBar from '../components/TopBar'
import EmptyState from '../components/EmptyState'
import Modal from '../components/Modal'
import Confirm from '../components/Confirm'
import DatePicker from '../components/DatePicker'
import SearchBar from '../components/SearchBar'
import Monogram from '../components/Monogram'
import { useStore } from '../store/useStore'
import { byId, search } from '../lib/data'
import { download, readFile, slugify } from '../lib/util'

function Editor({ stack, onBack }) {
  const S = useStore()
  const [add, setAdd] = useState(false)
  const [q, setQ] = useState('')
  const drag = useRef(null)
  const list = stack.ids.map((i) => byId.get(i)).filter(Boolean)
  const move = (i, j) => { if (j < 0 || j >= stack.ids.length) return; const a = [...stack.ids]; const [x] = a.splice(i, 1); a.splice(j, 0, x); S.updateStack(stack.id, { ids: a }) }
  const onDown = (e, i) => { e.currentTarget.setPointerCapture(e.pointerId); drag.current = i }
  const onMove = (e) => {
    if (drag.current === null) return
    const el = document.elementFromPoint(e.clientX, e.clientY)
    const row = el && el.closest('[data-idx]')
    if (row) { const j = +row.dataset.idx; if (j !== drag.current) { move(drag.current, j); drag.current = j } }
  }
  const onKey = (e, i) => { if (e.key === 'ArrowUp') { e.preventDefault(); move(i, i - 1) } else if (e.key === 'ArrowDown') { e.preventDefault(); move(i, i + 1) } }
  const md = () => {
    const lines = ['# ' + stack.name, '']
    if (stack.date) lines.push('Target launch: ' + stack.date, '')
    list.forEach((it, n) => lines.push(`${n + 1}. [${it.name}](${it.url}) - ${it.category}`))
    if (stack.notes) lines.push('', '## Notes', '', stack.notes)
    download(slugify(stack.name) + '.md', lines.join('\n') + '\n', 'text/markdown')
  }
  const res = search(q).slice(0, 20)
  return (
    <>
      <TopBar title="Stack" />
      <main className="page stack">
        <button type="button" className="btn noprint" onClick={onBack}><ChevronLeft size={16} aria-hidden="true" />All stacks</button>
        <div className="cli noprint"><input value={stack.name} maxLength={60} onChange={(e) => S.updateStack(stack.id, { name: e.target.value })} aria-label="Stack name" onBlur={() => { if (!stack.name.trim()) S.updateStack(stack.id, { name: 'Untitled stack' }) }} /></div>
        <div className="stack noprint"><p className="label">target launch</p><DatePicker label="Target launch date" value={stack.date} onChange={(v) => S.updateStack(stack.id, { date: v })} /></div>
        <p className="label noprint">units ({list.length})</p>
        {list.length === 0 && <EmptyState title="empty stack" hint="Add services to build your stack." />}
        <div className="stack noprint">
          {list.map((it, i) => (
            <div className="row" key={it.id} data-idx={i}>
              <button type="button" className="ib grip" aria-label={`Reorder ${it.name}. Use arrow keys.`} onPointerDown={(e) => onDown(e, i)} onPointerMove={onMove} onPointerUp={() => { drag.current = null }} onPointerCancel={() => { drag.current = null }} onKeyDown={(e) => onKey(e, i)}><GripVertical size={18} /></button>
              <small>U{String(i + 1).padStart(2, '0')}</small><Monogram name={it.name} /><span style={{ flex: 1 }}>{it.name}</span>
              <button type="button" className="ib" aria-label={'Remove ' + it.name} onClick={() => S.toggleInStack(stack.id, it.id)}><X size={18} /></button>
            </div>))}
        </div>
        <button type="button" className="btn primary noprint" onClick={() => setAdd(true)}><Plus size={16} aria-hidden="true" />Add service</button>
        <div className="stack noprint"><p className="label">notes</p><textarea className="field" rows={4} value={stack.notes} onChange={(e) => S.updateStack(stack.id, { notes: e.target.value })} placeholder="Stack notes" aria-label="Stack notes" /></div>
        <div className="actions left noprint">
          <button type="button" className="btn" onClick={() => download(slugify(stack.name) + '.json', JSON.stringify({ app: 'next', stacks: [stack] }, null, 2))}><Download size={16} aria-hidden="true" />JSON</button>
          <button type="button" className="btn" onClick={md}><FileText size={16} aria-hidden="true" />Markdown</button>
          <button type="button" className="btn" onClick={() => window.print()}><Printer size={16} aria-hidden="true" />Print</button>
        </div>
        <div className="printonly">
          <h1>{stack.name}</h1>{stack.date && <p>Target launch: {stack.date}</p>}
          <ol>{list.map((it) => <li key={it.id}>{it.name} - {it.url}</li>)}</ol>{stack.notes && <p>{stack.notes}</p>}
        </div>
      </main>
      <Modal open={add} onClose={() => setAdd(false)} title="Add service" sheet>
        <div style={{ margin: 'var(--sp-3) 0' }}><SearchBar value={q} onChange={setQ} /></div>
        <div className="palette">{res.map((it) => <button type="button" key={it.id} className="prow" aria-pressed={stack.ids.includes(it.id)} onClick={() => S.toggleInStack(stack.id, it.id)}><span>{it.name}</span><small className="label">{stack.ids.includes(it.id) ? 'added' : it.category}</small></button>)}</div>
      </Modal>
    </>
  )
}

export default function Stacks() {
  const S = useStore()
  const [sel, setSel] = useState(null)
  const [name, setName] = useState('')
  const [del, setDel] = useState(null)
  const file = useRef(null)
  const stack = S.stacks.find((s) => s.id === sel)
  if (stack) return <Editor stack={stack} onBack={() => setSel(null)} />
  const create = () => { const n = name.trim(); if (!n) return; const id = S.addStack(n); setName(''); setSel(id); S.toast('Stack created') }
  const imp = async (e) => {
    const f = e.target.files[0]; e.target.value = ''
    if (!f) return
    try { const d = JSON.parse(await readFile(f)); const c = S.importStacks(d.stacks || d); S.toast(c ? `Imported ${c} stack(s)` : 'No valid stacks in file') } catch { S.toast('Import failed: invalid JSON') }
  }
  return (
    <>
      <TopBar />
      <main className="page stack">
        <p className="label">stacks</p>
        <div className="cli"><span aria-hidden="true">+</span><input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') create() }} placeholder="new stack, e.g. SaaS starter" aria-label="New stack name" maxLength={60} />
          <button type="button" className="ib" aria-label="Create stack" onClick={create}><Plus size={18} /></button></div>
        <button type="button" className="btn" onClick={() => file.current.click()}><Upload size={16} aria-hidden="true" />Import JSON</button>
        <input ref={file} type="file" accept="application/json,.json" hidden onChange={imp} aria-label="Import stacks file" />
        {S.stacks.length === 0 ? <EmptyState title="no stacks" hint="Create a stack to group the services for a project." /> : S.stacks.map((s, n) => (
          <div className="row stagger" key={s.id} style={{ animationDelay: Math.min(n, 12) * 30 + 'ms' }}>
            <small>R{String(n + 1).padStart(2, '0')}</small>
            <button type="button" className="rowmain" style={{ textAlign: 'left' }} onClick={() => setSel(s.id)}><span>{s.name}</span><small>{s.ids.length} units{s.date ? ' | ' + s.date : ''}</small></button>
            <button type="button" className="ib" aria-label={'Delete ' + s.name} onClick={() => (S.settings.confirmDelete ? setDel(s) : S.deleteStack(s.id))}><Trash2 size={18} /></button>
          </div>))}
      </main>
      <Confirm open={!!del} onClose={() => setDel(null)} title="Delete stack" text={del ? `Delete "${del.name}"? You can undo right after.` : ''} onConfirm={() => del && S.deleteStack(del.id)} />
    </>
  )
}
