import { Heart, BookmarkCheck } from 'lucide-react'
import { useStore } from '../store/useStore'
export default function FavButton({ id, name }) {
  const fav = useStore((s) => s.favorites.includes(id))
  const toggle = useStore((s) => s.toggleFavorite)
  return (
    <button type="button" className={`fav ${fav ? 'on' : ''}`} aria-pressed={fav} aria-label={(fav ? 'Remove from saved: ' : 'Save: ') + name} onClick={(e) => { e.stopPropagation(); toggle(id) }}>
      <Heart className="a" size={20} aria-hidden="true" /><BookmarkCheck className="b" size={20} aria-hidden="true" />
    </button>
  )
}
