export default function Chip({ on, onClick, children }) { return <button type="button" className="chip" aria-pressed={!!on} onClick={onClick}>{children}</button> }
