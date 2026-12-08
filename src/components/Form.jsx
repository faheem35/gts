import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
const env = import.meta.env
export const field = 'w-full bg-white/5 border-b-2 border-white/25 focus:border-spark focus:bg-white/10 px-3 py-3 text-white placeholder-white/45 outline-none transition-colors'

export default function Form({ subject, templateId, button, children, messagePlaceholder }) {
  const form = useRef(null)
  const [status, setStatus] = useState('idle')
  const send = async (e) => {
    e.preventDefault(); setStatus('sending')
    try {
      await emailjs.sendForm(env.VITE_EMAILJS_SERVICE_ID, templateId || env.VITE_EMAILJS_TEMPLATE_ID, form.current, { publicKey: env.VITE_EMAILJS_PUBLIC_KEY })
      setStatus('sent'); form.current.reset()
    } catch { setStatus('error') }
  }
  return (
    <form ref={form} onSubmit={send} className="space-y-5">
      <input type="hidden" name="subject" value={subject} />
      <div className="grid sm:grid-cols-2 gap-5">
        <input className={field} name="from_name" placeholder="Your name" required aria-label="Your name" />
        <input className={field} name="from_email" type="email" placeholder="Email address" required aria-label="Email" />
      </div>
      <input className={field} name="phone" placeholder="Phone number" aria-label="Phone" />
      {children}
      <textarea className={field} name="message" rows="4" placeholder={messagePlaceholder} required aria-label="Message" />
      <button disabled={status === 'sending'} className="group relative overflow-hidden bg-spark text-ink font-display font-bold text-xl px-10 py-3 active:scale-95 transition-transform disabled:opacity-60">
        <span className="relative z-10">{status === 'sending' ? 'Sending…' : button}</span>
        <span className="absolute inset-0 bg-white -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
      </button>
      <p role="status" className="min-h-6 text-sm">
        {status === 'sent' && <span className="text-spark">Sent. We will reply to your email.</span>}
        {status === 'error' && <span className="text-red-300">Not sent. Check your connection or email sales@gtsteels.com.</span>}
      </p>
    </form>
  )
}
