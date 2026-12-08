import { useSearchParams } from 'react-router-dom'
import { PageHero } from '../components/Layout.jsx'
import Reveal from '../components/Reveal.jsx'
import Form from '../components/Form.jsx'

const info = [['Phone', <><a href="tel:+971564160030" className="hover:text-spark">056 416 0030</a><br /><a href="tel:+97126224155" className="hover:text-spark">02 622 4155</a></>], ['Email', <a href="mailto:sales@gtsteels.com" className="hover:text-spark">sales@gtsteels.com</a>], ['Workshop', 'Musaffah M13, Abu Dhabi']]

export default function Contact() {
  const product = new URLSearchParams(useSearchParams()[0]).get('product')
  return (
    <>
      <PageHero title="Contact" text="Tell us what you need made. Include sizes, material and quantity if you can." img="powder1" />
      <section className="bg-steel text-white py-20 -mt-1">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-[1fr_1.4fr] gap-14">
          <Reveal>
            <dl className="space-y-6 text-xl">{info.map(([k, v]) => <div key={k} className="border-l-4 border-spark pl-4"><dt className="text-white/60 text-base">{k}</dt><dd>{v}</dd></div>)}</dl>
            <iframe title="Map to Good Touch Steel Works, Musaffah" loading="lazy" className="mt-10 w-full h-64 border-0 grayscale hover:grayscale-0 transition"
              src="https://www.google.com/maps?q=Musaffah+M13+Abu+Dhabi&output=embed" />
          </Reveal>
          <Reveal delay={150}>
            <Form key={product} subject="Quote request" button="Send request" messagePlaceholder={product ? `Quote for: ${product}. Sizes, material, quantity…` : 'What do you need made?'} />
          </Reveal>
        </div>
      </section>
    </>
  )
}
