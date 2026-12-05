import { useState, useEffect } from 'react'
import { HardHat, Menu, X, Phone, Mail, MapPin, Clock, ArrowRight, CheckCircle2, ClipboardList, MessageSquare, CalendarCheck, Sparkles, Hammer } from 'lucide-react'
import Scene from './Scene.jsx'
import { contact, nav, projectTypes, services, categories, projects, areas, why, values, steps } from './data.js'

const icons = { ClipboardList, MessageSquare, CalendarCheck, Sparkles }
const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
const btn = 'inline-flex items-center justify-center gap-2 px-6 py-3 font-semibold transition-colors'
const Primary = (p) => <button {...p} className={`${btn} bg-brand text-charcoal hover:bg-yellow-300 ${p.className || ''}`} />
const Heading = ({ title, text, light }) => (
  <div className="max-w-2xl mb-10">
    <h2 className={`font-display font-extrabold uppercase text-4xl md:text-5xl leading-none ${light ? 'text-white' : ''}`}>{title}</h2>
    {text && <p className={`mt-4 text-lg ${light ? 'text-gray-300' : 'text-stone'}`}>{text}</p>}
  </div>
)

function Header() {
  const [open, setOpen] = useState(false)
  const click = (id) => { setOpen(false); go(id) }
  return (
    <header className="sticky top-0 z-40 bg-charcoal text-white border-b-4 border-brand">
      <div className="mx-auto max-w-7xl px-4 h-16 flex items-center justify-between">
        <button onClick={() => click('home')} className="flex items-center gap-2 text-left" aria-label="Go to top">
          <span className="grid place-items-center w-9 h-9 bg-brand text-charcoal"><HardHat size={22} /></span>
          <span className="font-display font-bold text-lg leading-none tracking-wide">YOUR CONSTRUCTION<br />COMPANY</span>
        </button>
        <nav className="hidden lg:flex items-center gap-8" aria-label="Main">
          {nav.map(([id, label]) => <button key={id} onClick={() => click(id)} className="text-sm font-medium text-gray-200 hover:text-brand">{label}</button>)}
          <Primary onClick={() => click('contact')} className="!py-2 text-sm">Request a quote</Primary>
        </nav>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="lg:hidden bg-ink px-4 pb-4 flex flex-col" aria-label="Mobile">
          {nav.map(([id, label]) => <button key={id} onClick={() => click(id)} className="py-3 text-left border-b border-white/10">{label}</button>)}
          <Primary onClick={() => click('contact')} className="mt-4">Request a quote</Primary>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="relative bg-charcoal text-white overflow-hidden">
      <Scene kind="house" tone={0} className="absolute inset-0 w-full h-full opacity-40" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal via-charcoal/85 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 py-24 md:py-36">
        <h1 className="font-display font-extrabold uppercase text-5xl sm:text-7xl md:text-8xl leading-[0.9] max-w-3xl">We build homes <span className="bg-brand text-charcoal px-2">and fix them</span> properly.</h1>
        <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-xl">From new builds to a leaking tap, tell us what you need. You get a written scope, a clear schedule and one person to call.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Primary onClick={() => go('contact')}>Send an inquiry <ArrowRight size={18} /></Primary>
          <button onClick={() => go('projects')} className={`${btn} border-2 border-white/60 hover:bg-white hover:text-charcoal`}>See sample projects</button>
        </div>
        <p className="mt-10 text-sm text-gray-400">Portfolio demonstration. Fictional company and sample projects.</p>
      </div>
    </section>
  )
}

function Intro() {
  return (
    <section className="bg-warm">
      <div className="mx-auto max-w-7xl px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="font-display font-extrabold uppercase text-4xl md:text-5xl leading-none">Construction and home improvement, kept simple</h2>
          <p className="mt-5 text-lg text-stone">Your Construction Company is a placeholder brand for a general contractor that handles building, renovating, painting and repair work under one roof. Swap in your real story, team and credentials before publishing.</p>
          <button onClick={() => go('about')} className="mt-6 font-semibold underline decoration-brand decoration-4 underline-offset-4">How we work</button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Scene kind="frame" tone={1} className="w-full h-56 object-cover" /><Scene kind="interior" tone={2} className="w-full h-56 mt-8" />
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ s, onInquire }) {
  return (
    <article className="bg-white border border-gray-200 flex flex-col group">
      <div className="overflow-hidden h-48"><Scene kind={s.kind} tone={s.tone} className="w-full h-full transition-transform duration-500 group-hover:scale-105" /></div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-display font-bold uppercase text-2xl">{s.title}</h3>
        <p className="mt-2 text-stone flex-1">{s.text}</p>
        <button onClick={() => onInquire(s.title)} className="mt-5 self-start font-semibold border-b-4 border-brand pb-0.5 hover:text-stone">Inquire about this service</button>
      </div>
    </article>
  )
}

function Services({ onInquire, limit }) {
  const list = limit ? services.slice(0, limit) : services
  return (
    <section id="services" className="mx-auto max-w-7xl px-4 py-20">
      <Heading title="Services" text="Six service lines, one team. Pick what you need or ask us to help scope it." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{list.map(s => <ServiceCard key={s.id} s={s} onInquire={onInquire} />)}</div>
    </section>
  )
}

function Modal({ p, onClose, onInquire }) {
  useEffect(() => { const k = (e) => e.key === 'Escape' && onClose(); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [onClose])
  return (
    <div className="fixed inset-0 z-50 bg-black/70 grid place-items-center p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="bg-white max-w-3xl w-full max-h-[90vh] overflow-auto" onClick={e => e.stopPropagation()}>
        <div className="relative"><Scene kind={p.kind} tone={p.tone} className="w-full h-64" />
          <button onClick={onClose} className="absolute top-3 right-3 bg-charcoal text-white p-2" aria-label="Close"><X size={18} /></button></div>
        <div className="p-6 md:p-8">
          <p className="text-sm text-stone">{p.cat} · Sample project · {p.place}</p>
          <h3 className="font-display font-extrabold uppercase text-4xl mt-1">{p.title}</h3>
          <p className="mt-3 text-stone">{p.text}</p>
          <dl className="mt-5 grid grid-cols-2 gap-4 text-sm"><div><dt className="text-stone">Size</dt><dd className="font-semibold">{p.size}</dd></div><div><dt className="text-stone">Timeline</dt><dd className="font-semibold">{p.time}</dd></div></dl>
          <ul className="mt-5 space-y-2">{p.scope.map(i => <li key={i} className="flex gap-2"><CheckCircle2 className="text-brand shrink-0" size={20} />{i}</li>)}</ul>
          <Primary className="mt-6" onClick={() => { onClose(); onInquire(projectTypes[{ Renovation: 0, Construction: 1, Interior: 2, Painting: 3, Repairs: 4 }[p.cat]]) }}>Inquire about a similar project</Primary>
        </div>
      </div>
    </div>
  )
}

function Projects({ onInquire, limit }) {
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState(null)
  const list = projects.filter(p => cat === 'All' || p.cat === cat).slice(0, limit || 99)
  return (
    <section id="projects" className="bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-4 py-20">
        <Heading light title="Sample projects" text="Fictional examples showing the kind of work this demo company would take on. Tap a project for details." />
        <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Project categories">
          {categories.map(c => <button key={c} role="tab" aria-selected={cat === c} onClick={() => setCat(c)} className={`px-4 py-2 text-sm font-semibold ${cat === c ? 'bg-brand text-charcoal' : 'bg-white/10 hover:bg-white/20'}`}>{c}</button>)}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map(p => (
            <button key={p.id} onClick={() => setOpen(p)} className="group relative aspect-[4/3] overflow-hidden text-left">
              <Scene kind={p.kind} tone={p.tone} className="w-full h-full transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 p-5">
                <span className="bg-brand text-charcoal text-xs font-semibold px-2 py-1">{p.cat}</span>
                <h3 className="font-display font-bold uppercase text-2xl mt-2">{p.title}</h3>
                <p className="text-sm text-gray-300 max-h-0 overflow-hidden group-hover:max-h-20 group-focus-visible:max-h-20 transition-all duration-300">{p.text}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
      {open && <Modal p={open} onClose={() => setOpen(null)} onInquire={onInquire} />}
    </section>
  )
}

function Why() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-20">
      <Heading title="What you can expect" text="Our commitments for every job, in plain language." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {why.map(([ic, t, d]) => { const I = icons[ic]; return (
          <div key={t} className="border-t-4 border-brand pt-5"><I size={28} /><h3 className="font-display font-bold uppercase text-xl mt-3">{t}</h3><p className="text-stone mt-1">{d}</p></div>) })}
      </div>
    </section>
  )
}

function Areas() {
  return (
    <section className="bg-warm">
      <div className="mx-auto max-w-7xl px-4 py-16 grid md:grid-cols-3 gap-8 items-center">
        <Heading title="Service areas" text="Placeholder neighborhoods. Replace with the areas you actually serve." />
        <div className="md:col-span-2 flex flex-wrap gap-3">{areas.map(a => <span key={a} className="flex items-center gap-2 bg-white px-4 py-2 font-medium"><MapPin size={16} className="text-brand" />{a}</span>)}</div>
      </div>
    </section>
  )
}

function CtaBand() {
  return (
    <section className="bg-brand">
      <div className="mx-auto max-w-7xl px-4 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
        <h2 className="font-display font-extrabold uppercase text-4xl md:text-5xl leading-none max-w-xl">Have a project in mind? Tell us about it.</h2>
        <button onClick={() => go('contact')} className={`${btn} bg-charcoal text-white hover:bg-ink`}>Start your inquiry <ArrowRight size={18} /></button>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-4 py-20">
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <Heading title="About us" text="This is a fictional company created for a portfolio demonstration. The copy below shows the tone and structure a real contractor page could use." />
          <p className="text-stone">We imagine a company built around one idea: a good renovation should feel organized. Listening first, writing things down, and keeping people informed does more for a project than any slogan.</p>
        </div>
        <ol className="space-y-5">
          {steps.map(([t, d], i) => <li key={t} className="flex gap-4"><span className="font-display font-extrabold text-3xl bg-brand w-12 h-12 grid place-items-center shrink-0">{i + 1}</span><div><h3 className="font-display font-bold uppercase text-xl">{t}</h3><p className="text-stone">{d}</p></div></li>)}
        </ol>
      </div>
      <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {values.map(([t, d]) => <div key={t} className="bg-warm p-6"><Hammer size={22} /><h3 className="font-semibold mt-3">{t}</h3><p className="text-sm text-stone mt-1">{d}</p></div>)}
      </div>
    </section>
  )
}

const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
function Contact({ projectType, setProjectType }) {
  const [f, setF] = useState({ name: '', email: '', phone: '', location: '', message: '' })
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const x = {}
    if (f.name.trim().length < 2) x.name = 'Enter your full name.'
    if (!emailRx.test(f.email)) x.email = 'Enter a valid email address, like name@example.com.'
    if (!projectType) x.type = 'Choose a project type.'
    if (f.message.trim().length < 10) x.message = 'Tell us a little more (at least 10 characters).'
    setErr(x)
    if (!Object.keys(x).length) setSent(true) // Demo only: connect to your backend or form service here.
  }
  const field = 'w-full border-2 border-gray-300 px-4 py-3 focus:border-charcoal outline-none'
  const E = ({ k }) => err[k] ? <p className="text-red-700 text-sm mt-1" role="alert">{err[k]}</p> : null
  return (
    <section id="contact" className="bg-warm">
      <div className="mx-auto max-w-7xl px-4 py-20 grid lg:grid-cols-5 gap-12">
        <div className="lg:col-span-2">
          <Heading title="Contact us" text="Share a few details and we will reply with next steps. All contact details below are placeholders." />
          <ul className="space-y-4">
            {[[Phone, contact.phone], [Mail, contact.email], [MapPin, contact.address], [Clock, contact.hours]].map(([I, t]) => <li key={t} className="flex gap-3"><I className="text-brand shrink-0" />{t}</li>)}
          </ul>
        </div>
        <div className="lg:col-span-3 bg-white p-6 md:p-8">
          {sent ? (
            <div className="text-center py-10" role="status">
              <CheckCircle2 size={56} className="mx-auto text-brand" />
              <h3 className="font-display font-extrabold uppercase text-4xl mt-4">Inquiry sent</h3>
              <p className="text-stone mt-2">Thanks, {f.name.split(' ')[0]}. This is a demo, so nothing was actually sent. In a live site we would reply within a stated timeframe.</p>
              <button className="mt-6 underline font-semibold" onClick={() => { setSent(false); setF({ name: '', email: '', phone: '', location: '', message: '' }); setProjectType('') }}>Send another inquiry</button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="grid sm:grid-cols-2 gap-5">
              <label className="block">Full name<input className={field} value={f.name} onChange={set('name')} autoComplete="name" /><E k="name" /></label>
              <label className="block">Email<input type="email" className={field} value={f.email} onChange={set('email')} autoComplete="email" /><E k="email" /></label>
              <label className="block">Phone (optional)<input className={field} value={f.phone} onChange={set('phone')} placeholder="(555) 010-0100" /></label>
              <label className="block">Project type
                <select className={field} value={projectType} onChange={e => setProjectType(e.target.value)}><option value="">Select a type</option>{projectTypes.map(t => <option key={t}>{t}</option>)}</select><E k="type" /></label>
              <label className="block sm:col-span-2">Service location (optional)<input className={field} value={f.location} onChange={set('location')} placeholder="e.g., 123 Sample Street, Placeholder City" /></label>
              <label className="block sm:col-span-2">Message<textarea rows="5" className={field} value={f.message} onChange={set('message')} placeholder="What would you like done, and when?" /><E k="message" /></label>
              <Primary type="submit" className="sm:col-span-2">Send inquiry</Primary>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="bg-charcoal text-gray-300 text-sm">
      <div className="mx-auto max-w-7xl px-4 py-10 flex flex-col md:flex-row justify-between gap-4">
        <p className="font-display font-bold text-white text-lg tracking-wide">YOUR CONSTRUCTION COMPANY</p>
        <p className="max-w-xl">Portfolio demonstration only. This is not a real contractor. All names, projects, contact details and service areas are fictional placeholders.</p>
      </div>
    </footer>
  )
}

export default function App() {
  const [projectType, setProjectType] = useState('')
  const inquire = (type) => { setProjectType(type); go('contact') }
  return (
    <>
      <Header /><main>
        <Hero /><Intro />
        <Services onInquire={inquire} />
        <Projects onInquire={inquire} />
        <Why /><Areas /><CtaBand />
        <About />
        <Contact projectType={projectType} setProjectType={setProjectType} />
      </main><Footer />
    </>
  )
}
