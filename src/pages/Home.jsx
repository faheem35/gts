import { useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal.jsx'
import Sparks from '../components/Sparks.jsx'
import Tilt from '../components/Tilt.jsx'
import CountUp from '../components/CountUp.jsx'
import { I, steps, categories, clients, productCount } from '../data.js'

const featured = Object.values(categories).flatMap(c => c.gallery).filter((_, i) => i % 2 === 0).slice(0, 8)
const stats = [[15, '+', 'years in the UAE'], [productCount, '', 'product lines'], [clients.length, '', 'named clients'], [2010, '', 'year we started']]

export default function Home() {
  const [a, setA] = useState(0)
  return (
    <>
      <section className="relative min-h-screen bg-ink text-white overflow-hidden flex items-center" style={{ clipPath: 'polygon(0 0,100% 0,100% 94%,0 100%)' }}>
        <img src={I('hero')} alt="" className="absolute inset-0 w-full h-full object-cover object-[20%_center] opacity-50 scale-105 animate-[rise_2s_ease-out_both]" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-ink/10" />
        <Sparks />
        <div className="relative max-w-6xl mx-auto px-6 pt-24 pb-24">
          <p className="animate-rise text-spark font-semibold text-xl">Musaffah, Abu Dhabi · Since 2010</p>
          <h1 className="font-display font-extrabold leading-[0.88] text-[clamp(3.6rem,12vw,10rem)] mt-4 animate-cut" style={{ animationDelay: '.2s' }}>
            We cut,<br />bend, weld<br />and coat steel.
          </h1>
          <p className="animate-rise max-w-xl text-xl text-white/80 mt-8" style={{ animationDelay: '1s' }}>Custom fabrication for hospitals, hotels, oil and gas and industrial sites across the UAE. Every stage checked before it leaves the workshop.</p>
          <div className="animate-rise flex flex-wrap gap-4 mt-10" style={{ animationDelay: '1.2s' }}>
            <Link to="/contact" className="bg-spark text-ink font-display font-bold text-xl px-9 py-3.5 hover:bg-white hover:-translate-y-1 transition-all">Request a quote</Link>
            <Link to="/products" className="border-2 border-white/50 font-display font-bold text-xl px-9 py-3.5 hover:border-spark hover:text-spark hover:-translate-y-1 transition-all">Browse products</Link>
          </div>
          <p className="mt-10 text-sm text-white/50">Click anywhere to throw sparks.</p>
        </div>
        <div aria-hidden className="absolute bottom-14 left-1/2 w-6 h-10 border-2 border-white/50 rounded-full hidden md:block animate-bob"><div className="w-1 h-2 bg-spark mx-auto mt-2 rounded" /></div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(([n, s, l], i) => (
          <Reveal key={l} delay={i * 100}>
            <p className="font-display font-extrabold text-6xl md:text-7xl text-ink"><CountUp to={n} suffix={s} /></p>
            <p className="text-steel/70 border-t-4 border-spark pt-2 mt-1 w-fit">{l}</p>
          </Reveal>
        ))}
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-24">
        <Reveal><h2 className="font-display font-extrabold text-5xl md:text-7xl">From flat sheet to finished part</h2></Reveal>
        <div className="mt-10 flex flex-col md:flex-row gap-2 h-[36rem] md:h-[28rem]">
          {steps.map(([t, d, img], i) => (
            <button key={t} onMouseEnter={() => setA(i)} onFocus={() => setA(i)} onClick={() => setA(i)}
              className={`relative overflow-hidden text-left text-white transition-[flex] duration-700 ease-out ${a === i ? 'flex-[4]' : 'flex-1'}`}>
              <img src={I(img)} alt="" className={`absolute inset-0 w-full h-full object-cover transition-transform duration-700 ${a === i ? 'scale-100' : 'scale-125'}`} />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-ink/20" />
              <div className="absolute bottom-0 p-6">
                <span className="font-display font-bold text-spark text-xl">Step {i + 1}</span>
                <h3 className="font-display font-extrabold text-4xl">{t}</h3>
                <p className={`max-w-sm transition-all duration-500 ${a === i ? 'opacity-100 max-h-24 mt-2' : 'opacity-0 max-h-0'}`}>{d}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-ink text-white py-24 overflow-hidden" style={{ clipPath: 'polygon(0 6%,100% 0,100% 94%,0 100%)' }}>
        <div className="max-w-6xl mx-auto px-6 flex items-end justify-between gap-6 flex-wrap">
          <Reveal><h2 className="font-display font-extrabold text-5xl md:text-7xl">Made in Musaffah</h2></Reveal>
          <Link to="/products" className="text-spark font-display font-bold text-2xl hover:underline">See every product</Link>
        </div>
        <div className="mt-12 flex gap-6 overflow-x-auto snap-x snap-mandatory px-6 md:px-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))] pb-6">
          {featured.map(([n, img]) => (
            <Tilt key={n} className="snap-start shrink-0 w-72 bg-white text-ink">
              <img src={I(img)} alt={n} loading="lazy" className="h-64 w-full object-contain p-3" />
              <p className="font-display font-bold text-2xl px-5 py-4 border-t-4 border-spark">{n}</p>
            </Tilt>
          ))}
        </div>
      </section>

      <section className="py-20 overflow-hidden" aria-label="Clients">
        <h2 className="text-center font-display font-bold text-3xl mb-8">Trusted by</h2>
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[...clients, ...clients].map((c, i) => <span key={i} className="font-display font-extrabold text-4xl md:text-5xl text-steel/30 hover:text-spark transition-colors px-8 whitespace-nowrap">{c}</span>)}
        </div>
      </section>

      <section className="relative bg-spark text-ink py-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <h2 className="font-display font-extrabold text-5xl md:text-6xl max-w-xl">Send us the drawing. We will send you a quote.</h2>
          <Link to="/contact" className="bg-ink text-white font-display font-bold text-2xl px-10 py-4 hover:bg-white hover:text-ink transition-colors">Request a quote</Link>
        </div>
      </section>
    </>
  )
}
