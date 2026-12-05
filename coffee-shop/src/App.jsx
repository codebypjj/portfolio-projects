import { useEffect, useState } from 'react'
import { Menu as MenuIcon, X, MapPin, Clock } from 'lucide-react'
import Home from './pages/Home.jsx'
import MenuPage from './pages/Menu.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import { Wrap } from './ui.jsx'

const LINKS = [['Home', '/'], ['Menu', '/menu'], ['About', '/about'], ['Contact', '/contact']]
const pages = { '': Home, menu: MenuPage, about: About, contact: Contact }

function useRoute() {
  const get = () => window.location.hash.replace(/^#\/?/, '').split('/')
  const [parts, setParts] = useState(get)
  useEffect(() => {
    const f = () => { setParts(get()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return parts
}

function Nav({ page }) {
  const [open, setOpen] = useState(false)
  useEffect(() => setOpen(false), [page])
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-bone/90 backdrop-blur">
      <Wrap className="flex h-16 items-center justify-between">
        <a href="#/" className="font-serif text-xl tracking-wide">YOUR COFFEE SHOP</a>
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {LINKS.map(([t, h]) => {
            const on = (h.replace('/', '') === page)
            return <a key={t} href={`#${h}`} aria-current={on ? 'page' : undefined}
              className={`border-b pb-0.5 text-sm transition-colors ${on ? 'border-roast text-roast' : 'border-transparent hover:border-ink/40'}`}>{t}</a>
          })}
          <a href="#/contact" className="rounded-full bg-roast px-5 py-2 text-sm text-bone transition-colors hover:bg-ink">Plan a visit</a>
        </nav>
        <button className="md:hidden" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <MenuIcon />}
        </button>
      </Wrap>
      {open && (
        <nav aria-label="Mobile" className="border-t border-ink/10 bg-bone md:hidden">
          <Wrap className="flex flex-col py-3">
            {LINKS.map(([t, h]) => <a key={t} href={`#${h}`} className="border-b border-ink/10 py-4 font-serif text-2xl last:border-0">{t}</a>)}
          </Wrap>
        </nav>)}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-ink text-bone/80">
      <Wrap className="grid gap-10 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl text-bone">YOUR COFFEE SHOP</p>
          <p className="mt-3 max-w-xs text-sm">Small-batch coffee, fresh bakes, and a seat that is yours for the afternoon.</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" />123 Sample Street, Your City</p>
          <p className="flex gap-2"><Clock size={16} className="mt-0.5 shrink-0" />Daily, 7:00 AM to 9:00 PM (placeholder)</p>
        </div>
        <ul className="space-y-2 text-sm">
          {LINKS.map(([t, h]) => <li key={t}><a href={`#${h}`} className="hover:text-bone">{t}</a></li>)}
        </ul>
      </Wrap>
      <div className="border-t border-bone/15 py-5 text-center text-xs text-bone/60">
        Demo website with fictional content. Prices, hours, reviews and address are placeholders.
      </div>
    </footer>
  )
}

export default function App() {
  const [page, param] = useRoute()
  const Page = pages[page] || Home
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:bg-bone focus:p-2">Skip to content</a>
      <Nav page={pages[page] ? page : ''} />
      <main id="main"><Page param={param} /></main>
      <Footer />
    </>
  )
}
