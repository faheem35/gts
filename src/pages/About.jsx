import { PageHero } from '../components/Layout.jsx'
import Reveal from '../components/Reveal.jsx'
import { I } from '../data.js'

const values = [['Quality checked at every stage', 'Our quality controllers oversee each stage of manufacturing so the product matches your specification.'], ['Genuine products', 'We do not compromise on the quality or genuineness of what we make.'], ['Long-term relationships', 'Our customers recommend us, and we plan to earn that again on every job.']]

export default function About() {
  return (
    <>
      <PageHero title="About us" text="Good Touch Steel Works LLC has fabricated, laser cut and powder coated in Abu Dhabi, Dubai and across the UAE for 15 years." img="weld1" />
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-14 items-center">
        <Reveal>
          <h2 className="font-display font-extrabold text-5xl md:text-6xl">A workshop built on service</h2>
          <p className="mt-6 text-lg text-steel/80">We started in 2010 and work from Musaffah, Abu Dhabi. Our team fabricates, laser cuts and powder coats custom products for the oil and gas, hospitality, healthcare and education sectors, as well as industrial clients.</p>
          <p className="mt-4 text-lg text-steel/80">Our people build a working relationship with each customer and do their jobs cheerfully, faithfully and carefully.</p>
        </Reveal>
        <Reveal delay={150} className="relative">
          <img src={I('weld2')} alt="Welder at work" className="w-full aspect-[4/3] object-cover" />
          <img src={I('bend')} alt="Press brake bending" className="absolute -bottom-8 -left-6 w-1/2 border-8 border-sheet shadow-xl hidden sm:block" />
        </Reveal>
      </section>
      <section className="bg-ink text-white py-20" style={{ clipPath: 'polygon(0 5%,100% 0,100% 95%,0 100%)' }}>
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 py-8">
          <Reveal><h3 className="font-display font-bold text-4xl text-spark">Our mission</h3>
            <p className="mt-3 text-xl text-white/85">To give customers high-quality service in a friendly and professional manner.</p></Reveal>
          <Reveal delay={120}><h3 className="font-display font-bold text-4xl text-spark">Our vision</h3>
            <p className="mt-3 text-xl text-white/85">To satisfy our clients with our products and services, and to keep them for the long term.</p></Reveal>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-3 gap-6">
        {values.map(([t, d], i) => (
          <Reveal key={t} delay={i * 100}>
            <div className="h-full bg-white p-8 border-t-8 border-spark hover:-translate-y-2 hover:shadow-xl transition-all">
              <h3 className="font-display font-bold text-3xl">{t}</h3><p className="mt-3 text-steel/80">{d}</p>
            </div>
          </Reveal>
        ))}
      </section>
      <section className="max-w-6xl mx-auto px-6 pb-24">
        <Reveal className="grid md:grid-cols-[1fr_1.2fr] gap-0 bg-white overflow-hidden shadow-lg">
          <img src={I('crane')} alt="Construction site at sunset" className="w-full h-64 md:h-full object-cover" />
          <div className="p-10">
            <h2 className="font-display font-extrabold text-4xl">Our sister company: SIMBA Engineering & Contracting</h2>
            <p className="mt-4 text-lg text-steel/80">An ADNOC-approved Abu Dhabi company serving oil and gas, hospitality, education and entertainment. SIMBA delivers construction, fabrication and maintenance with a focus on project management, quality, timeliness, cost and safety.</p>
          </div>
        </Reveal>
      </section>
    </>
  )
}
