import Modal from './Modal'
import { useStore } from '../store/useStore'
export default function Changelog() {
  const open = useStore((s) => s.ui.changelog)
  const setUi = useStore((s) => s.setUi)
  return (
    <Modal open={open} onClose={() => setUi('changelog', false)} title="What's new">
      <ul className="clog">
        <li><b className="mono">1.0.0</b><span>First release: directory, search, stacks, compare, saved collections, command palette, backup and restore, installable offline app.</span></li>
      </ul>
    </Modal>
  )
}
