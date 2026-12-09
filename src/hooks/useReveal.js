import { useEffect, useRef } from 'react'
export default function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.1 })
    el.querySelectorAll('.reveal:not(.in)').forEach((n) => io.observe(n))
    return () => io.disconnect()
  })
  return ref
}
