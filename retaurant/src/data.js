const u = (id, w = 900) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`
export const IMG = {
  hero: u('photo-1414235077428-338989a2e8c0', 1400),
  interior: u('photo-1517248135467-4c7edcad34c4', 1200),
  interior2: u('photo-1555396273-367ea4eb4db5', 1200),
  coffee: u('photo-1495474472287-4d71bcdd2085'),
  table: u('photo-1559339352-11d035aa65de', 1200),
  kitchen: u('photo-1556910103-1c02745aae4d', 1200),
}
export const CATEGORIES = ['All', 'Breakfast', 'Starters', 'Mains', 'Desserts', 'Coffee & Drinks']
export const MENU = [
  { id: 1, cat: 'Breakfast', name: 'Ricotta Pancakes', desc: 'Whipped ricotta, seasonal fruit, brown butter syrup.', price: 320, img: u('photo-1567620905732-2d1ec7ab7445') },
  { id: 2, cat: 'Breakfast', name: 'Smashed Avocado Toast', desc: 'Sourdough, poached egg, chili oil, lime, toasted seeds.', price: 290, img: u('photo-1482049016688-2d3e1b311543') },
  { id: 3, cat: 'Starters', name: 'Harvest Salad', desc: 'Roasted squash, greens, goat cheese, citrus vinaigrette.', price: 260, img: u('photo-1512621776951-a57141f2eefd') },
  { id: 4, cat: 'Starters', name: 'Charred Vegetable Bowl', desc: 'Grilled seasonal vegetables, herb yogurt, flatbread.', price: 280, img: u('photo-1546069901-ba9599a7e63c') },
  { id: 5, cat: 'Mains', name: 'Hand-Cut Pappardelle', desc: 'Slow-braised beef ragù, parmesan, fresh herbs.', price: 480, img: u('photo-1473093295043-cdd812d0e601'), featured: true },
  { id: 6, cat: 'Mains', name: 'House Burger', desc: 'Dry-aged beef, aged cheddar, pickles, brioche, crisp fries.', price: 450, img: u('photo-1551782450-a2132b4ba21d') },
  { id: 7, cat: 'Mains', name: 'Wood-Fired Pizza', desc: 'Tomato, mozzarella, basil, finished with olive oil.', price: 420, img: u('photo-1565299624946-b28f40a0ae38'), featured: true },
  { id: 8, cat: 'Mains', name: 'Roasted Chicken Plate', desc: 'Herb-marinated half chicken, roasted potatoes, pan jus.', price: 520, img: u('photo-1504674900247-0877df9cc836'), featured: true },
  { id: 9, cat: 'Desserts', name: 'Burnt Honey Tart', desc: 'Buttery crust, honey custard, flaky salt.', price: 240, img: u('photo-1488477181946-6428a0291777') },
  { id: 10, cat: 'Desserts', name: 'Chocolate Pot', desc: 'Dark chocolate cream, olive oil, sea salt, toasted bread.', price: 230, img: u('photo-1476224203421-9ac39bcb3327') },
  { id: 11, cat: 'Coffee & Drinks', name: 'Flat White', desc: 'Double espresso, steamed milk, a silky finish.', price: 150, img: u('photo-1509042239860-f550ce710b93') },
  { id: 12, cat: 'Coffee & Drinks', name: 'Iced Citrus Cold Brew', desc: 'Slow-steeped cold brew, orange peel, tonic.', price: 170, img: u('photo-1495474472287-4d71bcdd2085') },
]
export const CAT_TILES = [
  { cat: 'Breakfast', note: 'Slow mornings, from 8 AM', img: MENU[0].img },
  { cat: 'Mains', note: 'Pasta, grill and wood-fired', img: MENU[4].img },
  { cat: 'Desserts', note: 'Small and sweet', img: MENU[8].img },
  { cat: 'Coffee & Drinks', note: 'Brewed all day', img: MENU[10].img },
]
export const REVIEWS = [
  { q: 'The pasta alone is worth the trip. Warm room, easy service, and nobody rushed us.', n: 'Maria S.' },
  { q: 'Our go-to for weekend brunch. The pancakes and the flat white are a perfect pair.', n: 'Daniel R.' },
  { q: 'Booked a table for a family birthday and everything felt thoughtful, not fussy.', n: 'Ana L.' },
]
export const GALLERY = [IMG.interior, IMG.table, MENU[4].img, IMG.coffee, MENU[6].img, IMG.interior2]
export const peso = (n) => `₱${n}`
