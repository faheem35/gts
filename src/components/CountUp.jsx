import { useEffect, useRef, useState } from 'react'
export default function CountUp({ to, suffix = '' }) {
  const ref = useRef(null), [v, setV] = useState(0)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      const t0 = performance.now(), d = 1600
      const f = (t) => { const p = Math.min((t - t0) / d, 1); setV(Math.round(to * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f) }
      requestAnimationFrame(f)
    })
    io.observe(ref.current); return () => io.disconnect()
  }, [to])
  return <span ref={ref}>{v}{suffix}</span>
}
