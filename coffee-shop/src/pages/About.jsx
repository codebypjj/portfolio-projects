import { Flame, Leaf, Coffee } from 'lucide-react'
import { Img, Reveal, Wrap, Btn } from '../ui.jsx'
import { IMG, GALLERY } from '../data.js'

const POINTS = [
  [Leaf, 'Carefully sourced beans', 'Single-origin coffee from small farms, roasted in small batches.'],
  [Flame, 'Baked every morning', 'Pastries and bread come fresh from the oven before we open.'],
  [Coffee, 'A seat for everyone', 'Work, read, meet a friend. Take your time, nobody is rushing you.'],
]
export default function About() {
  return (
    <>
      <Wrap className="grid items-center gap-10 py-14 md:grid-cols-2 md:gap-16 md:py-20">
        <div>
          <h1 className="font-serif text-5xl font-light leading-tight sm:text-6xl">Our story</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">What started as a tiny counter and one espresso machine grew into a neighbourhood favorite, still run on the same principle: brew carefully, bake fresh, and treat every guest like a regular.</p>
          <p className="mt-4 leading-relaxed text-ink/70">This is placeholder copy. Replace it with the real owner's story, team and milestones.</p>
        </div>
        <Img src={IMG.barista} alt="Barista pouring coffee at the counter" className="aspect-[4/3] w-full rounded-md" />
      </Wrap>
      <section className="bg-stone/60 py-16">
        <Wrap>
          <h2 className="font-serif text-4xl font-light">The café experience</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {POINTS.map(([I, t, d]) => (
              <Reveal key={t}><I className="text-roast" strokeWidth={1.5} /><h3 className="mt-3 font-serif text-2xl">{t}</h3><p className="mt-1 text-ink/70">{d}</p></Reveal>))}
          </div>
        </Wrap>
      </section>
      <Wrap className="py-16">
        <h2 className="font-serif text-4xl font-light">Gallery</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
          {GALLERY.map((src, i) => (
            <div key={i} className={`group overflow-hidden rounded-md ${i === 0 ? 'row-span-2' : ''}`}>
              <Img src={src} alt={`Gallery photo ${i + 1}`} className={`w-full transition-transform duration-500 group-hover:scale-105 ${i === 0 ? 'h-full min-h-[16rem]' : 'aspect-square'}`} />
            </div>))}
        </div>
        <div className="mt-12 text-center"><Btn href="#/contact">Plan your visit</Btn></div>
      </Wrap>
    </>
  )
}
