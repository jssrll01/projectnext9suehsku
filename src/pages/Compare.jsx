import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import TopBar from '../components/TopBar'
import EmptyState from '../components/EmptyState'
import Modal from '../components/Modal'
import SearchBar from '../components/SearchBar'
import { useStore } from '../store/useStore'
import { byId, search } from '../lib/data'
import { host } from '../lib/util'
export default function Compare() {
  const S = useStore()
  const [add, setAdd] = useState(false)
  const [q, setQ] = useState('')
  const l = S.compare.map((i) => byId.get(i)).filter(Boolean)
  const rows = [['Category', (i) => i.category], ['Host', (i) => host(i.url)], ['Status', (i) => S.status[i.id] || 'none'], ['Saved', (i) => (S.favorites.includes(i.id) ? 'yes' : 'no')], ['Views', (i) => String(S.views[i.id] || 0)], ['Tags', (i) => (S.tags[i.id] || []).map((t) => '#' + t).join(' ') || 'none'], ['Notes', (i) => S.notes[i.id] || 'none']]
  return (
    <>
      <TopBar back title="Compare" />
      <main className="page stack">
        <p className="label">compare up to 3 ({l.length}/3)</p>
        {l.length === 0 ? <EmptyState title="nothing to compare" hint="Add services to see them side by side." /> : (
          <div className="scrollx"><div className="cmp" style={{ '--n': l.length }}>
            <div className="label">Name</div>{l.map((i) => <div key={i.id}><b>{i.name}</b><button type="button" className="ib mini" aria-label={'Remove ' + i.name} onClick={() => S.toggleCompare(i.id)}><X size={12} /></button></div>)}
            {rows.map(([label, fn]) => [<div key={label} className="label">{label}</div>, ...l.map((i) => <div key={label + i.id}>{fn(i)}</div>)])}
          </div></div>)}
        {l.length < 3 && <button type="button" className="btn primary" onClick={() => setAdd(true)}><Plus size={16} aria-hidden="true" />Add service</button>}
      </main>
      <Modal open={add} onClose={() => setAdd(false)} title="Add to compare" sheet>
        <div style={{ margin: 'var(--sp-3) 0' }}><SearchBar value={q} onChange={setQ} /></div>
        <div className="palette">{search(q).slice(0, 20).map((it) => <button type="button" key={it.id} className="prow" aria-pressed={S.compare.includes(it.id)} onClick={() => S.toggleCompare(it.id)}><span>{it.name}</span><small className="label">{S.compare.includes(it.id) ? 'added' : it.category}</small></button>)}</div>
      </Modal>
    </>
  )
}
