import { useEffect } from 'react'
export default function usePull(cb) {
  useEffect(() => {
    let y0 = null
    const s = (e) => { y0 = window.scrollY <= 0 ? e.touches[0].clientY : null }
    const m = (e) => { if (y0 !== null && e.touches[0].clientY - y0 > 90) { y0 = null; cb() } }
    addEventListener('touchstart', s, { passive: true }); addEventListener('touchmove', m, { passive: true })
    return () => { removeEventListener('touchstart', s); removeEventListener('touchmove', m) }
  }, [cb])
}
