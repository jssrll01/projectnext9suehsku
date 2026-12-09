import { Link } from 'react-router-dom'
import { Pin } from 'lucide-react'
import { catSlug, counts } from '../lib/data'
export default function CategoryTile({ name, pinned, delay = 0 }) {
  return (
    <Link to={`/category/${catSlug(name)}`} className="panel tile stagger" style={{ animationDelay: delay + 'ms' }}>
      <span className="label">{String(counts[name] || 0).padStart(2, '0')} units {pinned && <Pin size={12} aria-label="pinned" />}</span>
      <b>{name}</b>
    </Link>
  )
}
