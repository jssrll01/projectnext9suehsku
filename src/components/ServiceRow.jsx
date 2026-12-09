import { memo } from 'react'
import { Link } from 'react-router-dom'
import StatusLed from './StatusLed'
import Monogram from './Monogram'
import FavButton from './FavButton'
import useSwipe from '../hooks/useSwipe'
import { useStore } from '../store/useStore'
import { host } from '../lib/util'
const ledOf = { using: 'on', try: 'idle', avoid: 'off' }
export default memo(function ServiceRow({ item, unit, delay = 0 }) {
  const st = useStore((s) => s.status[item.id])
  const sc = useStore((s) => s.settings.showCat)
  const su = useStore((s) => s.settings.showUrls)
  const sw = useSwipe(() => { if (!useStore.getState().favorites.includes(item.id)) useStore.getState().toggleFavorite(item.id) })
  const sub = [sc && item.category, su && host(item.url)].filter(Boolean).join(' | ')
  return (
    <div className="row srow stagger" style={{ animationDelay: delay + 'ms' }} {...sw}>
      <small>U{String(unit).padStart(2, '0')}</small>
      <StatusLed status={ledOf[st] || 'dim'} />
      <Monogram name={item.name} />
      <Link className="rowmain" to={`/s/${item.slug}`}><span>{item.name}</span>{sub && <small>{sub}</small>}</Link>
      <FavButton id={item.id} name={item.name} />
    </div>
  )
})
