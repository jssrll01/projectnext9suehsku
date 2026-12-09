export default function RackPanel({ unit, title, children, className = '' }) {
  return (
    <section className={`panel rack reveal ${className}`}>
      <header className="rackhead"><span className="label">{unit ? `U${String(unit).padStart(2, '0')} ` : ''}{title}</span><span className="vent" aria-hidden="true" /></header>
      {children}
    </section>
  )
}
