import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ExternalLink, Copy, Share2, Layers, Scale, Flag, Check, X, Plus } from 'lucide-react'
import TopBar from '../components/TopBar'
import Monogram from '../components/Monogram'
import FavButton from '../components/FavButton'
import Dropdown from '../components/Dropdown'
import Sheet from '../components/Sheet'
import ServiceRow from '../components/ServiceRow'
import ErrorState from '../components/ErrorState'
import { useStore } from '../store/useStore'
import { bySlug, related } from '../lib/data'
import { copy, host } from '../lib/util'
const statusOpts = [{ value: '', label: 'No status' }, { value: 'try', label: 'To try' }, { value: 'using', label: 'Using' }, { value: 'avoid', label: 'Avoid' }]
export default function ServiceDetail() {
  const { slug } = useParams()
  const item = bySlug(slug)
  const S = useStore()
  const nav = useNavigate()
  const [org, setOrg] = useState(false)
  const [tag, setTag] = useState('')
  const [name, setName] = useState('')
  const id = item ? item.id : null
  useEffect(() => { if (id) useStore.getState().view(id) }, [id])
  if (!item) return <><TopBar back /><main className="page"><ErrorState title="Service not found" hint="It may have been removed." onRetry={() => nav('/explore')} retryLabel="Open explore" /></main></>
  const doCopy = async () => { S.toast((await copy(item.url)) ? 'Link copied' : 'Copy failed') }
  const share = async () => { if (navigator.share) { try { await navigator.share({ title: item.name, url: item.url }); return } catch { /* cancelled */ } } doCopy() }
  const tags = S.tags[item.id] || []
  const inCmp = S.compare.includes(item.id)
  const flagged = S.flags.includes(item.id)
  return (
    <>
      <TopBar back title="Service" />
      <main className="page stack">
        <div className="between"><div className="actions left"><Monogram name={item.name} /><div><h1 className="hero sm">{item.name}</h1><p className="label">{item.category}</p></div></div><FavButton id={item.id} name={item.name} /></div>
        <div className="panel"><p className="label">endpoint</p><p className="mono">{host(item.url)}</p></div>
        <div className="actions left">
          <a className="btn primary" href={item.url} target="_blank" rel="noopener noreferrer"><ExternalLink size={16} aria-hidden="true" />Open</a>
          <button type="button" className="btn" onClick={doCopy}><Copy size={16} aria-hidden="true" />Copy link</button>
          <button type="button" className="btn" onClick={share}><Share2 size={16} aria-hidden="true" />Share</button>
          <button type="button" className="btn" onClick={() => setOrg(true)}><Layers size={16} aria-hidden="true" />Organize</button>
          <button type="button" className="btn" aria-pressed={inCmp} onClick={() => S.toggleCompare(item.id)}><Scale size={16} aria-hidden="true" />{inCmp ? 'In compare' : 'Compare'}</button>
        </div>
        <div className="panel stack"><p className="label">status</p>
          <Dropdown label="Status" value={S.status[item.id] || ''} options={statusOpts} onChange={(v) => S.setStatus(item.id, v)} /></div>
        <div className="panel stack"><p className="label">tags</p>
          <div className="chips">{tags.map((t) => <span key={t} className="chip static">#{t}<button type="button" className="ib mini" aria-label={'Remove tag ' + t} onClick={() => S.removeTag(item.id, t)}><X size={12} /></button></span>)}</div>
          <div className="cli"><span aria-hidden="true">#</span><input value={tag} onChange={(e) => setTag(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { S.addTag(item.id, tag); setTag('') } }} placeholder="add tag" aria-label="Add tag" />
            <button type="button" className="ib" aria-label="Add tag" onClick={() => { S.addTag(item.id, tag); setTag('') }}><Plus size={18} /></button></div></div>
        <div className="panel stack"><p className="label">notes</p>
          <textarea className="field" rows={4} value={S.notes[item.id] || ''} onChange={(e) => S.setNote(item.id, e.target.value)} placeholder="Personal notes" aria-label="Personal notes" /></div>
        <button type="button" className="btn" aria-pressed={flagged} onClick={() => { S.toggleList('flags', item.id); S.toast(flagged ? 'Flag removed' : 'Link flagged as broken') }}><Flag size={16} aria-hidden="true" />{flagged ? 'Flagged as broken' : 'Report broken link'}</button>
        <p className="label">related</p>
        <div className="stack">{related(item).map((r, n) => <ServiceRow key={r.id} item={r} unit={n + 1} />)}</div>
      </main>
      <Sheet open={org} onClose={() => setOrg(false)} title="Organize">
        <p className="label" style={{ margin: 'var(--sp-3) 0' }}>stacks</p>
        {S.stacks.length === 0 && <p className="muted">No stacks yet.</p>}
        {S.stacks.map((st) => <button type="button" key={st.id} className="prow" aria-pressed={st.ids.includes(item.id)} onClick={() => S.toggleInStack(st.id, item.id)}><span>{st.name}</span>{st.ids.includes(item.id) && <Check size={16} color="var(--accent)" aria-label="added" />}</button>)}
        <div className="cli" style={{ margin: 'var(--sp-3) 0' }}><span aria-hidden="true">+</span><input value={name} onChange={(e) => setName(e.target.value)} placeholder="new stack name" aria-label="New stack name" />
          <button type="button" className="btn sm" onClick={() => { const n = name.trim(); if (n) { const sid = S.addStack(n); S.toggleInStack(sid, item.id); setName(''); S.toast('Added to new stack') } }}>Add</button></div>
        <p className="label" style={{ margin: 'var(--sp-3) 0' }}>collections</p>
        {S.collections.length === 0 && <p className="muted">Create collections on the Saved page.</p>}
        {S.collections.map((c) => <button type="button" key={c.id} className="prow" aria-pressed={c.ids.includes(item.id)} onClick={() => S.toggleInCollection(c.id, item.id)}><span>{c.name}</span>{c.ids.includes(item.id) && <Check size={16} color="var(--accent)" aria-label="added" />}</button>)}
      </Sheet>
    </>
  )
}
