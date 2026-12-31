/* The menu, from the printed menu card.
   Each dish: [name, type, price] or [name, type, regular price, large price]
   type: 'veg' | 'egg' | 'nonveg'. Restart the server after a change.
   Prices can also be changed in the admin panel, which wins over this file. */
window.SHURIS_MENU = [
  { id: 'pizzas', name: 'Pizzas', items: [
    ['Onion Cheese Pizza', 'veg', 149],
    ['Corn Cheese Pizza', 'veg', 149],
    ['Margherita Pizza', 'veg', 159],
    ['Farm Fresh Pizza', 'veg', 159],
    ['Paneer Tikka Pizza', 'veg', 199],
    ['Veggie Overload Pizza', 'veg', 199],
    ['Chicken Tikka Pizza', 'nonveg', 229],
    ['Chicken Tandoori Pizza', 'nonveg', 229],
    ['Chicken Periperi Pizza', 'nonveg', 229]
  ]},
  { id: 'burgers', name: 'Burgers', items: [
    ['Classic Veg Burger', 'veg', 99],
    ['Cheese Veg Burger', 'veg', 129],
    ['Double Veg Supreme Burger', 'veg', 169],
    ['Classic Chicken Burger', 'nonveg', 119],
    ['Cheese Chicken Burger', 'nonveg', 159],
    ['Double Chicken Loaded Burger', 'nonveg', 249]
  ]},
  { id: 'sandwiches', name: 'Sandwiches', items: [
    ['Classic Veg Sandwich', 'veg', 79],
    ['Cheese Veggie Sandwich', 'veg', 99],
    ['Paneer Tikka Sandwich', 'veg', 119],
    ['Paneer Kabab Sandwich', 'veg', 119],
    ['Classic Chicken Sandwich', 'nonveg', 99],
    ['Cheese Chicken Sandwich', 'nonveg', 119],
    ['Chicken Kabab Sandwich', 'nonveg', 139],
    ['Chicken Tikka Sandwich', 'nonveg', 139]
  ]},
  { id: 'wraps', name: 'Wraps', items: [
    ['Paneer Kabab Wrap', 'veg', 119],
    ['Paneer Tikka Wrap', 'veg', 119],
    ['Chicken Kabab Wrap', 'nonveg', 149],
    ['Chicken Tikka Wrap', 'nonveg', 149]
  ]},
  { id: 'pasta', name: 'Pasta', items: [
    ['Red Sauce Pasta (Arrabbiata)', 'veg', 149],
    ['Classic White Sauce Pasta', 'veg', 179],
    ['Mix Sauce Pasta', 'veg', 199]
  ]},
  { id: 'momos', name: 'Momos', items: [
    ['Steamed Veg Momos', 'veg', 89],
    ['Fried Veg Momos', 'veg', 109],
    ['Steamed Chicken Momos', 'nonveg', 119],
    ['Fried Chicken Momos', 'nonveg', 139]
  ]},
  { id: 'snacks', name: 'Snacks and starters', items: [
    ['Garlic Bread (2 pcs)', 'veg', 69],
    ['French Fries', 'veg', 79],
    ['Cheese Garlic Bread', 'veg', 99],
    ['Peri Peri Fries', 'veg', 99],
    ['Cheese Corn Balls (6 pcs)', 'veg', 129],
    ['Crispy Veg Fingers (6 pcs)', 'veg', 129],
    ['Chicken Nuggets (6 pcs)', 'nonveg', 159],
    ['Crispy Chicken Popcorn', 'nonveg', 159],
    ['Chicken Fingers (6 pcs)', 'nonveg', 159]
  ]},
  { id: 'cool', name: 'Cool and classic', items: [
    ['Original Classic Mojito', 'veg', 79],
    ['Strawberry Delight', 'veg', 79],
    ['Blue Lagoon', 'veg', 79],
    ['Blueberry Mojito', 'veg', 79],
    ['Lemon Iced Cooler', 'veg', 79],
    ['Green Apple Mojito', 'veg', 79],
    ['Kala Khatta Twist', 'veg', 99]
  ]},
  { id: 'shakes', name: 'Milkshakes', items: [
    ['Rose Milk Shake', 'veg', 119],
    ['Blueberry Milk Shake', 'veg', 149],
    ['Strawberry Milk Shake', 'veg', 149],
    ['Chocolate Hazelnut Shake', 'veg', 159],
    ['Vanilla Caramel Shake', 'veg', 159],
    ['Oreo Milk Shake', 'veg', 159],
    ['Kit Kat Milk Shake', 'veg', 159],
    ['Nuts Overload Shake', 'veg', 179]
  ]},
  { id: 'hot-coffee', name: 'Hot coffee', items: [
    ['Cappuccino', 'veg', 149],
    ['Café Latte', 'veg', 149],
    ['Hot Chocolate', 'veg', 149],
    ['Flat White', 'veg', 149],
    ['Mocha', 'veg', 149]
  ]},
  { id: 'cold-coffee', name: 'Cold coffee', items: [
    ['Classic Cold Coffee', 'veg', 179],
    ['Iced Latte', 'veg', 179],
    ['Vanilla Cappuccino', 'veg', 179],
    ['Iced Mocha', 'veg', 179],
    ['Hazelnut Latte', 'veg', 179],
    ['Shuri’s Signature Coffee', 'veg', 199]
  ]},
  { id: 'tea', name: 'Herbs tea', items: [
    ['Tea', 'veg', 15],
    ['Ginger Tea', 'veg', 20],
    ['Elachi Tea', 'veg', 20],
    ['Lemon Tea', 'veg', 20],
    ['Green Tea', 'veg', 20],
    ['Coffee', 'veg', 30]
  ]}
];

/* New Year offers, from the two posters. They leave the site by themselves after lastDay (Indian time).
   discounts: percent off when the menu items come to more than "above" rupees, biggest first. Cakes get no discount and do not count towards it. */
window.SHURIS_OFFERS = {
  lastDay: '2027-01-01',
  discounts: [{ above: 999, percent: 20 }, { above: 499, percent: 10 }],
  cakes: { id: 'cakes', name: 'New Year cakes', sizes: ['½ kg', '1 kg'], gifts: ['free 500 ml cool drink', 'free 1 litre cool drink'], items: [
    ['Pineapple Cake', 'veg', 349, 599],
    ['Butterscotch Cake', 'veg', 349, 599],
    ['Black Forest Cake', 'veg', 349, 599]
  ]}
};
window.SHURIS_OFFERS_ON = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }) <= window.SHURIS_OFFERS.lastDay;

/* The automatic discount. Used by the cart and again by server.js, so both always agree. lines: [{ price, qty, cake }] */
window.SHURIS_DISCOUNT = lines => {
  const amount = lines.reduce((n, l) => n + (l.cake ? 0 : l.price * l.qty), 0);
  const d = window.SHURIS_OFFERS_ON() && window.SHURIS_OFFERS.discounts.find(d => amount > d.above);
  return d ? { amount, off: Math.round(amount * d.percent / 100), offer: `New Year offer, ${d.percent}% off` } : { amount, off: 0, offer: '' };
};

/* Turns the lists above into things that can be ordered. Used by the pages and by server.js.
   SHURIS_EDITS holds the changes made in the admin panel (prices, new and removed dishes). server.js adds it to the end of this file. */
window.SHURIS_BUILD = () => {
  const slug = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const edits = (window.SHURIS_EDITS || []).map(e => ({ ...e, added: !!e.added, removed: !!e.removed })), byItem = new Map(edits.map(e => [e.item, e]));
  const cakes = window.SHURIS_OFFERS.cakes, menu = [...(window.SHURIS_OFFERS_ON() ? [cakes] : []), ...window.SHURIS_MENU];
  const rows = menu.flatMap(s => [
    ...s.items.map(([name, type, single, full]) => {
      const row = { item: `${s.id}-${slug(name)}`, section: s.id, name, type, single, full: full ?? null, added: false, removed: false };
      return { ...row, ...byItem.get(row.item) };
    }),
    ...edits.filter(e => e.added && e.section === s.id)]);
  const built = menu.map(s => ({ id: s.id, name: s.name, items: rows.filter(r => r.section === s.id && !r.removed).map(({ item: id, name, type, single, full }) => {
    if (s === cakes) {
      const size = (n, price) => ({ id: n ? id + '-large' : id, item: id, name: `${name} (${s.sizes[n]}) with ${s.gifts[n]}`, type, price, size: s.sizes[n], gift: s.gifts[n], cake: true });
      return { id, name, type, sizes: [size(0, single), ...(full == null ? [] : [size(1, full)])] };
    }
    const sizes = full == null ? [{ id, item: id, name, type, price: single, size: '' }]
      : [{ id, item: id, name: name + ' (Regular)', type, price: single, size: 'Regular' }, { id: id + '-large', item: id, name: name + ' (Large)', type, price: full, size: 'Large' }];
    return { id, name, type, sizes };
  }) })).filter(s => s.items.length);
  return { sections: built.filter(s => s.id !== cakes.id), cakes: built.find(s => s.id === cakes.id)?.items || [], all: built.flatMap(s => s.items.flatMap(i => i.sizes)), rows };
};
