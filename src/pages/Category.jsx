import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Pin, LayoutGrid, List } from 'lucide-react'
import TopBar from '../components/TopBar'
import Dropdown from '../components/Dropdown'
import ServiceRow from '../components/ServiceRow'
import ServiceCard from '../components/ServiceCard'
import ErrorState from '../components/ErrorState'
import { useStore } from '../store/useStore'
import { items, catBySlug, catSlug } from '../lib/data'
const sorts = [{ value: 'az', label: 'A-Z' }, { value: 'za', label: 'Z-A' }, { value: 'saved', label: 'Most saved' }]
export default function Category() {
  const { slug } = useParams()
  const S = useStore()
  const nav = useNavigate()
  const [sort, setSort] = useState('az')
  const cat = catBySlug(slug)
  if (!cat) return <><TopBar back /><main className="page"><ErrorState title="Unknown category" hint="That category does not exist." onRetry={() => nav('/explore')} retryLabel="Open explore" /></main></>
  const l = items.filter((i) => i.category === cat).sort((a, b) => (sort === 'za' ? b.name.localeCompare(a.name) : sort === 'saved' ? S.favorites.includes(b.id) - S.favorites.includes(a.id) || a.name.localeCompare(b.name) : a.name.localeCompare(b.name)))
  const pinned = S.pinned.includes(catSlug(cat))
  const view = S.settings.view
  return (
    <>
      <TopBar back title="Category" />
      <main className="page stack">
        <p className="label">{l.length} units</p><h1 className="hero sm">{cat}</h1>
        <div className="filters"><Dropdown label="Sort" value={sort} options={sorts} onChange={setSort} />
          <button type="button" className="btn" aria-pressed={pinned} onClick={() => S.toggleList('pinned', catSlug(cat))}><Pin size={16} aria-hidden="true" />{pinned ? 'Pinned' : 'Pin'}</button>
          <button type="button" className="ib" aria-label={view === 'list' ? 'Switch to grid' : 'Switch to list'} onClick={() => S.setSetting('view', view === 'list' ? 'grid' : 'list')}>{view === 'list' ? <LayoutGrid size={18} /> : <List size={18} />}</button></div>
        {view === 'grid' ? <div className="grid2">{l.map((it, n) => <ServiceCard key={it.id} item={it} delay={Math.min(n, 12) * 30} />)}</div>
          : <div className="stack">{l.map((it, n) => <ServiceRow key={it.id} item={it} unit={n + 1} delay={Math.min(n, 12) * 30} />)}</div>}
      </main>
    </>
  )
}
