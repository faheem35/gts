import { useState } from 'react'
import { PageHero } from '../components/Layout.jsx'
import Reveal from '../components/Reveal.jsx'
import Form, { field } from '../components/Form.jsx'
import { jobs } from '../data.js'

export default function Careers() {
  const [open, setOpen] = useState(0), [role, setRole] = useState('')
  const apply = (r) => { setRole(r); document.getElementById('apply').scrollIntoView({ behavior: 'smooth' }) }
  return (
    <>
      <PageHero title="Careers" text="Join a workshop where skilled hands and careful checking come first." img="weld2" />
      <section className="max-w-4xl mx-auto px-6 py-20">
        <Reveal><h2 className="font-display font-extrabold text-5xl">Open roles</h2></Reveal>
        <div className="mt-8 divide-y divide-steel/20 border-y border-steel/20">
          {jobs.map(([t, loc, d], i) => (
            <div key={t}>
              <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i} className="w-full flex items-center justify-between py-6 text-left group">
                <span><span className="block font-display font-bold text-3xl group-hover:text-spark transition-colors">{t}</span><span className="text-steel/60">{loc}</span></span>
                <span className={`font-display text-4xl text-spark transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              <div className={`grid transition-all duration-500 ${open === i ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden"><p className="text-lg text-steel/80 max-w-2xl">{d}</p>
                  <button onClick={() => apply(t)} className="mt-4 bg-ink text-white font-display font-bold text-xl px-6 py-2 hover:bg-spark hover:text-ink transition-colors">Apply for this role</button></div>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="apply" className="bg-steel text-white py-20">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="font-display font-extrabold text-5xl">Apply now</h2>
          <p className="mt-3 text-white/70 mb-8">Tell us about your experience. You can also email your CV to sales@gtsteels.com.</p>
          <Form subject="Careers application" templateId={import.meta.env.VITE_EMAILJS_CAREERS_TEMPLATE_ID} button="Send application" messagePlaceholder="Years of experience, trades, certificates, current location and notice period">
            <input className={field} name="role" value={role} onChange={(e) => setRole(e.target.value)} placeholder="Role you are applying for" aria-label="Role" />
          </Form>
        </div>
      </section>
    </>
  )
}
