const u = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`
export const IMG = {
  hero: u('photo-1559925393-8be0ec4767c8', 1400),
  interior: u('photo-1554118811-1e0d58224f24', 1200),
  interior2: u('photo-1521017432531-fbd92d768814', 1200),
  beans: u('photo-1447933601403-0c6688de566e'),
  barista: u('photo-1517701550927-30cf4ba1dba5', 1200),
}
export const CATEGORIES = ['All', 'Espresso', 'Brewed & Cold', 'Non-Coffee', 'Pastries', 'Light Bites']
export const MENU = [
  { id: 1, cat: 'Espresso', name: 'Flat White', desc: 'Double ristretto, silky steamed milk, a thin microfoam.', price: 150, img: u('photo-1509042239860-f550ce710b93'), featured: true },
  { id: 2, cat: 'Espresso', name: 'Cappuccino', desc: 'Balanced espresso, velvety foam, dusted with cocoa.', price: 140, img: u('photo-1495474472287-4d71bcdd2085') },
  { id: 3, cat: 'Espresso', name: 'Honey Oat Latte', desc: 'Espresso, steamed oat milk, local honey, a pinch of salt.', price: 175, img: u('photo-1461023058943-07fcbe16d735'), featured: true },
  { id: 4, cat: 'Brewed & Cold', name: 'Pour-Over of the Day', desc: 'Single-origin beans brewed by hand, clean and bright.', price: 180, img: u('photo-1442512595331-e89e73853f31') },
  { id: 5, cat: 'Brewed & Cold', name: 'Iced Citrus Cold Brew', desc: '16-hour cold brew, orange peel, a splash of tonic.', price: 170, img: u('photo-1517487881594-2787fef5ebf7'), featured: true },
  { id: 6, cat: 'Brewed & Cold', name: 'Iced Spanish Latte', desc: 'Espresso, milk and sweet condensed milk over ice.', price: 165, img: u('photo-1519676867240-f03562e64548') },
  { id: 7, cat: 'Non-Coffee', name: 'Ceremonial Matcha', desc: 'Stone-whisked matcha with your choice of milk.', price: 175, img: u('photo-1536256263959-770b48d82b0a') },
  { id: 8, cat: 'Non-Coffee', name: 'Dark Hot Chocolate', desc: 'Dark chocolate melted into steamed milk, lightly sweet.', price: 160, img: u('photo-1542990253-0d0f5be5f0ed') },
  { id: 9, cat: 'Pastries', name: 'Butter Croissant', desc: 'Laminated daily, crisp outside and soft within.', price: 130, img: u('photo-1555507036-ab1f4038808a') },
  { id: 10, cat: 'Pastries', name: 'Burnt Basque Cheesecake', desc: 'Creamy center, caramelized top, baked each morning.', price: 220, img: u('photo-1578985545062-69928b1d9587') },
  { id: 11, cat: 'Light Bites', name: 'Avocado Toast', desc: 'Sourdough, smashed avocado, chili oil, toasted seeds.', price: 260, img: u('photo-1482049016688-2d3e1b311543') },
  { id: 12, cat: 'Light Bites', name: 'Ham & Cheese Toastie', desc: 'Grilled sourdough, melted cheese, a side of pickles.', price: 240, img: u('photo-1509440159596-0249088772ff') },
]
export const CAT_TILES = [
  { cat: 'Espresso', note: 'Pulled to order', img: MENU[0].img },
  { cat: 'Brewed & Cold', note: 'Slow and refreshing', img: MENU[4].img },
  { cat: 'Pastries', note: 'Baked fresh daily', img: MENU[8].img },
  { cat: 'Light Bites', note: 'Easy plates, all day', img: MENU[10].img },
]
export const REVIEWS = [
  { q: 'The flat white is the best on this side of town, and the staff remember your order.', n: 'Maria S.' },
  { q: 'My remote-work spot. Good wifi, plenty of outlets, and the croissants sell out for a reason.', n: 'Daniel R.' },
  { q: 'We held a small book club here. Relaxed, warm, and nobody rushed us out.', n: 'Ana L.' },
]
export const GALLERY = [IMG.interior, IMG.beans, MENU[2].img, IMG.barista, MENU[8].img, IMG.interior2]
export const peso = (n) => `₱${n}`
