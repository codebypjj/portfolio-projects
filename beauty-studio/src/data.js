const u = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`

export const IMG = {
  hero: u('photo-1560066984-138dadb4c035', 1400),
  intro: u('photo-1522337360788-8b13dee7a37e', 900),
  hair: u('photo-1522337360788-8b13dee7a37e'),
  hairTreat: u('photo-1562322140-8baeececf3df'),
  nails: u('photo-1604654894610-df63bc536371'),
  facial: u('photo-1570172619644-dfd03ed5d881'),
  lash: u('photo-1583001931096-959e9a1a6223'),
  spa: u('photo-1540555700478-4be289fbecef'),
  skin: u('photo-1596462502278-27bfdc403348'),
  makeup: u('photo-1487412947147-5cebf100ffc2'),
  salon: u('photo-1560066984-138dadb4c035'),
  candle: u('photo-1519823551278-64ac92734fb1'),
}

export const CATEGORIES = [
  { id: 'hair', name: 'Hair Styling', icon: 'Scissors', img: IMG.hair,
    blurb: 'Cuts and styling shaped around your features and daily routine.',
    items: [
      ['Signature Cut & Blow-dry', 'Consultation, wash, precision cut and finish.', 1200],
      ['Event Styling', 'Soft waves, sleek updos or polished braids.', 1800],
      ['Color Refresh', 'Gloss or root touch-up for lasting shine.', 2800] ] },
  { id: 'treat', name: 'Hair Treatments', icon: 'Droplets', img: IMG.hairTreat,
    blurb: 'Restorative care for hair that feels dry, dull or overworked.',
    items: [
      ['Deep Repair Ritual', 'Protein-rich mask with a warm steam finish.', 1600],
      ['Scalp Renewal', 'Gentle exfoliation and massage for a calm scalp.', 1400],
      ['Smoothing Gloss', 'Frizz control with a mirror-like shine.', 2500] ] },
  { id: 'nails', name: 'Manicure and Pedicure', icon: 'Hand', img: IMG.nails,
    blurb: 'Meticulous nail care in soft, neutral and classic shades.',
    items: [
      ['Classic Manicure', 'Shape, cuticle care, hydrating massage, polish.', 700],
      ['Spa Pedicure', 'Soak, scrub, mask and polish for tired feet.', 1000],
      ['Gel Finish', 'Long-wear color with a glossy, chip-free finish.', 1100] ] },
  { id: 'facial', name: 'Facial Treatments', icon: 'Sparkles', img: IMG.facial,
    blurb: 'Skin analysis and tailored facials for a calm, even glow.',
    items: [
      ['Radiance Facial', 'Cleansing, exfoliation and a brightening mask.', 2200],
      ['Hydration Therapy', 'Deep moisture for dry or tight skin.', 2400],
      ['Calming Skin Reset', 'Soothing care for sensitive, easily flushed skin.', 2600] ] },
  { id: 'lash', name: 'Lash and Brow Services', icon: 'Eye', img: IMG.lash,
    blurb: 'Defined, natural-looking eyes with gentle, careful technique.',
    items: [
      ['Lash Lift & Tint', 'Curl and color for a naturally open look.', 1500],
      ['Brow Shaping', 'Mapped and tidied to flatter your face.', 600],
      ['Brow Lamination', 'Brushed-up, fuller brows that hold for weeks.', 1700] ] },
  { id: 'spa', name: 'Spa and Relaxation', icon: 'Leaf', img: IMG.spa,
    blurb: 'Slow, quiet treatments to release tension and reset.',
    items: [
      ['Aromatherapy Massage', 'Full-body massage with warm botanical oils.', 2400],
      ['Back & Shoulder Release', 'Targeted pressure for desk-day tension.', 1500],
      ['Body Polish & Wrap', 'Exfoliation followed by a nourishing wrap.', 2900] ] },
]

export const SIGNATURES = [
  { name: 'The Quiet Hour', img: IMG.candle, price: 4200, time: '90 min',
    desc: 'Aromatherapy massage, a gentle facial and herbal tea in our relaxation room.' },
  { name: 'Radiance Ritual', img: IMG.skin, price: 3600, time: '75 min',
    desc: 'Skin analysis, deep cleanse, brightening mask and hydrating finish.' },
  { name: 'Bridal Preparation', img: IMG.makeup, price: 6800, time: '3 hrs',
    desc: 'Hair styling, makeup and manicure, planned together before the big day.' },
]

export const GALLERY = [
  { img: IMG.hair, cat: 'Hair', label: 'Soft waves', tall: true },
  { img: IMG.nails, cat: 'Nails', label: 'Neutral polish' },
  { img: IMG.facial, cat: 'Skin', label: 'Glow facial' },
  { img: IMG.salon, cat: 'Studio', label: 'The styling floor', tall: true },
  { img: IMG.spa, cat: 'Spa', label: 'Treatment room' },
  { img: IMG.makeup, cat: 'Skin', label: 'Soft makeup' },
  { img: IMG.hairTreat, cat: 'Hair', label: 'Shine finish' },
  { img: IMG.lash, cat: 'Lashes', label: 'Lash lift', tall: true },
  { img: IMG.candle, cat: 'Spa', label: 'Quiet corner' },
  { img: IMG.skin, cat: 'Studio', label: 'Skincare shelf' },
]

export const TESTIMONIALS = [
  ['Demo Guest A', 'Signature Cut & Blow-dry', 'I finally left a salon with hair that looked like me, only better.'],
  ['Demo Guest B', 'Radiance Facial', 'Unhurried, thoughtful and genuinely relaxing. My skin felt calm for days.'],
  ['Demo Guest C', 'The Quiet Hour', 'The kind of afternoon I did not know I needed.'],
]
export const TIMES = ['09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM']
export const peso = (n) => `₱${n.toLocaleString()}`
