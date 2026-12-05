import { Flame, Leaf, Coffee } from 'lucide-react'
import { Img, Reveal, Wrap, Btn } from '../ui.jsx'
import { IMG, GALLERY } from '../data.js'

const POINTS = [
  [Leaf, 'Seasonal sourcing', 'The menu changes with what local suppliers bring in.'],
  [Flame, 'Cooked in the open', 'A wood oven and grill at the heart of the room.'],
  [Coffee, 'Coffee all day', 'Carefully brewed, from first cup to afternoon pause.'],
]
export default function About() {
  return (
    <>
      <Wrap className="grid items-center gap-10 py-14 md:grid-cols-2 md:gap-16 md:py-20">
        <div>
          <h1 className="font-serif text-5xl font-light leading-tight sm:text-6xl">Our story</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">What started as a small café with a single oven grew into a full dining room, still run on the same principle: cook simply, source carefully, and treat every guest like a regular.</p>
          <p className="mt-4 leading-relaxed text-ink/70">This is placeholder copy. Replace it with the real owner's story, team and milestones.</p>
        </div>
        <Img src={IMG.kitchen} alt="Chefs preparing food in the kitchen" className="aspect-[4/3] w-full rounded-md" />
      </Wrap>
      <section className="bg-stone/60 py-16">
        <Wrap>
          <h2 className="font-serif text-4xl font-light">The dining experience</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {POINTS.map(([I, t, d]) => (
              <Reveal key={t}><I className="text-moss" strokeWidth={1.5} /><h3 className="mt-3 font-serif text-2xl">{t}</h3><p className="mt-1 text-ink/70">{d}</p></Reveal>))}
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
