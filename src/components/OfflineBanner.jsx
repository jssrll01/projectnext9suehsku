import { WifiOff } from 'lucide-react'
import useOnline from '../hooks/useOnline'
export default function OfflineBanner() {
  const on = useOnline()
  if (on) return null
  return <div className="banner" role="status"><WifiOff size={16} aria-hidden="true" /><span className="mono">offline - showing cached data</span></div>
}
