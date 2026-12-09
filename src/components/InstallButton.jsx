import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'
import { canInstall, promptInstall, subscribe } from '../lib/install'
export default function InstallButton() {
  const [, tick] = useState(0)
  useEffect(() => subscribe(() => tick((n) => n + 1)), [])
  if (!canInstall()) return null
  return <button type="button" className="btn primary" onClick={promptInstall}><Download size={16} aria-hidden="true" />Install app</button>
}
