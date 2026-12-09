import { useState, useMemo, useRef, useEffect, useDeferredValue } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { LayoutGrid, List, Shuffle } from 'lucide-react'
import TopBar from '../components/TopBar'
import SearchBar from '../components/SearchBar'
import Chip from '../components/Chip'
import Dropdown from '../components/Dropdown'
import ServiceRow from '../components/ServiceRow'
import ServiceCard from '../components/ServiceCard'
import EmptyState from '../components/EmptyState'
import { useStore } from '../store/useStore'
import { search, categories, items, meta, catSlug } from '../lib/data'
const sorts = [['az', 'A-Z'], ['za', 'Z-A'], ['category', 'Category'], ['recent', 'Recently viewed'], ['saved', 'Most saved']].map(([value, label]) => ({ value, label }))
const stats = [['', 'Any status'], ['try', 'To try'], ['using', 'Using'], ['avoid', 'Avoid']].map(([value, label]) => ({ value, label }))
export default function Explore() {
  const S = useStore()
  const loc = useLocation()
  const nav = useNavigate()
  const inp = useRef(null)
  const [q, setQ] = useState('')
  const [cats, setCats] = useState([])
  const [tag, setTag] = useState('')
  const [stat, setStat] = useState('')
  const [sort, setSort] = useState(S.settings.sort)
  const [view, setView] = useState(S.settings.view)
  const [focus, setFocus] = useState(false)
  useEffect(() => { if (loc.state && loc.state.focus && inp.current) inp.current.focus() }, [loc.key])
  const dq = useDeferredValue(q)
  const allTags = useMemo(() => [...new Set(Object.values(S.tags).flat())].sort(), [S.tags])
  const list = useMemo(() => {
    let l = search(dq)
    if (cats.length) l = l.filter((i) => cats.includes(i.category))
    if (tag) l = l.filter((i) => (S.tags[i.id] || []).includes(tag))
    if (stat) l = l.filter((i) => S.status[i.id] === stat)
    l = [...l]
    const nm = (a, b) => a.name.localeCompare(b.name)
    if (sort === 'az') l.sort(nm)
    else if (sort === 'za') l.sort((a, b) => nm(b, a))
    else if (sort === 'category') l.sort((a, b) => categories.indexOf(a.category) - categories.indexOf(b.category) || nm(a, b))
    else if (sort === 'recent') { const r = (i) => { const x = S.recents.indexOf(i.id); return x < 0 ? 999 : x }; l.sort((a, b) => r(a) - r(b) || nm(a, b)) }
    else if (sort === 'saved') l.sort((a, b) => S.favorites.includes(b.id) - S.favorites.includes(a.id) || nm(a, b))
    return l
  }, [dq, cats, tag, stat, sort, S.tags, S.status, S.recents, S.favorites])
  const catList = useMemo(() => [...categories].sort((a, b) => S.pinned.includes(catSlug(b)) - S.pinned.includes(catSlug(a))), [S.pinned])
  const sugg = q.trim() ? search(q).filter((i) => i.name.toLowerCase() !== q.trim().toLowerCase()).slice(0, 5) : []
  const toggleCat = (c) => setCats((a) => (a.includes(c) ? a.filter((x) => x !== c) : [...a, c]))
  const seen = new Set()
  const rail = sort === 'az' && view === 'list' && list.length > 20
  const letters = rail ? [...new Set(list.map((i) => (/[A-Z]/i.test(i.name[0]) ? i.name[0].toUpperCase() : '#')))] : []
  const jump = (l) => { const el = document.getElementById('ix-' + l); if (el) el.scrollIntoView({ block: 'start' }) }
  const scrub = (e) => { if (e.buttons) { const el = document.elementFromPoint(e.clientX, e.clientY); if (el && el.dataset.l) jump(el.dataset.l) } }
  const surprise = () => { const it = items[Math.floor(Math.random() * items.length)]; nav('/s/' + it.slug) }
  const setV = (v) => { setView(v); S.setSetting('view', v) }
  return (
    <>
      <TopBar />
      <main className="page stack">
        <SearchBar inputRef={inp} value={q} onChange={setQ} onFocus={() => setFocus(true)} onCommit={(v) => { S.addSearch(v); setFocus(false) }} />
        {focus && !q && S.searches.length > 0 && (
          <div className="chips" aria-label="Recent searches">{S.searches.map((s) => <button type="button" key={s} className="chip" onPointerDown={(e) => { e.preventDefault(); setQ(s) }}>{s}</button>)}
            <button type="button" className="chip" onPointerDown={(e) => { e.preventDefault(); S.clearSearches() }}>clear</button></div>)}
        {focus && sugg.length > 0 && <div className="chips" aria-label="Suggestions">{sugg.map((i) => <button type="button" key={i.id} className="chip" onPointerDown={(e) => { e.preventDefault(); setQ(i.name) }}>{i.name}</button>)}</div>}
        <div className="chips" aria-label="Category filters">{catList.map((c) => <Chip key={c} on={cats.includes(c)} onClick={() => toggleCat(c)}>{c}</Chip>)}</div>
        <div className="filters">
          <Dropdown label="Sort" value={sort} options={sorts} onChange={setSort} />
          <Dropdown label="Status filter" value={stat} options={stats} onChange={setStat} />
          {allTags.length > 0 && <Dropdown label="Tag filter" value={tag} options={[{ value: '', label: 'All tags' }, ...allTags.map((t) => ({ value: t, label: '#' + t }))]} onChange={setTag} />}
        </div>
        <div className="between"><span className="label">{list.length} of {meta.total} units</span>
          <span className="actions left"><button type="button" className="ib" aria-label="Random service" onClick={surprise}><Shuffle size={18} /></button>
            <button type="button" className="ib" aria-pressed={view === 'list'} aria-label="List view" onClick={() => setV('list')}><List size={18} /></button>
            <button type="button" className="ib" aria-pressed={view === 'grid'} aria-label="Grid view" onClick={() => setV('grid')}><LayoutGrid size={18} /></button></span></div>
        {list.length === 0 ? <EmptyState title="no match" hint="Try a different term or clear filters."><button type="button" className="btn" style={{ marginTop: 'var(--sp-4)' }} onClick={() => { setQ(''); setCats([]); setTag(''); setStat('') }}>Clear filters</button></EmptyState>
          : view === 'grid' ? <div className="grid2">{list.map((it, n) => <ServiceCard key={it.id} item={it} delay={Math.min(n, 12) * 30} />)}</div>
            : <div className="stack">{list.map((it, n) => {
              const L = /[A-Z]/i.test(it.name[0]) ? it.name[0].toUpperCase() : '#'
              const first = sort === 'az' && !seen.has(L); if (first) seen.add(L)
              return <div key={it.id} id={first ? 'ix-' + L : undefined} className="anc"><ServiceRow item={it} unit={n + 1} delay={Math.min(n, 12) * 30} /></div>
            })}</div>}
        {rail && <div className="rail" onPointerMove={scrub} aria-label="Alphabet index">{letters.map((l) => <button type="button" key={l} data-l={l} aria-label={'Jump to ' + l} onClick={() => jump(l)}>{l}</button>)}</div>}
      </main>
    </>
  )
}
