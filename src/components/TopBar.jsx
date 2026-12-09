import { Server, Command, ChevronLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useStore } from '../store/useStore'
import useOnline from '../hooks/useOnline'
export default function TopBar({ back, title = 'Project Next' }) {
  const nav = useNavigate()
  const setUi = useStore((s) => s.setUi)
  const on = useOnline()
  return (
    <header className="topbar noprint">
      {back ? <button type="button" className="ib" aria-label="Go back" onClick={() => nav(-1)}><ChevronLeft size={20} /></button> : <Server size={20} color="var(--accent)" aria-hidden="true" />}
      <b>{title}</b>
      <span style={{ flex: 1 }} />
      <button type="button" className="ib" aria-label="Open command palette" onClick={() => setUi('palette', true)}><Command size={18} /></button>
      <span className={`led ${on ? '' : 'off'}`} role="img" aria-label={on ? 'online' : 'offline'} />
    </header>
  )
}
