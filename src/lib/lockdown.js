// Best-effort client-side deterrents. They cannot truly prevent inspection.
const editable = (el) => el && el.closest && el.closest('input, textarea, [contenteditable="true"]')
export function startLockdown() {
  const on = (t, f, o) => document.addEventListener(t, f, o)
  on('contextmenu', (e) => e.preventDefault())
  on('dragstart', (e) => e.preventDefault())
  on('selectstart', (e) => { if (!editable(e.target)) e.preventDefault() })
  on('gesturestart', (e) => e.preventDefault())
  on('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault() }, { passive: false })
  on('wheel', (e) => { if (e.ctrlKey) e.preventDefault() }, { passive: false })
  let last = 0
  on('touchend', (e) => { const n = Date.now(); if (n - last < 300) e.preventDefault(); last = n }, { passive: false })
  on('keydown', (e) => {
    const k = e.key.toLowerCase(), m = e.ctrlKey || e.metaKey
    const devtools = k === 'f12' || (m && e.shiftKey && ['i', 'j', 'c'].includes(k)) || (m && k === 'u') || (e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].includes(k))
    const zoom = m && ['+', '=', '-', '0'].includes(k)
    if (devtools || zoom) { e.preventDefault(); e.stopPropagation() }
  }, true)
}
