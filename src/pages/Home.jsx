import { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Shuffle, RefreshCw } from 'lucide-react'
import TopBar from '../components/TopBar'
import RackPanel from '../components/RackPanel'
import ServiceRow from '../components/ServiceRow'
import CategoryTile from '../components/CategoryTile'
import InstallButton from '../components/InstallButton'
import StatusLed from '../components/StatusLed'
import useReveal from '../hooks/useReveal'
import usePull from '../hooks/usePull'
import { useStore } from '../store/useStore'
import { meta, categories, items, byId, catSlug } from '../lib/data'
export default function Home() {
  const S = useStore()
  const nav = useNavigate()
  const [sync, setSync] = useState(false)
  const resync = useCallback(() => { setSync(true); setTimeout(() => { useStore.getState().reload(); setSync(false); useStore.getState().toast('Re-synced from local storage') }, 900) }, [])
  usePull(resync)
  const ref = useReveal()
  const c = { using: 0, try: 0, avoid: 0 }
  Object.values(S.status).forEach((v) => { if (c[v] !== undefined) c[v]++ })
  const cats = [...categories].sort((a, b) => S.pinned.includes(catSlug(b)) - S.pinned.includes(catSlug(a)))
  const recent = S.recents.slice(0, 4).map((i) => byId.get(i)).filter(Boolean)
  const top = Object.entries(S.views).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([i]) => byId.get(+i)).filter(Boolean)
  const line = `all systems nominal - ${meta.total} services indexed`
  const surprise = () => { const it = items[Math.floor(Math.random() * items.length)]; nav('/s/' + it.slug) }
  return (
    <>
      <TopBar />
      <main className="page stack" ref={ref}>
        {sync && <div className="banner inline" role="status"><RefreshCw size={16} className="spin" aria-hidden="true" /><span className="mono">re-syncing index</span></div>}
        <h1 className="hero">{'Everything your next build needs'.split(' ').map((w, i) => <span className="w" key={i} style={{ animationDelay: i * 70 + 'ms' }}>{w}</span>)}</h1>
        <p><span className="type" style={{ '--ch': line.length }}>{line}</span></p>
        <div className="actions left"><button type="button" className="btn primary" onClick={surprise}><Shuffle size={16} aria-hidden="true" />Surprise me</button>
          <button type="button" className="btn" onClick={resync} aria-label="Re-sync"><RefreshCw size={16} aria-hidden="true" />Re-sync</button><InstallButton /></div>
        <RackPanel unit={1} title="status board">
          <div className="grid3">
            {[['using', 'on'], ['try', 'idle'], ['avoid', 'off']].map(([k, led]) => (
              <div key={k}><p className="label"><StatusLed status={led} /> {k}</p><div className="stat" role="img" aria-label={String(c[k])} style={{ '--to': c[k] }} /></div>))}
          </div>
        </RackPanel>
        <RackPanel unit={2} title="inventory">
          <div className="grid3"><div><p className="label">services</p><div className="stat" role="img" aria-label={String(meta.total)} style={{ '--to': meta.total }} /></div>
            <div><p className="label">categories</p><div className="stat" role="img" aria-label={String(categories.length)} style={{ '--to': categories.length }} /></div>
            <div><p className="label">saved</p><div className="stat" role="img" aria-label={String(S.favorites.length)} style={{ '--to': S.favorites.length }} /></div></div>
        </RackPanel>
        {recent.length > 0 && <RackPanel unit={3} title="recently viewed"><div className="stack">{recent.map((it, n) => <ServiceRow key={it.id} item={it} unit={n + 1} />)}</div></RackPanel>}
        {top.length > 0 && <RackPanel unit={4} title="most viewed"><div className="stack">{top.map((it, n) => <ServiceRow key={it.id} item={it} unit={n + 1} />)}</div></RackPanel>}
        <p className="label">categories</p>
        <div className="grid2">{cats.map((cat, n) => <CategoryTile key={cat} name={cat} pinned={S.pinned.includes(catSlug(cat))} delay={Math.min(n, 12) * 30} />)}</div>
        <Link className="btn" to="/explore">Browse all services</Link>
      </main>
    </>
  )
}
