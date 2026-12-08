import { useEffect, useRef } from 'react'
// Welding sparks: ambient bursts from the weld point, plus a burst on click/tap.
export default function Sparks() {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const c = ref.current, ctx = c.getContext('2d')
    let w, h, raf, parts = [], origin = { x: 0, y: 0 }
    const resize = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; origin = { x: w * 0.40, y: h * 0.71 } }
    const burst = (x, y, n) => {
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6, s = 2 + Math.random() * 7
        parts.push({ x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, life: 1, d: 0.012 + Math.random() * 0.02 })
      }
    }
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      if (Math.random() < 0.5) burst(origin.x, origin.y, 3)
      parts = parts.filter(p => p.life > 0)
      for (const p of parts) {
        ctx.strokeStyle = `rgba(237,${146 + 80 * (1 - p.life) | 0},72,${p.life})`
        ctx.lineWidth = 1.6 * p.life + 0.4
        ctx.beginPath(); ctx.moveTo(p.x, p.y)
        p.x += p.vx; p.y += p.vy; p.vy += 0.22; p.life -= p.d
        ctx.lineTo(p.x, p.y); ctx.stroke()
        if (p.y > h * 0.9 && p.vy > 0) { p.vy *= -0.4; p.vx *= 0.7 }
      }
      raf = requestAnimationFrame(tick)
    }
    const click = (e) => { const r = c.getBoundingClientRect(); burst(e.clientX - r.left, e.clientY - r.top, 40) }
    resize(); tick()
    window.addEventListener('resize', resize); window.addEventListener('click', click)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); window.removeEventListener('click', click) }
  }, [])
  return <canvas ref={ref} aria-hidden className="absolute inset-0 w-full h-full pointer-events-none" />
}
