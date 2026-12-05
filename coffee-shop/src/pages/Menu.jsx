import { useEffect, useState } from 'react'
import { Img, Reveal, Wrap } from '../ui.jsx'
import { CATEGORIES, MENU, peso } from '../data.js'

export default function Menu({ param }) {
  const initial = CATEGORIES.includes(decodeURIComponent(param || '')) ? decodeURIComponent(param) : 'All'
  const [cat, setCat] = useState(initial)
  useEffect(() => setCat(initial), [initial])
  const items = cat === 'All' ? MENU : MENU.filter((m) => m.cat === cat)
  return (
    <Wrap className="py-14 md:py-20">
      <h1 className="font-serif text-5xl font-light sm:text-6xl">The menu</h1>
      <p className="mt-3 max-w-lg text-ink/70">Brewed and baked to order. Prices shown are sample placeholders.</p>
      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {CATEGORIES.map((c) => (
          <button key={c} aria-pressed={cat === c} onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${cat === c ? 'border-roast bg-roast text-bone' : 'border-ink/20 hover:border-ink'}`}>{c}</button>))}
      </div>
      <p className="sr-only" aria-live="polite">{items.length} items shown</p>
      <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((d) => (
          <Reveal key={d.id + cat}>
            <article className="group">
              <div className="overflow-hidden rounded-md"><Img src={d.img} alt={d.name} className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105" /></div>
              <div className="mt-4 flex items-baseline justify-between gap-4 border-b border-ink/15 pb-2">
                <h2 className="font-serif text-2xl">{d.name}</h2><span className="font-medium text-roast">{peso(d.price)}</span>
              </div>
              <p className="mt-2 text-sm text-ink/70">{d.desc}</p>
              <p className="mt-1 text-xs text-ink/45">{d.cat}</p>
            </article>
          </Reveal>))}
      </div>
    </Wrap>
  )
}
