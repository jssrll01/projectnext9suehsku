import { NavLink, useLocation } from 'react-router-dom'
import { Home, Compass, Layers, Bookmark, Settings } from 'lucide-react'
export const tabs = [['/', 'Home', Home], ['/explore', 'Explore', Compass], ['/stacks', 'Stacks', Layers], ['/saved', 'Saved', Bookmark], ['/settings', 'Settings', Settings]]
export default function BottomNav() {
  const { pathname } = useLocation()
  const idx = Math.max(0, tabs.findIndex(([p]) => (p === '/' ? pathname === '/' : pathname.startsWith(p))))
  return (
    <nav className="bottomnav noprint" aria-label="Primary">
      <span className="ind" style={{ transform: `translateX(${idx * 100}%)` }} />
      {tabs.map(([to, label, Icon]) => (<NavLink key={to} to={to} end={to === '/'}><Icon size={20} aria-hidden="true" />{label}</NavLink>))}
    </nav>
  )
}
