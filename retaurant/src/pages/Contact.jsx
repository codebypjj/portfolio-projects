import { useState } from 'react'
import { MapPin, Clock, MessageCircle, Phone, CheckCircle2 } from 'lucide-react'
import { Wrap } from '../ui.jsx'

const emailOk = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
const inp = (e) => `w-full rounded-md border bg-white/60 px-4 py-3 placeholder:text-ink/35 focus:outline-none focus:ring-2 focus:ring-moss/40 ${e ? 'border-red-700' : 'border-ink/20'}`

function useForm(initial, validate) {
  const [v, setV] = useState(initial); const [err, setErr] = useState({}); const [done, setDone] = useState(false)
  const on = (k) => (e) => { setV({ ...v, [k]: e.target.value }); if (err[k]) setErr({ ...err, [k]: undefined }) }
  const submit = (e) => { e.preventDefault(); const x = validate(v); setErr(x); if (!Object.keys(x).length) setDone(true) }
  const reset = () => { setV(initial); setErr({}); setDone(false) }
  return { v, err, on, submit, done, reset }
}
function Field({ id, label, error, children }) {
  return <div><label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>{children}
    {error && <p id={`${id}-err`} role="alert" className="mt-1 text-sm text-red-700">{error}</p>}</div>
}
function Done({ title, onReset }) {
  return (
    <div role="status" className="rounded-md border border-moss/30 bg-moss/10 p-6">
      <CheckCircle2 className="text-moss" />
      <h3 className="mt-2 font-serif text-2xl">{title}</h3>
      <p className="mt-2 text-sm text-ink/75">Demo only: nothing was sent. On a live site this would go to the restaurant, who would reply to confirm availability. This is not a confirmed booking.</p>
      <button onClick={onReset} className="mt-4 text-sm text-moss underline">Send another</button>
    </div>)
}

function ContactForm() {
  const f = useForm({ name: '', email: '', message: '' }, (v) => {
    const e = {}
    if (v.name.trim().length < 2) e.name = 'Enter your name.'
    if (!emailOk(v.email)) e.email = 'Enter a valid email address.'
    if (v.message.trim().length < 10) e.message = 'Write at least 10 characters.'
    return e })
  if (f.done) return <Done title="Message received" onReset={f.reset} />
  return (
    <form onSubmit={f.submit} noValidate className="space-y-4">
      <Field id="c-name" label="Name" error={f.err.name}><input id="c-name" value={f.v.name} onChange={f.on('name')} aria-invalid={!!f.err.name} className={inp(f.err.name)} /></Field>
      <Field id="c-email" label="Email" error={f.err.email}><input id="c-email" type="email" value={f.v.email} onChange={f.on('email')} aria-invalid={!!f.err.email} className={inp(f.err.email)} /></Field>
      <Field id="c-msg" label="Message" error={f.err.message}><textarea id="c-msg" rows={4} value={f.v.message} onChange={f.on('message')} aria-invalid={!!f.err.message} className={inp(f.err.message)} /></Field>
      <button className="rounded-full bg-moss px-6 py-3 text-sm font-medium text-bone transition-colors hover:bg-ink">Send message</button>
    </form>)
}

function ReserveForm() {
  const today = new Date().toISOString().slice(0, 10)
  const f = useForm({ name: '', email: '', date: '', time: '', guests: '2', notes: '' }, (v) => {
    const e = {}
    if (v.name.trim().length < 2) e.name = 'Enter your name.'
    if (!emailOk(v.email)) e.email = 'Enter a valid email address.'
    if (!v.date) e.date = 'Choose a date.'; else if (v.date < today) e.date = 'Choose today or a later date.'
    if (!v.time) e.time = 'Choose a time.'
    return e })
  if (f.done) return <Done title="Reservation inquiry received" onReset={f.reset} />
  return (
    <form onSubmit={f.submit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="r-name" label="Name" error={f.err.name}><input id="r-name" value={f.v.name} onChange={f.on('name')} className={inp(f.err.name)} /></Field>
        <Field id="r-email" label="Email" error={f.err.email}><input id="r-email" type="email" value={f.v.email} onChange={f.on('email')} className={inp(f.err.email)} /></Field>
        <Field id="r-date" label="Date" error={f.err.date}><input id="r-date" type="date" min={today} value={f.v.date} onChange={f.on('date')} className={inp(f.err.date)} /></Field>
        <Field id="r-time" label="Time" error={f.err.time}><input id="r-time" type="time" value={f.v.time} onChange={f.on('time')} className={inp(f.err.time)} /></Field>
      </div>
      <Field id="r-guests" label="Guests"><select id="r-guests" value={f.v.guests} onChange={f.on('guests')} className={inp()}>
        {[...Array(12)].map((_, i) => <option key={i} value={i + 1}>{i + 1} {i ? 'guests' : 'guest'}</option>)}</select></Field>
      <Field id="r-notes" label="Notes (optional)"><textarea id="r-notes" rows={3} value={f.v.notes} onChange={f.on('notes')} placeholder="Allergies, celebrations, seating preferences" className={inp()} /></Field>
      <button className="rounded-full bg-moss px-6 py-3 text-sm font-medium text-bone transition-colors hover:bg-ink">Send reservation inquiry</button>
      <p className="text-xs text-ink/55">This sends an inquiry only. The restaurant confirms availability separately.</p>
    </form>)
}

export default function Contact() {
  return (
    <Wrap className="py-14 md:py-20">
      <h1 className="font-serif text-5xl font-light sm:text-6xl">Reserve or get in touch</h1>
      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-7">
          <section><h2 className="mb-5 font-serif text-3xl">Reservation inquiry</h2><ReserveForm /></section>
          <section><h2 className="mb-5 font-serif text-3xl">Send us a message</h2><ContactForm /></section>
        </div>
        <aside className="space-y-8 lg:col-span-5 lg:pl-6">
          <div>
            <h2 className="font-serif text-3xl">Opening hours</h2>
            <dl className="mt-4 divide-y divide-ink/10 text-sm">
              {[['Monday to Friday', '8:00 AM to 10:00 PM'], ['Saturday', '8:00 AM to 11:00 PM'], ['Sunday', '8:00 AM to 9:00 PM']].map(([d, t]) => (
                <div key={d} className="flex justify-between py-2.5"><dt className="flex items-center gap-2"><Clock size={15} />{d}</dt><dd>{t}</dd></div>))}
            </dl>
            <p className="mt-2 text-xs text-ink/50">Placeholder hours.</p>
          </div>
          <div>
            <h2 className="font-serif text-3xl">Location</h2>
            <div className="mt-4 flex aspect-[16/10] items-center justify-center rounded-md bg-stone text-moss/60" role="img" aria-label="Map placeholder"><MapPin size={36} strokeWidth={1.25} /></div>
            <p className="mt-3 text-sm">123 Sample Street, Your City<br /><span className="flex items-center gap-2 pt-1"><Phone size={14} />+00 000 000 0000 (placeholder)</span></p>
          </div>
          <div className="rounded-md bg-moss p-6 text-bone">
            <MessageCircle />
            <h2 className="mt-3 font-serif text-2xl">Prefer to chat?</h2>
            <p className="mt-1 text-sm text-bone/80">Message us on Messenger for quick questions. Replace the link with the real page.</p>
            <a href="https://m.me/your-page-here" target="_blank" rel="noreferrer" className="mt-4 inline-flex rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-stone">Message on Messenger</a>
          </div>
        </aside>
      </div>
    </Wrap>
  )
}
