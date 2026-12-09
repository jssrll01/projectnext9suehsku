import { memo } from 'react'
import { Link } from 'react-router-dom'
import StatusLed from './StatusLed'
import Monogram from './Monogram'
import FavButton from './FavButton'
import useSwipe from '../hooks/useSwipe'
import { useStore } from '../store/useStore'
import { host } from '../lib/util'
const ledOf = { using: 'on', try: 'idle', avoid: 'off' }
export default memo(function ServiceCard({ item, delay = 0 }) {
  const st = useStore((s) => s.status[item.id])
  const sc = useStore((s) => s.settings.showCat)
  const su = useStore((s) => s.settings.showUrls)
  const sw = useSwipe(() => { if (!useStore.getState().favorites.includes(item.id)) useStore.getState().toggleFavorite(item.id) })
  return (
    <div className="panel card stagger" style={{ animationDelay: delay + 'ms' }} {...sw}>
      <div className="cardtop"><Monogram name={item.name} /><StatusLed status={ledOf[st] || 'dim'} /><span style={{ flex: 1 }} /><FavButton id={item.id} name={item.name} /></div>
      <Link className="cardlink" to={`/s/${item.slug}`}><b>{item.name}</b>
        {su && <small>{host(item.url)}</small>}{sc && <small>{item.category}</small>}</Link>
    </div>
  )
})
