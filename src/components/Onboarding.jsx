import { useState } from 'react'
import { Search, Layers, Bookmark } from 'lucide-react'
import Modal from './Modal'
import { useStore } from '../store/useStore'
const steps = [[Search, 'Find anything', 'Search 275 services by name, category or URL. Press / to focus search, Ctrl+K for the command palette.'], [Layers, 'Build stacks', 'Group services into named stacks, add notes, set a launch date and export them.'], [Bookmark, 'Track your status', 'Save services, tag them and mark each one as to-try, using or avoid.']]
export default function Onboarding() {
  const done = useStore((s) => s.onboarded)
  const patch = useStore((s) => s.patch)
  const [i, setI] = useState(0)
  const [Icon, title, text] = steps[i]
  const finish = () => patch({ onboarded: true })
  return (
    <Modal open={!done} onClose={finish} title={`Welcome ${i + 1}/3`}>
      <div className="center" style={{ padding: 'var(--sp-5) 0' }}><Icon size={32} color="var(--accent)" aria-hidden="true" /><h2 className="mono" style={{ margin: 'var(--sp-3) 0' }}>{title}</h2><p className="muted">{text}</p></div>
      <div className="actions"><button type="button" className="btn" onClick={finish}>Skip</button>
        <button type="button" className="btn primary" onClick={() => (i < 2 ? setI(i + 1) : finish())}>{i < 2 ? 'Next' : 'Start'}</button></div>
    </Modal>
  )
}
