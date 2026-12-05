import { useState, useEffect, useMemo } from 'react'
import { Scissors, Droplets, Hand, Sparkles, Eye, Leaf, X, Menu, Clock, Star, Heart, ShieldCheck, AlertCircle, CheckCircle2, MapPin, Phone, Mail, MessageCircle } from 'lucide-react'
const L = { Scissors, Droplets, Hand, Sparkles, Eye, Leaf, X, Menu, Clock, Star, Heart, ShieldCheck, AlertCircle, CheckCircle2, MapPin, Phone, Mail, MessageCircle }
import { IMG, CATEGORIES, SIGNATURES, GALLERY, TESTIMONIALS, TIMES, peso } from './data'

const PAGES = [['home', 'Home'], ['services', 'Services'], ['gallery', 'Gallery'], ['about', 'About'], ['contact', 'Book']]

function Img({ src, alt, className = '' }) {
  const [bad, setBad] = useState(false)
  if (bad) return <div role="img" aria-label={alt} className={`bg-gradient-to-br from-champagne to-rose-mist ${className}`} />
  return <img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className={className} />
}

function Heading({ title, sub, center }) {
  return (
    <div className={`mb-12 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      <h2 className="text-4xl md:text-5xl leading-tight">{title}</h2>
      {sub && <p className="mt-4 text-cocoa-soft leading-relaxed">{sub}</p>}
    </div>
  )
}
const Section = ({ children, tone = '', id }) => (
  <section id={id} className={`px-5 md:px-10 py-20 md:py-28 ${tone}`}><div className="mx-auto max-w-6xl">{children}</div></section>
)

export default function App() {
  const [page, setPage] = useState('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [preset, setPreset] = useState('')

  const go = (p, service = '') => { setPage(p); setPreset(service); setOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <div className="min-h-screen">
      <div className="bg-cocoa text-ivory/90 text-center text-xs py-2 px-4">
        Fictional portfolio demo. All services, prices and details are sample placeholders.
      </div>
      <header className={`sticky top-0 z-40 transition ${scrolled ? 'bg-ivory/95 backdrop-blur shadow-[0_1px_0_#E4D4BC]' : 'bg-ivory'}`}>
        <nav className="mx-auto max-w-6xl flex items-center justify-between px-5 md:px-10 h-20" aria-label="Main">
          <button onClick={() => go('home')} className="font-serif text-xl md:text-2xl tracking-[0.18em] text-cocoa">YOUR BEAUTY STUDIO</button>
          <ul className="hidden md:flex items-center gap-9">
            {PAGES.slice(0, 4).map(([id, label]) => (
              <li key={id}><button onClick={() => go(id)} aria-current={page === id ? 'page' : undefined}
                className={`text-sm pb-1 border-b transition ${page === id ? 'border-rose-deep text-rose-deep' : 'border-transparent hover:text-rose-deep'}`}>{label}</button></li>
            ))}
            <li><button onClick={() => go('contact')} className="btn btn-primary !py-2.5">Request an appointment</button></li>
          </ul>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            {open ? <L.X /> : <L.Menu />}
          </button>
        </nav>
        {open && (
          <div className="md:hidden fixed inset-x-0 top-[104px] bottom-0 bg-ivory px-8 py-10 flex flex-col gap-2">
            {PAGES.map(([id, label]) => (
              <button key={id} onClick={() => go(id)} className={`text-left font-serif text-4xl py-3 border-b border-sand ${page === id ? 'text-rose-deep' : ''}`}>{label}</button>
            ))}
          </div>
        )}
      </header>

      <main>
        {page === 'home' && <Home go={go} />}
        {page === 'services' && <Services go={go} />}
        {page === 'gallery' && <Gallery />}
        {page === 'about' && <About go={go} />}
        {page === 'contact' && <Contact preset={preset} />}
      </main>

      <footer className="bg-cocoa text-ivory/80 px-5 md:px-10 py-14">
        <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-2xl tracking-[0.18em] text-ivory">YOUR BEAUTY STUDIO</p>
            <p className="mt-4 text-sm leading-relaxed max-w-xs">A fictional salon and wellness studio created for portfolio demonstration only.</p>
          </div>
          <ul className="space-y-2 text-sm">
            {PAGES.map(([id, label]) => <li key={id}><button onClick={() => go(id)} className="hover:text-ivory">{label}</button></li>)}
          </ul>
          <p className="text-sm leading-relaxed">Placeholder address, phone and hours.<br />Not a real business. Inquiries submitted here are not sent anywhere.</p>
        </div>
      </footer>
    </div>
  )
}

function Home({ go }) {
  return (
    <>
      <section className="relative">
        <div className="mx-auto max-w-6xl grid md:grid-cols-12 gap-10 px-5 md:px-10 pt-10 pb-20 md:pt-16 md:pb-28 items-center">
          <div className="md:col-span-6 hero-rise">
            <h1 className="text-5xl md:text-7xl leading-[1.02]">Time set aside for being looked after.</h1>
            <p className="mt-7 text-lg text-cocoa-soft leading-relaxed max-w-md">Hair, skin, nails and slow-paced wellness treatments in one calm, light-filled studio.</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <button onClick={() => go('contact')} className="btn btn-primary">Request an appointment</button>
              <button onClick={() => go('services')} className="btn btn-ghost">Explore services</button>
            </div>
          </div>
          <div className="md:col-span-6 relative hero-rise" style={{ animationDelay: '.15s' }}>
            <Img src={IMG.hero} alt="Bright salon interior with styling chairs" className="w-full h-[420px] md:h-[600px] object-cover rounded-t-[200px] rounded-b-2xl" />
            <div className="absolute -bottom-6 -left-4 md:-left-10 bg-champagne px-6 py-5 rounded-2xl max-w-[240px] shadow-lg">
              <p className="font-serif text-xl leading-snug">Every visit begins with a conversation.</p>
            </div>
          </div>
        </div>
      </section>

      <Section tone="bg-champagne/50">
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <Img src={IMG.intro} alt="Stylist finishing a client's hair" className="w-full h-[460px] object-cover rounded-2xl" />
          <div>
            <h2 className="text-4xl md:text-5xl leading-tight">A studio designed to slow things down.</h2>
            <p className="mt-6 leading-relaxed text-cocoa-soft">We pair thoughtful technique with a quiet setting. No rushed appointments, no hard sell. Just careful work, honest advice and a space that feels like yours for the hour.</p>
            <p className="mt-4 leading-relaxed text-cocoa-soft">This is a fictional studio. The copy here is sample text to show how a real salon&rsquo;s story could be told.</p>
            <button onClick={() => go('about')} className="btn btn-ghost mt-8">About the studio</button>
          </div>
        </div>
      </Section>

      <Section>
        <Heading title="Featured services" sub="Six treatment families, each with sample pricing. Choose one to start an inquiry." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {CATEGORIES.map((c) => {
            const Icon = L[c.icon]
            return (
              <button key={c.id} onClick={() => go('services')} className="group text-left">
                <div className="overflow-hidden rounded-2xl"><Img src={c.img} alt={c.name} className="h-64 w-full object-cover transition duration-700 group-hover:scale-105" /></div>
                <div className="mt-5 flex items-center gap-3"><Icon size={20} className="text-rose-deep" /><h3 className="text-2xl">{c.name}</h3></div>
                <p className="mt-2 text-sm text-cocoa-soft leading-relaxed">{c.blurb}</p>
              </button>
            )
          })}
        </div>
      </Section>

      <Section tone="bg-cocoa [&_h2]:text-ivory [&_h3]:text-ivory">
        <Heading title="Signature treatments" sub={<span className="text-ivory/70">Curated sequences that combine services into one unhurried visit.</span>} />
        <div className="grid md:grid-cols-3 gap-8">
          {SIGNATURES.map((s) => (
            <article key={s.name} className="bg-ivory/5 rounded-2xl overflow-hidden flex flex-col">
              <Img src={s.img} alt={s.name} className="h-56 w-full object-cover" />
              <div className="p-7 flex flex-col flex-1 text-ivory/80">
                <h3 className="text-2xl">{s.name}</h3>
                <p className="mt-3 text-sm leading-relaxed flex-1">{s.desc}</p>
                <div className="mt-6 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2"><L.Clock size={15} />{s.time}</span>
                  <span className="font-serif text-xl text-champagne">{peso(s.price)} <span className="text-xs font-sans">sample</span></span>
                </div>
                <button onClick={() => go('contact', s.name)} className="btn !bg-champagne !text-cocoa hover:!bg-white mt-6">Ask about this</button>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Heading title="A look inside" />
          <button onClick={() => go('gallery')} className="btn btn-ghost mb-12">View full gallery</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
          {GALLERY.slice(0, 4).map((g, i) => (
            <Img key={i} src={g.img} alt={g.label} className={`w-full h-48 md:h-72 object-cover rounded-xl ${i % 2 ? 'md:mt-10' : ''}`} />
          ))}
        </div>
      </Section>

      <Section tone="bg-champagne/50">
        <Heading title="Kind words" sub="Demo content. These are invented guests and sample quotes, not real reviews." center />
        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map(([who, svc, quote]) => (
            <figure key={who} className="bg-ivory rounded-2xl p-8">
              <div className="flex gap-1 text-rose">{[...Array(5)].map((_, i) => <L.Star key={i} size={16} fill="currentColor" />)}</div>
              <blockquote className="mt-5 font-serif text-2xl leading-snug">&ldquo;{quote}&rdquo;</blockquote>
              <figcaption className="mt-6 text-sm text-cocoa-soft">{who}, {svc}<span className="block text-xs mt-1 text-rose-deep">Demo content</span></figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <BookingCta go={go} />
    </>
  )
}

function BookingCta({ go }) {
  return (
    <Section>
      <div className="rounded-[2rem] bg-rose-mist px-6 py-16 md:py-20 text-center">
        <h2 className="text-4xl md:text-5xl max-w-2xl mx-auto leading-tight">Tell us what you have in mind.</h2>
        <p className="mt-5 text-cocoa-soft max-w-md mx-auto">Send an inquiry with your preferred service and time. In a real studio, the team would reply to confirm availability.</p>
        <button onClick={() => go('contact')} className="btn btn-primary mt-9">Request an appointment</button>
      </div>
    </Section>
  )
}

function PageTitle({ title, sub }) {
  return (
    <div className="bg-champagne/60 px-5 md:px-10 py-16 md:py-24">
      <div className="mx-auto max-w-6xl"><h1 className="text-5xl md:text-6xl">{title}</h1><p className="mt-5 max-w-xl text-cocoa-soft leading-relaxed">{sub}</p></div>
    </div>
  )
}

function Services({ go }) {
  const [f, setF] = useState('all')
  const list = f === 'all' ? CATEGORIES : CATEGORIES.filter((c) => c.id === f)
  return (
    <>
      <PageTitle title="Services" sub="Sample menu with placeholder prices. Final pricing for a real studio would depend on length, thickness and product choice." />
      <Section>
        <div className="flex flex-wrap gap-2 mb-12" role="group" aria-label="Filter services">
          {[{ id: 'all', name: 'All services' }, ...CATEGORIES].map((c) => (
            <button key={c.id} onClick={() => setF(c.id)} aria-pressed={f === c.id}
              className={`rounded-full border px-5 py-2 text-sm transition ${f === c.id ? 'bg-cocoa text-ivory border-cocoa' : 'border-sand hover:border-rose-deep'}`}>{c.name}</button>
          ))}
        </div>
        <div className="space-y-16">
          {list.map((c) => {
            const Icon = L[c.icon]
            return (
              <article key={c.id} className="grid md:grid-cols-12 gap-8">
                <div className="md:col-span-4">
                  <Img src={c.img} alt={c.name} className="w-full h-60 md:h-72 object-cover rounded-2xl" />
                  <div className="mt-5 flex items-center gap-3"><Icon size={22} className="text-rose-deep" /><h2 className="text-3xl">{c.name}</h2></div>
                  <p className="mt-2 text-sm text-cocoa-soft leading-relaxed">{c.blurb}</p>
                </div>
                <ul className="md:col-span-8 divide-y divide-sand self-start">
                  {c.items.map(([name, desc, price]) => (
                    <li key={name} className="py-6 flex flex-wrap sm:flex-nowrap items-center gap-4 justify-between">
                      <div className="max-w-md"><h3 className="text-2xl">{name}</h3><p className="text-sm text-cocoa-soft mt-1">{desc}</p></div>
                      <div className="flex items-center gap-5">
                        <p className="font-serif text-2xl whitespace-nowrap">{peso(price)}<span className="block text-[11px] font-sans text-rose-deep text-right">sample price</span></p>
                        <button onClick={() => go('contact', name)} className="btn btn-ghost !px-5 !py-2">Inquire</button>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </Section>
    </>
  )
}

function Gallery() {
  const cats = ['All', ...new Set(GALLERY.map((g) => g.cat))]
  const [f, setF] = useState('All')
  const items = GALLERY.filter((g) => f === 'All' || g.cat === f)
  return (
    <>
      <PageTitle title="Gallery" sub="Sample imagery to show the studio's look and feel." />
      <Section>
        <div className="flex flex-wrap gap-2 mb-10" role="group" aria-label="Filter gallery">
          {cats.map((c) => (
            <button key={c} onClick={() => setF(c)} aria-pressed={f === c}
              className={`rounded-full border px-5 py-2 text-sm transition ${f === c ? 'bg-cocoa text-ivory border-cocoa' : 'border-sand hover:border-rose-deep'}`}>{c}</button>
          ))}
        </div>
        <div className="columns-2 md:columns-3 gap-4 md:gap-6">
          {items.map((g, i) => (
            <figure key={g.label + i} className="group relative mb-4 md:mb-6 overflow-hidden rounded-xl break-inside-avoid">
              <Img src={g.img} alt={g.label} className={`w-full object-cover transition duration-700 group-hover:scale-105 ${g.tall ? 'h-80 md:h-[26rem]' : 'h-56 md:h-64'}`} />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-cocoa/80 to-transparent text-ivory opacity-0 translate-y-2 transition duration-500 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100">
                <span className="font-serif text-xl">{g.label}</span><span className="block text-xs text-ivory/70">{g.cat}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </>
  )
}

function About({ go }) {
  const why = [
    [L.Heart, 'Unhurried appointments', 'Time is built in for conversation, so nothing feels rushed.'],
    [L.ShieldCheck, 'Careful, clean practice', 'Sample copy: sterilized tools, patch tests and clear aftercare.'],
    [L.Leaf, 'Gentle products', 'Sample copy: a considered range chosen for results and skin comfort.'],
    [L.Sparkles, 'Honest recommendations', 'You hear what will help, and what you can skip.'],
  ]
  return (
    <>
      <PageTitle title="About the studio" sub="A fictional studio, described the way a real one might introduce itself." />
      <Section>
        <div className="grid md:grid-cols-2 gap-14 items-center">
          <Img src={IMG.salon} alt="Studio interior" className="w-full h-[460px] object-cover rounded-2xl" />
          <div>
            <h2 className="text-4xl md:text-5xl leading-tight">Our philosophy</h2>
            <p className="mt-6 leading-relaxed text-cocoa-soft">Beauty works best when it feels effortless. We focus on healthy hair, calm skin and finishes that suit your life, rather than chasing trends that fade after a week.</p>
            <p className="mt-4 leading-relaxed text-cocoa-soft">Every treatment begins with listening. Your preferences, sensitivities and schedule shape the plan.</p>
          </div>
        </div>
      </Section>
      <Section tone="bg-champagne/50">
        <Heading title="The customer experience" sub="From the first message to the final mirror check, each step is meant to feel considered." />
        <ol className="grid md:grid-cols-4 gap-8">
          {[['Inquire', 'Send your preferred service and time.'], ['Consult', 'A short chat about your goals and skin or hair type.'], ['Treat', 'Your treatment, at an unhurried pace.'], ['Aftercare', 'Simple notes so results last.']].map(([t, d], i) => (
            <li key={t} className="border-t border-rose pt-5"><span className="text-sm text-rose-deep">Step {i + 1}</span><h3 className="text-2xl mt-1">{t}</h3><p className="text-sm text-cocoa-soft mt-2 leading-relaxed">{d}</p></li>
          ))}
        </ol>
      </Section>
      <Section>
        <Heading title="Why choose the studio" />
        <div className="grid sm:grid-cols-2 gap-6">
          {why.map(([Icon, t, d]) => (
            <div key={t} className="flex gap-5 rounded-2xl border border-sand p-7">
              <Icon className="text-rose-deep shrink-0" size={26} />
              <div><h3 className="text-2xl">{t}</h3><p className="text-sm text-cocoa-soft mt-1 leading-relaxed">{d}</p></div>
            </div>
          ))}
        </div>
      </Section>
      <BookingCta go={go} />
    </>
  )
}

const today = () => new Date().toISOString().split('T')[0]
const EMPTY = { name: '', email: '', phone: '', service: '', date: '', time: '', notes: '' }

function Contact({ preset }) {
  const [v, setV] = useState({ ...EMPTY, service: preset })
  const [err, setErr] = useState({})
  const [sent, setSent] = useState(null)
  const services = useMemo(() => [...CATEGORIES.flatMap((c) => c.items.map((i) => i[0])), ...SIGNATURES.map((s) => s.name)], [])

  const validate = (x) => {
    const e = {}
    if (x.name.trim().length < 2) e.name = 'Enter your full name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(x.email)) e.email = 'Enter a valid email address, like name@example.com.'
    if (x.phone.replace(/\D/g, '').length < 7) e.phone = 'Enter a phone number with at least 7 digits.'
    if (!x.service) e.service = 'Choose a service.'
    if (!x.date) e.date = 'Choose a preferred date.'
    else if (x.date < today()) e.date = 'Choose today or a future date.'
    if (!x.time) e.time = 'Choose a preferred time.'
    return e
  }
  const set = (k) => (ev) => {
    const nv = { ...v, [k]: ev.target.value }
    setV(nv)
    if (err[k]) setErr({ ...err, [k]: validate(nv)[k] })
  }
  const submit = (ev) => {
    ev.preventDefault()
    const e = validate(v); setErr(e)
    if (Object.keys(e).length) { document.getElementById(Object.keys(e)[0])?.focus(); return }
    setSent(v); window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const Field = ({ id, label, children }) => (
    <div>
      <label htmlFor={id} className="block text-sm mb-2">{label}</label>
      {children}
      {err[id] && <p id={`${id}-e`} role="alert" className="mt-1.5 text-xs text-rose-deep flex items-center gap-1"><L.AlertCircle size={13} />{err[id]}</p>}
    </div>
  )
  const p = (id) => ({ id, value: v[id], onChange: set(id), 'aria-invalid': !!err[id], 'aria-describedby': err[id] ? `${id}-e` : undefined, className: `field ${err[id] ? '!border-rose-deep' : ''}` })

  return (
    <>
      <PageTitle title="Request an appointment" sub="This is an inquiry form, not a booking. Nothing is reserved or confirmed, and nothing is sent anywhere in this demo." />
      <Section>
        <div className="grid lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7">
            {sent ? (
              <div className="rounded-2xl bg-rose-mist p-8 md:p-10" role="status">
                <L.CheckCircle2 size={34} className="text-rose-deep" />
                <h2 className="text-3xl md:text-4xl mt-4">Thank you, {sent.name.split(' ')[0]}. Your inquiry was received.</h2>
                <p className="mt-4 text-cocoa-soft leading-relaxed">You asked about <strong className="font-medium">{sent.service}</strong> on {new Date(sent.date + 'T00:00').toLocaleDateString('en-US', { dateStyle: 'long' })} around {sent.time}. This is not a confirmed appointment. In a real studio, the team would contact you at {sent.email} to check availability.</p>
                <p className="mt-3 text-xs text-rose-deep">Demo only: no data was stored or transmitted.</p>
                <button onClick={() => { setSent(null); setV(EMPTY) }} className="btn btn-primary mt-7">Send another inquiry</button>
              </div>
            ) : (
              <form onSubmit={submit} noValidate className="grid sm:grid-cols-2 gap-6">
                <Field id="name" label="Full name"><input {...p('name')} autoComplete="name" placeholder="Your name" /></Field>
                <Field id="email" label="Email"><input {...p('email')} type="email" autoComplete="email" placeholder="name@example.com" /></Field>
                <Field id="phone" label="Phone"><input {...p('phone')} type="tel" autoComplete="tel" placeholder="0900 000 0000" /></Field>
                <Field id="service" label="Service">
                  <select {...p('service')}><option value="">Select a service</option>
                    {CATEGORIES.map((c) => <optgroup key={c.id} label={c.name}>{c.items.map((i) => <option key={i[0]}>{i[0]}</option>)}</optgroup>)}
                    <optgroup label="Signature treatments">{SIGNATURES.map((s) => <option key={s.name}>{s.name}</option>)}</optgroup>
                  </select>
                </Field>
                <Field id="date" label="Preferred date"><input {...p('date')} type="date" min={today()} /></Field>
                <Field id="time" label="Preferred time">
                  <select {...p('time')}><option value="">Select a time</option>{TIMES.map((t) => <option key={t}>{t}</option>)}</select>
                </Field>
                <div className="sm:col-span-2"><label htmlFor="notes" className="block text-sm mb-2">Notes (optional)</label>
                  <textarea id="notes" rows={4} value={v.notes} onChange={set('notes')} className="field" placeholder="Allergies, inspiration, questions" /></div>
                <div className="sm:col-span-2">
                  <button type="submit" className="btn btn-primary w-full sm:w-auto">Send inquiry</button>
                  <p className="text-xs text-cocoa-soft mt-3">Sending an inquiry does not reserve a time slot.</p>
                </div>
              </form>
            )}
          </div>
          <aside className="lg:col-span-5 space-y-8">
            <div className="rounded-2xl border border-sand p-8">
              <h2 className="text-3xl">Studio details</h2>
              <p className="text-xs text-rose-deep mt-1">All placeholders</p>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-4"><L.MapPin size={20} className="text-rose-deep shrink-0" /><span>123 Sample Street, Placeholder City</span></li>
                <li className="flex gap-4"><L.Phone size={20} className="text-rose-deep shrink-0" /><span>(000) 000-0000</span></li>
                <li className="flex gap-4"><L.Mail size={20} className="text-rose-deep shrink-0" /><span>hello@example.com</span></li>
                <li className="flex gap-4"><L.Clock size={20} className="text-rose-deep shrink-0" /><span>Mon to Sat, 9:00 AM to 6:00 PM<br />Sunday, closed (sample hours)</span></li>
              </ul>
            </div>
            <div className="rounded-2xl bg-champagne p-8">
              <h3 className="text-2xl">Prefer to chat?</h3>
              <p className="text-sm text-cocoa-soft mt-2 leading-relaxed">A real studio would link its Messenger page here. This button is a placeholder.</p>
              <button type="button" onClick={(e) => e.preventDefault()} className="btn btn-ghost mt-5"><L.MessageCircle size={18} />Message on Messenger</button>
            </div>
          </aside>
        </div>
      </Section>
    </>
  )
}
