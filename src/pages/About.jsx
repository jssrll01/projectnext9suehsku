import TopBar from '../components/TopBar'
import RackPanel from '../components/RackPanel'
import { meta, categories, counts } from '../lib/data'
export default function About() {
  const max = Math.max(...Object.values(counts), 1)
  return (
    <>
      <TopBar back title="About" />
      <main className="page stack">
        <h1 className="hero sm">Project Next</h1>
        <p className="muted">{meta.description}</p>
        <RackPanel unit={1} title="index stats">
          <div className="grid3"><div><p className="label">services</p><div className="stat" role="img" aria-label={String(meta.total)} style={{ '--to': meta.total }} /></div>
            <div><p className="label">categories</p><div className="stat" role="img" aria-label={String(categories.length)} style={{ '--to': categories.length }} /></div>
            <div><p className="label">version</p><div className="mono" style={{ fontSize: '1.5rem' }}>1.0.0</div></div></div>
        </RackPanel>
        <RackPanel unit={2} title="units per category">
          {categories.map((c) => (<div key={c} className="barrow"><div className="between"><span>{c}</span><span className="mono">{counts[c]}</span></div><div className="bar"><i style={{ width: (counts[c] / max) * 100 + '%' }} /></div></div>))}
        </RackPanel>
        <p className="muted">Client-side protection in this app deters casual use but cannot prevent inspection.</p>
      </main>
    </>
  )
}
