import { ArrowRight, MapPin, Star } from 'lucide-react'
import { Img, Reveal, Btn, Wrap } from '../ui.jsx'
import { IMG, MENU, CAT_TILES, REVIEWS, peso } from '../data.js'

export default function Home() {
  const featured = MENU.filter((m) => m.featured)
  return (
    <>
      {/* Hero: oversized type overlapping the photograph */}
      <section className="relative overflow-hidden">
        <Wrap className="grid items-end gap-8 pb-14 pt-12 md:grid-cols-12 md:pb-20 md:pt-16">
          <div className="hero-rise relative z-10 md:col-span-7 md:pb-10">
            <h1 className="font-serif text-5xl font-light leading-[1.02] sm:text-7xl lg:text-[5.5rem]">
              Good food,<br />unhurried<br /><em className="font-light">afternoons.</em>
            </h1>
            <p className="mt-6 max-w-md text-lg text-ink/75">Seasonal plates, wood-fired pizza and carefully brewed coffee. Come for breakfast, stay for dinner.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Btn href="#/contact">Reserve a table</Btn>
              <Btn href="#/menu" variant="ghost">View the menu</Btn>
            </div>
          </div>
          <div className="hero-rise md:col-span-5" style={{ animationDelay: '.15s' }}>
            <Img src={IMG.hero} alt="A plated dish on a restaurant table" className="aspect-[4/5] w-full rounded-t-[10rem] rounded-b-md" />
          </div>
        </Wrap>
      </section>

      <section className="bg-stone/60 py-20">
        <Wrap className="grid gap-10 md:grid-cols-2 md:gap-20">
          <Reveal><h2 className="font-serif text-4xl font-light leading-tight sm:text-5xl">A neighbourhood table for every part of the day.</h2></Reveal>
          <Reveal><p className="text-lg leading-relaxed text-ink/75">We cook with what is good this week and keep the menu short so every plate gets attention. Our kitchen runs from first coffee to last pour, and the dining room is built for long conversations.</p></Reveal>
        </Wrap>
      </section>

      <section className="py-20">
        <Wrap>
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-serif text-4xl font-light sm:text-5xl">Featured dishes</h2>
            <a href="#/menu" className="inline-flex items-center gap-1 text-sm text-moss hover:underline">Full menu <ArrowRight size={16} /></a>
          </Reveal>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {featured.map((d, i) => (
              <Reveal key={d.id} className={i === 1 ? 'md:mt-12' : ''}>
                <a href={`#/menu/${encodeURIComponent(d.cat)}`} className="group block">
                  <div className="overflow-hidden rounded-md"><Img src={d.img} alt={d.name} className="aspect-[4/5] w-full transition-transform duration-500 group-hover:scale-105" /></div>
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-2xl">{d.name}</h3><span className="text-sm text-ink/60">{peso(d.price)}</span>
                  </div>
                  <p className="mt-1 text-sm text-ink/70">{d.desc}</p>
                </a>
              </Reveal>))}
          </div>
        </Wrap>
      </section>

      <section className="pb-20">
        <Wrap>
          <Reveal><h2 className="font-serif text-4xl font-light sm:text-5xl">Browse by course</h2></Reveal>
          <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {CAT_TILES.map((c) => (
              <Reveal key={c.cat}>
                <a href={`#/menu/${encodeURIComponent(c.cat)}`} className="group relative block overflow-hidden rounded-md">
                  <Img src={c.img} alt={c.cat} className="aspect-[3/4] w-full transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 bg-ink/70 p-4 text-bone">
                    <p className="font-serif text-xl">{c.cat}</p><p className="text-xs text-bone/75">{c.note}</p>
                  </div>
                </a>
              </Reveal>))}
          </div>
        </Wrap>
      </section>

      <section className="bg-moss py-20 text-bone">
        <Wrap className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <Reveal><Img src={IMG.interior} alt="Warmly lit dining room" className="aspect-[4/3] w-full rounded-md" /></Reveal>
          <Reveal>
            <h2 className="font-serif text-4xl font-light sm:text-5xl">Built around the table.</h2>
            <p className="mt-5 max-w-md text-bone/85">Warm wood, soft light and an open kitchen. Our story began with a simple idea: serve honest food in a room where people want to linger.</p>
            <Btn href="#/about" variant="light" className="mt-8">Read our story</Btn>
          </Reveal>
        </Wrap>
      </section>

      <section className="py-20">
        <Wrap>
          <Reveal>
            <h2 className="font-serif text-4xl font-light sm:text-5xl">What guests say</h2>
            <p className="mt-2 text-sm text-ink/55">Fictional demo reviews for portfolio purposes.</p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {REVIEWS.map((r) => (
              <Reveal key={r.n}>
                <figure className="h-full border-t border-ink/20 pt-5">
                  <div className="flex gap-0.5 text-brass" aria-label="5 out of 5 stars">{[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
                  <blockquote className="mt-4 font-serif text-xl leading-snug">“{r.q}”</blockquote>
                  <figcaption className="mt-4 text-sm text-ink/60">{r.n}, demo guest</figcaption>
                </figure>
              </Reveal>))}
          </div>
        </Wrap>
      </section>

      <section className="pb-20">
        <Wrap>
          <Reveal className="rounded-md bg-stone px-6 py-14 text-center sm:px-12">
            <MapPin className="mx-auto text-moss" />
            <h2 className="mt-4 font-serif text-4xl font-light sm:text-5xl">Find a seat with us</h2>
            <p className="mx-auto mt-3 max-w-md text-ink/70">123 Sample Street, Your City. Open daily, 8:00 AM to 10:00 PM (placeholder hours).</p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Btn href="#/contact">Send a reservation inquiry</Btn>
              <Btn href="#/contact" variant="ghost">Contact us</Btn>
            </div>
          </Reveal>
        </Wrap>
      </section>
    </>
  )
}
