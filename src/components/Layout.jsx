import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import Reveal from './Reveal.jsx'

const nav = [['Home', '/'], ['Products', '/products'], ['About', '/about'], ['Careers', '/careers'], ['Contact', '/contact']]

export function PageHero({ title, text, img }) {
  return (
    <section className="relative bg-ink text-white pt-36 pb-28 overflow-hidden" style={{ clipPath: 'polygon(0 0,100% 0,100% 90%,0 100%)' }}>
      <img src={`/img/${img}.jpg`} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35 scale-110 animate-[rise_1.6s_ease-out_both]" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
      <div className="relative max-w-6xl mx-auto px-6">
        <h1 className="font-display font-extrabold text-6xl md:text-8xl animate-cut">{title}</h1>
        <p className="mt-5 max-w-xl text-lg text-white/75 animate-rise" style={{ animationDelay: '.5s' }}>{text}</p>
      </div>
    </section>
  )
}

export default function Layout() {
  const { pathname } = useLocation()
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false)
  useEffect(() => { window.scrollTo(0, 0); setOpen(false) }, [pathname])
  useEffect(() => { const f = () => setSolid(window.scrollY > 40); f(); window.addEventListener('scroll', f); return () => window.removeEventListener('scroll', f) }, [])
  const link = ({ isActive }) => `relative py-1 font-medium transition-colors hover:text-spark ${isActive ? 'text-spark' : ''}`
  return (
    <>
      <header className={`fixed top-0 inset-x-0 z-40 text-white transition-all duration-300 ${solid || open ? 'bg-ink/95 backdrop-blur shadow-lg' : ''}`}>
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" aria-label="Good Touch Steels home" className="flex items-center gap-3">
            <img src="/img/logo.png" alt="GTS" className="h-12 brightness-150" />
            <span className="hidden sm:block font-display font-extrabold text-2xl leading-none">GOOD TOUCH<br /><span className="text-spark">STEELS</span></span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {nav.slice(0, 4).map(([l, h]) => <NavLink key={h} to={h} end={h === '/'} className={link}>{l}</NavLink>)}
            <Link to="/contact" className="bg-spark text-ink font-display font-bold text-lg px-6 py-2 hover:bg-white transition-colors">Get a quote</Link>
          </nav>
          <button className="md:hidden p-2" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span className={`block w-7 h-0.5 bg-white transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
            <span className={`block w-7 h-0.5 bg-white my-1.5 transition-opacity ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-7 h-0.5 bg-white transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
          </button>
        </div>
        {open && <nav className="md:hidden px-6 pb-6 flex flex-col gap-4 text-xl font-display font-bold">{nav.map(([l, h]) => <NavLink key={h} to={h} end={h === '/'} className={link}>{l}</NavLink>)}</nav>}
      </header>
      <main key={pathname} className="animate-rise"><Outlet /></main>
      <footer className="bg-ink text-white/70 pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div><img src="/img/logo.png" alt="GTS" className="h-16 brightness-150" />
            <p className="mt-4">Fabrication, laser cutting and powder coating in Abu Dhabi since 2010.</p></div>
          <div><h3 className="font-display font-bold text-2xl text-white">Pages</h3>
            <ul className="mt-3 space-y-2">{nav.map(([l, h]) => <li key={h}><Link className="hover:text-spark" to={h}>{l}</Link></li>)}</ul></div>
          <div><h3 className="font-display font-bold text-2xl text-white">Visit or call</h3>
            <p className="mt-3">Musaffah M13, Abu Dhabi<br /><a className="hover:text-spark" href="tel:+971564160030">056 416 0030</a> · <a className="hover:text-spark" href="tel:+97126224155">02 622 4155</a><br /><a className="hover:text-spark" href="mailto:sales@gtsteels.com">sales@gtsteels.com</a></p></div>
        </div>
        <p className="text-center text-sm mt-12">© {new Date().getFullYear()} Good Touch Steel Works LLC</p>
      </footer>
    </>
  )
}
