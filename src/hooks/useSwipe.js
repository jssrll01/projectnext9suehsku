import { useRef } from 'react'
export default function useSwipe(onRight) {
  const x = useRef(null), y = useRef(null)
  return {
    onTouchStart: (e) => { x.current = e.touches[0].clientX; y.current = e.touches[0].clientY },
    onTouchEnd: (e) => {
      if (x.current !== null && e.changedTouches[0].clientX - x.current > 90 && Math.abs(e.changedTouches[0].clientY - y.current) < 40) onRight()
      x.current = null
    }
  }
}
