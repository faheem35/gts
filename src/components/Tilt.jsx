import { useRef } from 'react'
export default function Tilt({ children, className = '', max = 8, ...rest }) {
  const r = useRef(null)
  const move = (e) => {
    const b = r.current.getBoundingClientRect()
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5
    r.current.style.transform = `perspective(800px) rotateY(${x * max}deg) rotateX(${-y * max}deg) scale(1.02)`
  }
  const leave = () => { r.current.style.transform = '' }
  return <div ref={r} onMouseMove={move} onMouseLeave={leave} className={`transition-transform duration-200 ${className}`} {...rest}>{children}</div>
}
