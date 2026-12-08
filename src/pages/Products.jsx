import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHero } from '../components/Layout.jsx'
import Tilt from '../components/Tilt.jsx'
import { I, categories } from '../data.js'

export default function Products() {
  const tabs = ['All', ...Object.keys(categories)]
  const [tab, setTab] = useState('All'), [lb, setLb] = useState(null)
  const items = Object.entries(categories).filter(([k]) => tab === 'All' || k === tab)
  useEffect(() => { const k = (e) => e.key === 'Escape' && setLb(null); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  return (
    <>
      <PageHero title="Products" text="Everything here is made to your size, material and finish. If you do not see it, send us the drawing." img="laser" />
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div role="tablist" className="flex flex-wrap gap-3">
          {tabs.map(t => <button key={t} role="tab" aria-selected={t === tab} onClick={() => setTab(t)}
            className={`px-5 py-2 font-display font-bold text-xl border-2 transition-all ${t === tab ? 'bg-ink text-white border-ink -translate-y-1' : 'border-steel/30 hover:border-spark'}`}>{t}</button>)}
        </div>
        <div key={tab}>
          {items.map(([cat, { gallery, also }]) => (
            <div key={cat} className="mt-14">
              <h2 className="font-display font-extrabold text-4xl border-l-8 border-spark pl-4">{cat}</h2>
              <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-5">
                {gallery.map(([n, img], i) => (
                  <Tilt key={n} max={6} style={{ animationDelay: `${i * 70}ms` }} className="animate-rise">
                    <button onClick={() => setLb([n, img])} className="group relative block w-full aspect-square bg-white overflow-hidden text-left shadow-sm hover:shadow-xl">
                      <img src={I(img)} alt={n} loading="lazy" className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-110" />
                      <span className="absolute inset-x-0 bottom-0 bg-ink/90 text-white font-display font-bold text-xl px-4 py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">{n}</span>
                    </button>
                    <p className="md:hidden mt-2 font-medium">{n}</p>
                  </Tilt>
                ))}
              </div>
              {also.length > 0 && <p className="mt-6 text-steel/80"><span className="font-semibold">Also made:</span> {also.join(', ')}.</p>}
            </div>
          ))}
        </div>
      </section>
      {lb && (
        <div role="dialog" aria-modal="true" aria-label={lb[0]} onClick={() => setLb(null)} className="fixed inset-0 z-50 bg-ink/90 grid place-items-center p-6 animate-rise">
          <div onClick={(e) => e.stopPropagation()} className="bg-white max-w-3xl w-full">
            <img src={I(lb[1])} alt={lb[0]} className="w-full max-h-[65vh] object-contain" />
            <div className="flex items-center justify-between gap-4 p-5 border-t-4 border-spark">
              <p className="font-display font-extrabold text-3xl">{lb[0]}</p>
              <div className="flex gap-3">
                <Link to={`/contact?product=${encodeURIComponent(lb[0])}`} className="bg-spark text-ink font-display font-bold text-xl px-6 py-2 hover:bg-ink hover:text-white transition-colors">Request a quote</Link>
                <button onClick={() => setLb(null)} className="border-2 border-steel/30 font-display font-bold text-xl px-5 py-2">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
