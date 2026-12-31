(() => {
  const TYPES = { veg: 'Veg', egg: 'Egg', nonveg: 'Non-veg' };
  const { sections, cakes, all } = window.SHURIS_BUILD(), art = window.SHURIS_ART;
  const byId = new Map(all.map(i => [i.id, i]));
  const mark = t => `<i class="mark ${t}" role="img" aria-label="${TYPES[t]}"></i>`;

  $('#chat').href = waLink('Hello, I have a question for Shuri’s Cafe.');
  $('#mail').href = 'mailto:' + C.email;
  $('#year').textContent = new Date().getFullYear();
  $('#payHow').textContent = C.upiId ? 'Pay by UPI, or when you receive it.' : 'Pay when it is delivered or when you pick it up.';

  /* ---------- cart state ---------- */
  const KEY = 'shuris-cart';
  let cart = {};
  try {
    for (const [id, q] of Object.entries(JSON.parse(localStorage.getItem(KEY)) || {}))
      if (byId.has(id) && Number.isInteger(q) && q > 0) cart[id] = q;
  } catch { /* no saved cart */ }
  const summary = () => {
    const lines = [...byId.values()].filter(i => cart[i.id]).map(i => ({ ...i, qty: cart[i.id] }));
    const subtotal = lines.reduce((n, l) => n + l.price * l.qty, 0);
    const deal = window.SHURIS_DISCOUNT(lines);
    return { lines, count: lines.reduce((n, l) => n + l.qty, 0), subtotal, menuAmount: deal.amount, discount: deal.off, offer: deal.offer, total: subtotal - deal.off };
  };
  // Set while the customer changes an order they have placed: its ID. Kept over a page refresh, like the cart.
  const EDIT = 'shuris-editing';
  let editing = '', last = null;
  try { editing = localStorage.getItem(EDIT) || ''; } catch { /* private mode */ }
  if (!savedKeys()[editing]) editing = '';
  const setEditing = id => { editing = id; try { if (id) localStorage.setItem(EDIT, id); else localStorage.removeItem(EDIT); } catch { /* private mode */ } };
  const cartTitle = () => editing ? 'Change your order' : 'Your cart';
  // One key per version of the order, so a retry on a bad connection cannot place it twice.
  let key; const newKey = () => { key = Array.from(crypto.getRandomValues(new Uint32Array(4)), n => n.toString(36)).join('-'); };

  let out = new Set();   // dishes the cafe has marked out of stock
  const controls = i => out.has(i.item) ? '<span class="out">Out of stock</span>' : cart[i.id]
    ? `<div class="qty" role="group" aria-label="${i.name} quantity"><button type="button" data-id="${i.id}" data-d="-1" aria-label="One less ${i.name}">−</button><b>${cart[i.id]}</b><button type="button" data-id="${i.id}" data-d="1" aria-label="One more ${i.name}">+</button></div>`
    : `<button type="button" class="btn btn--line add" data-id="${i.id}" data-d="1" aria-label="Add ${i.name}">Add</button>`;

  function change(id, d, scope) {
    const next = Math.min(200, Math.max(0, (cart[id] || 0) + d));
    $('#placed').hidden = true;
    if (next) cart[id] = next; else delete cart[id];
    render();
    // the buttons were redrawn: keep keyboard focus where the person was
    const again = $(`[data-id="${id}"][data-d="${d}"]`, scope) || $(`[data-id="${id}"]`, scope);
    (again || (scope.id === 'cart' && $('#closeCart')))?.focus({ preventScroll: true });
    $('#live').textContent = `${byId.get(id).name}: ${next} in cart`;
  }

  /* ---------- menu ---------- */
  $('#list').innerHTML = sections.map(s => `<section class="sec" id="${s.id}"><header>${art(s.id)}<h3>${s.name}</h3></header><ul>${s.items.map(i =>
    `<li data-item="${i.id}">${mark(i.type)}<span class="name">${i.name}</span><div class="sizes">${i.sizes.map(z =>
      `<div class="size"><span>${z.size} <b class="price">${rs(z.price)}</b></span><span class="ctl" data-ctl="${z.id}"></span></div>`).join('')}</div></li>`).join('')}</ul></section>`).join('');
  $('#jump').innerHTML = sections.map(s => `<a href="#${s.id}">${s.name}</a>`).join('');
  $('#filter [data-f=egg]').hidden = !all.some(i => i.type === 'egg');

  const star = byId.get('cold-coffee-shuris-signature-coffee');
  if (star) {
    $('#star').hidden = false; $('#starArt').innerHTML = art('cold-coffee');
    $('#starName').textContent = star.name; $('#starPrice').textContent = rs(star.price); $('#starCtl').dataset.ctl = star.id;
  }

  /* ---------- New Year offers ---------- */
  const offersOn = window.SHURIS_OFFERS_ON(), O = window.SHURIS_OFFERS;
  const lastDay = new Date(O.lastDay + 'T12:00:00+05:30').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' });
  $$('[data-offers]').forEach(e => { e.hidden = !offersOn; });
  $('#offerEnds').textContent = `Up to ${lastDay}.`;
  $('#deals').innerHTML = [...O.discounts].reverse().map(d => `<li><b>${d.percent}% off</b><span>on orders above ${rs(d.above)}</span></li>`).join('');
  $('#cakes').hidden = !cakes.length;
  const photos = { 'cakes-pineapple-cake': 'pineapple', 'cakes-butterscotch-cake': 'butterscotch', 'cakes-black-forest-cake': 'black-forest' };
  $('#cakeList').innerHTML = cakes.map(c => `<li>${photos[c.id] ? `<img src="/images/offers/${photos[c.id]}.webp" alt="" width="720" height="510" loading="lazy" />` : ''}<div>
    <h4>${mark(c.type)}${c.name}</h4>${c.sizes.map(z => `<div class="cake"><p><b>${z.size}</b> <b class="price">${rs(z.price)}</b><small>with a ${z.gift}</small></p><span class="ctl" data-ctl="${z.id}"></span></div>`).join('')}</div></li>`).join('');

  let filter = 'all';
  function applyFilter() {
    const words = $('#search').value.toLowerCase().split(/\s+/).filter(Boolean);
    let any = false;
    for (const s of sections) {
      let shown = false;
      for (const i of s.items) {
        const hay = (i.name + ' ' + s.name).toLowerCase();
        const ok = (filter === 'all' || i.type === filter) && words.every(w => hay.includes(w));
        $(`[data-item="${i.id}"]`).hidden = !ok; shown ||= ok;
      }
      $('#' + s.id).hidden = !shown; $(`#jump [href="#${s.id}"]`).hidden = !shown; any ||= shown;
    }
    $('#none').hidden = any;
  }
  $('#search').addEventListener('input', applyFilter);
  $('#filter').addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filter = b.dataset.f; $$('#filter button').forEach(x => x.setAttribute('aria-pressed', x === b)); applyFilter();
  });

  const dlg = $('#cart'), form = $('#checkout');

  /* ---------- drawing the cart ---------- */
  function render() {
    try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch { /* private mode */ }
    const s = summary(); newKey();
    $$('[data-ctl]').forEach(c => { const i = byId.get(c.dataset.ctl); c.innerHTML = controls(i); c.closest('li')?.classList.toggle('is-out', out.has(i.item)); });
    $$('[data-count]').forEach(e => { e.textContent = s.count; });
    $('#cartbar').hidden = !s.count;
    document.body.classList.toggle('has-bar', s.count > 0);
    $('#barText').textContent = `${s.count} ${s.count === 1 ? 'item' : 'items'}, ${rs(s.total)}`;
    $('#empty').hidden = s.count > 0 || !$('#placed').hidden; form.hidden = !s.count;
    $('#editing').hidden = !editing || !$('#placed').hidden; $('#editId').textContent = editing;
    $('#clear').hidden = !!editing; $('#place').textContent = editing ? 'Update order' : 'Place order';
    $('#lines').innerHTML = s.lines.map(l => `<li><span class="name">${l.name}${out.has(l.item) ? '<br><span class="out">Out of stock</span>' : ''}</span>${out.has(l.item) ? `<button type="button" class="btn btn--line" data-id="${l.id}" data-d="-200" aria-label="Remove ${l.name}">Remove</button>` : controls(l)}<span class="price">${rs(l.price * l.qty)}</span></li>`).join('');
    $('#total').textContent = rs(s.total);
    $('#offLine').hidden = !s.discount; $('#offName').textContent = s.offer; $('#off').textContent = '−' + rs(s.discount);
    const nextDeal = offersOn && [...O.discounts].reverse().find(d => s.menuAmount <= d.above), hasCake = s.lines.some(l => l.cake);
    $('#nextDeal').hidden = !nextDeal;
    if (nextDeal) $('#nextDeal').textContent = `Add ${rs(nextDeal.above + 1 - s.menuAmount)} more from the menu to get ${nextDeal.percent}% off.${hasCake ? ' Cakes are not included in this offer.' : ''}`;
    $('#forCake').hidden = !hasCake; form.elements.day.required = hasCake;
    $('#formError').hidden = true;
    const short = C.freeDeliveryFrom - s.subtotal;
    $('#freeNote').hidden = !C.freeDeliveryFrom;
    $('#freeNote').textContent = short > 0 ? `Add ${rs(short)} more for free delivery. Below ${rs(C.freeDeliveryFrom)}, we confirm the delivery charge on WhatsApp.` : 'You get free delivery on this order.';
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('[data-d]');
    if (b) change(b.dataset.id, +b.dataset.d, b.closest('#cart, #star, #offers, #list'));
  });

  $$('[data-open-cart]').forEach(b => b.addEventListener('click', () => {
    if (summary().count || editing) { $('#placed').hidden = true; render(); }
    if ($('#placed').hidden) $('#cartTitle').textContent = cartTitle();
    dlg.showModal();
  }));
  $('#closeCart').addEventListener('click', () => dlg.close());
  const toMenu = () => { dlg.close(); $('#menu').scrollIntoView(); };   // the cart is kept
  $('#editItems').addEventListener('click', toMenu);
  // From the order placed screen, the same dishes go back in the cart and the order is changed, not placed twice.
  // Once the cafe has confirmed it, new dishes have to be a separate order.
  const canEdit = on => {
    $('#moreItems').textContent = on ? 'Change this order' : 'Start a new order';
    $('#moreHint').textContent = on ? 'You can add or remove items until we confirm it.' : 'We have confirmed this order, so new items will be a separate order.';
    if (!on) last = null;
  };
  $('#moreItems').addEventListener('click', async e => {
    if (last) {
      const b = e.currentTarget, was = last; b.disabled = true;
      const o = await api('/orders/' + was.id).catch(() => null);   // offline: the server checks again on saving
      b.disabled = false;
      if (o && o.status !== 'received') return canEdit(false);
      if (o) form.elements.pay.value = o.pay;
      cart = { ...was.cart }; setEditing(was.id); $('#placed').hidden = true; render();
    }
    toMenu();
  });
  const stopEdit = () => {   // back to the order placed screen, unless the page was refreshed since
    setEditing(''); cart = {}; $('#placed').hidden = !last; render(); $('#cartTitle').textContent = last ? 'Order placed' : cartTitle();
  };
  $('#stopEdit').addEventListener('click', () => { stopEdit(); $('#closeCart').focus(); });
  if (editing) api('/orders/' + editing).then(o => {
    if (o.status !== 'received') return stopEdit();
    form.elements.mode.value = o.mode; form.elements.pay.value = o.pay; form.elements.time.value = o.pickup; setMode(); render();
  }).catch(() => {});
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  $('#clear').addEventListener('click', () => { cart = {}; render(); $('#closeCart').focus(); });

  $('#payChoice').hidden = !C.upiId; $('#payOnly').hidden = !!C.upiId;
  function setMode() {
    const delivery = form.elements.mode.value === 'Delivery';
    $('#forDelivery').hidden = !delivery; $('#forTakeaway').hidden = delivery;
    form.elements.address.required = delivery; form.elements.time.required = !delivery;
    $$('[data-pay-later]').forEach(e => { e.textContent = payName('later', form.elements.mode.value); });
    $('#formError').hidden = true;
  }
  $$('[name=mode]').forEach(r => r.addEventListener('change', setMode));
  form.addEventListener('input', newKey);

  const orderText = (o, f) => [
    `*${o.edited ? 'Updated ' + o.mode.toLowerCase() : o.mode} order${o.id ? ' ' + o.id : ''}*`, 'Shuri’s Cafe', '',
    ...o.items.map(l => `${l.qty} x ${l.name}: ${rs(l.price * l.qty)}`), '',
    ...(o.discount ? [`${o.offer}: −${rs(o.discount)}`] : []),
    `*Total: ${totalText(o)}*`, `Name: ${f.name}`, `Mobile: ${f.phone}`, `Payment: ${payName(o.pay || f.pay, o.mode)}`,
    ...(o.mode === 'Delivery' && C.freeDeliveryFrom ? [`Delivery: ${o.subtotal >= C.freeDeliveryFrom ? 'free' : 'charge to be confirmed'}`] : []),
    o.mode === 'Delivery' ? `Address: ${f.address}` : `Pickup time: ${f.time}`,
    ...(f.note ? [`Note: ${f.note}`] : []),
    ...(o.id ? ['', `Track: ${location.origin}/track?id=${o.id}`] : [])
  ].join('\n');
  const fail = msg => { $('#errorText').textContent = msg; $('#formError').hidden = false; $('#formError').scrollIntoView({ block: 'nearest' }); };

  form.addEventListener('submit', async e => {
    e.preventDefault();
    const s = summary(), f = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()])), btn = $('#place');
    if (btn.disabled) return;
    if (f.day && !$('#forCake').hidden) f.note = `Cake wanted on ${f.day.split('-').reverse().join('-')}. ${f.note}`.trim();
    $('#waInstead').hidden = true;
    const gone = s.lines.find(l => out.has(l.item));
    if (gone) return fail(`Sorry, ${gone.name} is out of stock. Remove it from your cart to continue.`);
    if (f.mode === 'Delivery' && s.subtotal < C.minOrder)
      return fail(`The minimum for delivery is ${rs(C.minOrder)}. Add ${rs(C.minOrder - s.subtotal)} more, or choose takeaway.`);
    const changing = editing;
    btn.disabled = true; btn.textContent = changing ? 'Updating your order' : 'Placing your order';
    try {
      const sent = changing ? savedKeys()[changing] : key, o = await api(changing ? `/orders/${changing}/change` : '/orders', 'POST', { ...f, key: sent, total: s.total, items: s.lines.map(l => ({ id: l.id, qty: l.qty, price: l.price })) });
      saveOrder(o.id); saveKey(o.id, sent);
      last = { id: o.id, cart: { ...cart } }; setEditing(''); canEdit(!!savedKeys()[o.id]);
      $('#placedId').textContent = o.id;
      const placedWa = o => { $('#placedWa').href = waLink(orderText(o, f)); };
      placedWa(o);
      $('#placedTrack').href = '/track?id=' + o.id; pay(o, placedWa);
      $('#placed').hidden = false; $('#cartTitle').textContent = changing ? 'Order updated' : 'Order placed';
      cart = {}; render(); dlg.scrollTop = 0; $('#placedWa').focus();
    } catch (err) {
      if (!err.status || err.status === 409 || err.status >= 500) { $('#waInstead').href = waLink(orderText({ ...s, mode: f.mode, items: s.lines, id: changing, edited: changing }, f)); $('#waInstead').hidden = false; }
      if (err.status === 400) await loadStock();   // a dish may have just run out
      fail(err.message);
    }
    btn.disabled = false; btn.textContent = editing ? 'Update order' : 'Place order';
  });

  /* ---------- table and party bookings ---------- */
  const book = $('#enquiry');
  form.elements.day.max = O.lastDay;
  book.elements.date.min = form.elements.day.min = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  book.addEventListener('submit', e => {
    e.preventDefault();
    const f = book.elements, link = waLink([`*${f.kind.value}: Shuri’s Cafe*`, `Name: ${f.name.value.trim()}`, `Date: ${f.date.value.split('-').reverse().join('-')}`,
      `Time: ${f.time.value}`, `People: ${f.people.value}`, ...(f.note.value.trim() ? [`Note: ${f.note.value.trim()}`] : [])].join('\n'));
    if (!window.open(link, '_blank')) location.href = link;
  });

  /* ---------- header ---------- */
  const mb = $('#menuBtn'), toggle = on => { $('#nav').classList.toggle('open', on); mb.setAttribute('aria-expanded', on); };
  mb.addEventListener('click', () => toggle(mb.getAttribute('aria-expanded') !== 'true'));
  $('#nav').addEventListener('click', () => toggle(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });
  // the small logo appears once the big one has scrolled away
  new IntersectionObserver(([e]) => $('#top').classList.toggle('at-top', e.isIntersecting), { rootMargin: '-72px 0px 0px' }).observe($('.hero__mark'));

  /* ---------- out of stock ---------- */
  async function loadStock() {
    try {
      const now = (await api('/stock')).out;
      if (now.length === out.size && now.every(i => out.has(i))) return;
      out = new Set(now); render();
    } catch { /* offline: the server checks again when the order is placed */ }
  }
  loadStock(); setInterval(() => { if (!document.hidden) loadStock(); }, 60000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) loadStock(); });

  /* ---------- open or closed. Indian time, whatever the phone is set to ---------- */
  const clock = h => `${h % 12 || 12} ${h < 12 ? 'am' : 'pm'}`, pad = h => String(h).padStart(2, '0') + ':00';
  for (const t of [form.elements.time, book.elements.time]) { t.min = pad(C.openHour); t.max = pad(C.closeHour); }   // the server checks pickup times too
  $('#pickupHours').textContent = `, ${clock(C.openHour)} to ${clock(C.closeHour)}`;
  function openNotice() {
    const hour = Math.floor((Date.now() / 36e5 + 5.5) % 24), closed = hour < C.openHour || hour >= C.closeHour;
    const opens = `${clock(C.openHour)}${hour >= C.closeHour ? ' tomorrow' : ''}`;
    $('#openNow').textContent = closed ? `Closed now. Opens at ${opens}` : `Open now, until ${clock(C.closeHour)}`;
    $('#openNow').classList.toggle('is-closed', closed);
    const text = closed ? `We are closed now. We will confirm your order after ${opens}.` : '';
    $$('[data-closed]').forEach(e => { e.hidden = !closed; if (e.textContent !== text) e.textContent = text; });
  }
  setInterval(openNotice, 30000);
  document.addEventListener('visibilitychange', openNotice);

  setMode(); render(); openNotice(); countVisit('home');
})();
