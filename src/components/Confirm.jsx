import Modal from './Modal'
export default function Confirm({ open, title, text, confirmLabel = 'Delete', onConfirm, onClose }) {
  return (
    <Modal open={open} onClose={onClose} title={title}>
      <p style={{ margin: 'var(--sp-3) 0' }}>{text}</p>
      <div className="actions"><button type="button" className="btn" onClick={onClose}>Cancel</button>
        <button type="button" className="btn danger" onClick={() => { onConfirm(); onClose() }}>{confirmLabel}</button></div>
    </Modal>
  )
}
