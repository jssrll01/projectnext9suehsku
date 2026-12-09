import { X } from 'lucide-react'
export default function SearchBar({ value, onChange, onCommit, onFocus, inputRef, placeholder = 'search services' }) {
  return (
    <div className="cli">
      <span aria-hidden="true">$</span>
      <input ref={inputRef} value={value} onChange={(e) => onChange(e.target.value)} onFocus={onFocus} onBlur={() => onCommit && onCommit(value)}
        onKeyDown={(e) => { if (e.key === 'Enter') { onCommit && onCommit(value); e.currentTarget.blur() } }}
        placeholder={placeholder} aria-label="Search services" autoComplete="off" autoCapitalize="off" spellCheck={false} />
      {value ? <button type="button" className="ib" aria-label="Clear search" onClick={() => onChange('')}><X size={18} /></button> : <kbd className="kbd" aria-hidden="true">/</kbd>}
    </div>
  )
}
