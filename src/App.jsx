import { lazy, Suspense, useEffect, useRef, Component } from 'react'
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import BottomNav, { tabs } from './components/BottomNav'
import Skeleton from './components/Skeleton'
import Toasts from './components/Toast'
import OfflineBanner from './components/OfflineBanner'
import ErrorState from './components/ErrorState'
import CommandPalette from './components/CommandPalette'
import Onboarding from './components/Onboarding'
import Changelog from './components/Changelog'
import { useStore } from './store/useStore'
const page = (f) => lazy(f)
const Home = page(() => import('./pages/Home'))
const Explore = page(() => import('./pages/Explore'))
const Category = page(() => import('./pages/Category'))
const ServiceDetail = page(() => import('./pages/ServiceDetail'))
const Saved = page(() => import('./pages/Saved'))
const Stacks = page(() => import('./pages/Stacks'))
const Compare = page(() => import('./pages/Compare'))
const Settings = page(() => import('./pages/Settings'))
const About = page(() => import('./pages/About'))
const NotFound = page(() => import('./pages/NotFound'))

class Boundary extends Component {
  state = { e: false }
  static getDerivedStateFromError() { return { e: true } }
  render() { return this.state.e ? <main className="page"><ErrorState title="Screen failed to load" hint="Check your connection and try again." onRetry={() => location.reload()} /></main> : this.props.children }
}
const order = (p) => { const i = tabs.findIndex(([t]) => (t === '/' ? p === '/' : p.startsWith(t))); return i < 0 ? 10 : i }

export default function App() {
  const loc = useLocation()
  const nav = useNavigate()
  const prev = useRef(loc.pathname)
  if (prev.current !== loc.pathname) {
    document.documentElement.dataset.dir = order(loc.pathname) < order(prev.current) ? 'back' : 'fwd'
    prev.current = loc.pathname
  }
  useEffect(() => {
    const s = useStore.getState().settings
    if (loc.pathname === '/' && s.landing !== '/') nav(s.landing, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  useEffect(() => {
    const k = (e) => {
      const tag = (document.activeElement && document.activeElement.tagName) || ''
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); useStore.getState().setUi('palette', true) }
      else if (e.key === '/' && !/INPUT|TEXTAREA/.test(tag) && !e.ctrlKey && !e.metaKey) { e.preventDefault(); nav('/explore', { state: { focus: Date.now() } }) }
    }
    document.addEventListener('keydown', k)
    return () => document.removeEventListener('keydown', k)
  }, [nav])
  return (
    <div className="shell">
      <OfflineBanner />
      <Boundary>
        <Suspense fallback={<Skeleton />}>
          <Routes>
            <Route path="/" element={<Home />} /><Route path="/explore" element={<Explore />} />
            <Route path="/category/:slug" element={<Category />} /><Route path="/s/:slug" element={<ServiceDetail />} />
            <Route path="/stacks" element={<Stacks />} /><Route path="/saved" element={<Saved />} />
            <Route path="/compare" element={<Compare />} /><Route path="/settings" element={<Settings />} />
            <Route path="/about" element={<About />} /><Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Boundary>
      <BottomNav />
      <CommandPalette /><Onboarding /><Changelog /><Toasts />
    </div>
  )
}
