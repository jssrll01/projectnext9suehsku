import { useState } from 'react'
import { Plus, Pencil, Trash2, Flag } from 'lucide-react'
import TopBar from '../components/TopBar'
import Dropdown from '../components/Dropdown'
import ServiceRow from '../components/ServiceRow'
import EmptyState from '../components/EmptyState'
import Modal from '../components/Modal'
import Confirm from '../components/Confirm'
import { useStore } from '../store/useStore'
import { byId } from '../lib/data'
export default function Saved() {
  const S = useStore()
  const [cid, setCid] = useState('')
  const [name, setName] = useState('')
  const [ren, setRen] = useState(false)
  const [rn, setRn] = useState('')
  const [del, setDel] = useState(false)
  const col = S.collections.find((c) => c.id === cid)
  const ids = col ? col.ids : S.favorites
  const list = ids.map((i) => byId.get(i)).filter(Boolean)
  const opts = [{ value: '', label: `All saved (${S.favorites.length})` }, ...S.collections.map((c) => ({ value: c.id, label: `${c.name} (${c.ids.length})` }))]
  const create = () => { const n = name.trim(); if (!n) return; const id = S.addCollection(n); setName(''); setCid(id); S.toast('Collection created') }
  const remove = () => { S.deleteCollection(cid); setCid('') }
  const flagged = S.flags.map((i) => byId.get(i)).filter(Boolean)
  return (
    <>
      <TopBar />
      <main className="page stack">
        <p className="label">saved and collections</p>
        <Dropdown label="Collection" value={col ? cid : ''} options={opts} onChange={setCid} />
        <div className="cli"><span aria-hidden="true">+</span><input value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') create() }} placeholder="new collection" aria-label="New collection name" />
          <button type="button" className="ib" aria-label="Create collection" onClick={create}><Plus size={18} /></button></div>
        {col && <div className="actions left"><button type="button" className="btn" onClick={() => { setRn(col.name); setRen(true) }}><Pencil size={16} aria-hidden="true" />Rename</button>
          <button type="button" className="btn danger" onClick={() => (S.settings.confirmDelete ? setDel(true) : remove())}><Trash2 size={16} aria-hidden="true" />Delete</button></div>}
        {list.length === 0 ? <EmptyState title="nothing saved" hint="Tap the heart on any service to keep it here." /> : <div className="stack">{list.map((it, n) => <ServiceRow key={it.id} item={it} unit={n + 1} />)}</div>}
        {flagged.length > 0 && (<><p className="label"><Flag size={12} aria-hidden="true" /> flagged links</p>
          {flagged.map((it) => <div className="row" key={it.id}><span style={{ flex: 1 }}>{it.name}</span><button type="button" className="btn sm" onClick={() => S.toggleList('flags', it.id)}>Clear</button></div>)}</>)}
      </main>
      <Modal open={ren} onClose={() => setRen(false)} title="Rename collection">
        <div className="cli" style={{ margin: 'var(--sp-3) 0' }}><input data-autofocus value={rn} onChange={(e) => setRn(e.target.value)} aria-label="Collection name" onKeyDown={(e) => { if (e.key === 'Enter' && rn.trim()) { S.renameCollection(cid, rn.trim()); setRen(false) } }} /></div>
        <div className="actions"><button type="button" className="btn" onClick={() => setRen(false)}>Cancel</button><button type="button" className="btn primary" onClick={() => { if (rn.trim()) { S.renameCollection(cid, rn.trim()); setRen(false) } }}>Save</button></div>
      </Modal>
      <Confirm open={del} onClose={() => setDel(false)} title="Delete collection" text="Services stay saved; only the collection is removed." onConfirm={remove} />
    </>
  )
}
