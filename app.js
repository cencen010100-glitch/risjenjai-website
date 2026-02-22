const state = {
  serviceType: null,
  religion: null,
  cart: []
}

function formatIDR(x) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(x)
}

function addToCart(item) {
  const idx = state.cart.findIndex(i => i.id === item.id && i.type === item.type)
  if (idx >= 0) {
    state.cart[idx].qty += item.qty || 1
  } else {
    state.cart.push({ ...item, qty: item.qty || 1 })
  }
  renderRoute('#cart')
}

function addExtra(item) {
  const idx = state.cart.findIndex(i => i.id === item.id && i.type === item.type)
  if (idx >= 0) {
    state.cart[idx].qty += item.qty || 1
  } else {
    state.cart.push({ ...item, qty: item.qty || 1 })
  }
  updateMiniCart()
}

function removeFromCart(id, type) {
  state.cart = state.cart.filter(i => !(i.id === id && i.type === type))
  renderRoute('#cart')
}

function updateQty(id, type, qty) {
  const it = state.cart.find(i => i.id === id && i.type === type)
  if (!it) return
  const n = Math.max(1, parseInt(qty || '1', 10))
  it.qty = n
  renderRoute('#cart')
}

function totalPrice() {
  return state.cart.reduce((s, i) => s + i.price * i.qty, 0)
}

function clearState() {
  state.serviceType = null
  state.religion = null
  state.cart = []
}

function el(html) {
  const d = document.createElement('div')
  d.innerHTML = html
  return d.firstElementChild
}

function centerWrap(inner) {
  return `<div class="center-column gentle-slide">${inner}</div>`
}

function homeView() {
  return centerWrap(`
    <section class="hero">
      <img src="logo.jpg" alt="" class="logo-hero" />
      <div class="quote">“Professional Funeral & Memorial Services with Dignity and Care”</div>
      <div class="spacer-12"></div>
      <a href="#service" class="btn">Tap to Continue</a>
      <div class="spacer-8"></div>
      <div class="muted">Phone: +62 812-3456-7890 • Email: risjenjai@gmail.com</div>
    </section>
  `)
}

function serviceView() {
  return centerWrap(`
    <h1 class="title">Please Select Service Type</h1>
    <div class="grid two">
      <div class="card" data-service="Burial">
        <h3>Burial / Pemakaman</h3>
        <p>Traditional interment with dignified arrangements.</p>
      </div>
      <div class="card" data-service="Cremation">
        <h3>Cremation / Kremasi</h3>
        <p>Ceremonial cremation with respectful handling.</p>
      </div>
    </div>
  `)
}

function religionView() {
  return centerWrap(`
    <h1 class="title">Select Religion</h1>
    <div class="grid two">
      <div class="card" data-religion="Islam"><h3>☪️ Islam</h3><p>Neutral ceremonial services.</p></div>
      <div class="card" data-religion="Christian – Catholic"><h3>✝️ Christian – Catholic</h3><p>Reverent, traditional observances.</p></div>
      <div class="card" data-religion="Buddhist"><h3>☸️ Buddhist</h3><p>Calm, respectful rites.</p></div>
      <div class="card" data-religion="Confucian"><h3>🀄 Confucian</h3><p>Dignified, ceremonial guidance.</p></div>
    </div>
    <div class="spacer-16"></div>
    <a href="#items" class="btn secondary">Skip Packages, Choose Individual Items</a>
  `)
}

function packageOptions() {
  const base = 28000000
  const plus = 32000000
  const r = state.religion || ''
  const a = {
    id: 'pkgA',
    type: 'package',
    name: `Package A — ${r}`,
    desc: 'Includes Transportation • Does not include Documentation',
    price: base
  }
  const b = {
    id: 'pkgB',
    type: 'package',
    name: `Package B — ${r}`,
    desc: 'Includes Documentation • Does not include Transportation',
    price: plus
  }
  return [a, b]
}

function packagesView() {
  const [a, b] = packageOptions()
  return centerWrap(`
    <h1 class="title">Select a Service Package</h1>
    <div class="packages">
      <div class="package-card">
        <div class="package-name">${a.name}</div>
        <div class="package-desc">${a.desc}</div>
        <div class="price"><span class="accent">${formatIDR(a.price)}</span></div>
        <div class="spacer-12"></div>
        <button class="btn" data-pkg="A">Select Package & Continue</button>
      </div>
      <div class="package-card">
        <div class="package-name">${b.name}</div>
        <div class="package-desc">${b.desc}</div>
        <div class="price"><span class="accent">${formatIDR(b.price)}</span></div>
        <div class="spacer-12"></div>
        <button class="btn" data-pkg="B">Select Package & Continue</button>
      </div>
    </div>
    <div class="spacer-16"></div>
    <a href="#items" class="btn secondary">Skip Packages, Choose Individual Items</a>
  `)
}

function itemsCatalog() {
  return [
    { id: 'coffin', name: 'Coffin', price: 8500000 },
    { id: 'kafan', name: 'Shroud / Kafan', price: 3500000 },
    { id: 'flowers', name: 'Flowers', price: 3800000 },
    { id: 'urn', name: 'Urn', price: 4200000 },
    { id: 'transport', name: 'Transport', price: 6500000 },
    { id: 'ceremony', name: 'Ceremony Setup', price: 9800000 },
    { id: 'docs', name: 'Documentation', price: 5400000 }
  ]
}

function itemsView() {
  const items = itemsCatalog()
  const list = items.map(i => `
    <div class="item-card">
      <div style="font-size:20px;color:#ededf0;margin-bottom:6px;">${i.name}</div>
      <div class="muted">${formatIDR(i.price)}</div>
      <div class="spacer-12"></div>
      <button class="btn" data-add="${i.id}">Add</button>
    </div>
  `).join('')
  return centerWrap(`
    <h1 class="title">Add Custom Items</h1>
    <div class="items">${list}</div>
    <div class="spacer-16"></div>
    <a href="#cart" class="btn">Go to Cart</a>
    <div class="spacer-12"></div>
    <a href="#packages" class="btn secondary">Back to Packages</a>
    <div class="mini-cart" id="miniCart"></div>
  `)
}

function miniCartHTML() {
  const qty = state.cart.reduce((s, i) => s + i.qty, 0)
  const total = totalPrice()
  return `<div>Items: ${qty}</div><div>Total: <span class="accent">${formatIDR(total)}</span></div>`
}

function cartView() {
  const rows = state.cart.map(i => `
    <div class="cart-row">
      <div>${i.name}</div>
      <div>${formatIDR(i.price)}</div>
      <div class="qty">
        <button data-dec="${i.id}|${i.type}">−</button>
        <input type="number" min="1" value="${i.qty}" data-qty="${i.id}|${i.type}">
        <button data-inc="${i.id}|${i.type}">+</button>
      </div>
      <button class="btn secondary" data-remove="${i.id}|${i.type}">Remove</button>
    </div>
  `).join('')
  const top = `
    <div class="subtitle">Service: ${state.serviceType || '—'} • Religion: ${state.religion || '—'}</div>
  `
  return centerWrap(`
    <h1 class="title">Cart & Review</h1>
    ${top}
    <div class="cart-list">${rows || '<div class="muted">Your cart is empty.</div>'}</div>
    <div class="total">Total: <span class="accent">${formatIDR(totalPrice())}</span></div>
    <div class="spacer-12"></div>
    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
      <a href="#items" class="btn secondary">Add Extras</a>
      <button class="btn" id="toPayment" ${state.cart.length ? '' : 'disabled'}>Proceed to Payment</button>
      <button class="btn secondary" id="clearCart">Clear Cart</button>
    </div>
  `)
}

function paymentView() {
  return centerWrap(`
    <h1 class="title">Payment</h1>
    <div class="white-card">
      <div class="bank-line"><div>Bank</div><div><strong>BCA</strong></div></div>
      <div class="bank-line"><div>Account Name</div><div><strong>RISJENJAI SERVICES</strong></div></div>
      <div class="bank-line"><div>Account Number</div><div><strong id="acct">123-456-7890</strong></div></div>
      <div class="spacer-12"></div>
      <button class="btn" id="copyAcct">Copy Account Number</button>
    </div>
    <div class="spacer-20"></div>
    <button class="btn" id="paid">I Have Completed Payment</button>
  `)
}

function contactView() {
  return centerWrap(`
    <h1 class="title">Contact Information</h1>
    <div class="form">
      <input type="tel" class="input" id="phone" placeholder="Phone number" />
      <button class="btn" id="submitPhone">Submit</button>
      <div id="phoneMsg" class="muted"></div>
      <div id="okAnim" style="opacity:0;transform:translateY(6px);transition:600ms ease;margin-top:8px;text-align:center;">
        <span style="display:inline-block;width:18px;height:18px;border-radius:50%;background:#DA9100;"></span>
        <span style="margin-left:8px;color:#eaeaec;">Saved</span>
      </div>
    </div>
  `)
}

function doneView() {
  return centerWrap(`
    <h1 class="title">Thank you. Our team will contact you shortly.</h1>
    <div class="loop-pulse"></div>
    <div class="spacer-20"></div>
    <a href="#home" class="btn" id="homeReset">Return to Home</a>
  `)
}

function renderRoute(hash) {
  if (hash) location.hash = hash
  const h = location.hash || '#home'
  const app = document.getElementById('app')
  let html = ''
  if (h === '#home') html = homeView()
  else if (h === '#service') html = serviceView()
  else if (h === '#religion') {
    if (!state.serviceType) state.serviceType = 'Burial'
    html = religionView()
  }
  else if (h === '#packages') {
    if (!state.religion) return renderRoute('#religion')
    html = packagesView()
  }
  else if (h === '#items') html = itemsView()
  else if (h === '#cart') html = cartView()
  else if (h === '#payment') {
    if (!state.cart.length) return renderRoute('#cart')
    html = paymentView()
  }
  else if (h === '#contact') html = contactView()
  else if (h === '#done') html = doneView()
  else html = homeView()
  app.classList.remove('fade-in')
  app.offsetHeight
  app.classList.add('fade-in')
  app.innerHTML = html
  bindEvents()
  updateMiniCart()
}

function bindEvents() {
  const app = document.getElementById('app')
  const serviceCards = app.querySelectorAll('[data-service]')
  serviceCards.forEach(c => c.addEventListener('click', () => {
    state.serviceType = c.getAttribute('data-service')
    renderRoute('#religion')
  }))
  const religionCards = app.querySelectorAll('[data-religion]')
  religionCards.forEach(c => c.addEventListener('click', () => {
    state.religion = c.getAttribute('data-religion')
    renderRoute('#packages')
  }))
  const pkgA = app.querySelector('[data-pkg="A"]')
  const pkgB = app.querySelector('[data-pkg="B"]')
  if (pkgA || pkgB) {
    const [a, b] = packageOptions()
    if (pkgA) pkgA.addEventListener('click', () => addToCart(a))
    if (pkgB) pkgB.addEventListener('click', () => addToCart(b))
  }
  const addBtns = app.querySelectorAll('[data-add]')
  addBtns.forEach(btn => btn.addEventListener('click', () => {
    const id = btn.getAttribute('data-add')
    const itm = itemsCatalog().find(x => x.id === id)
    if (itm) addExtra({ id: itm.id, name: itm.name, price: itm.price, type: 'item' })
  }))
  const decs = app.querySelectorAll('[data-dec]')
  decs.forEach(b => b.addEventListener('click', () => {
    const [id, type] = b.getAttribute('data-dec').split('|')
    const it = state.cart.find(i => i.id === id && i.type === type)
    if (it) {
      it.qty = Math.max(1, it.qty - 1)
      renderRoute('#cart')
    }
  }))
  const incs = app.querySelectorAll('[data-inc]')
  incs.forEach(b => b.addEventListener('click', () => {
    const [id, type] = b.getAttribute('data-inc').split('|')
    const it = state.cart.find(i => i.id === id && i.type === type)
    if (it) {
      it.qty += 1
      renderRoute('#cart')
    }
  }))
  const qtyInputs = app.querySelectorAll('[data-qty]')
  qtyInputs.forEach(inp => inp.addEventListener('change', () => {
    const [id, type] = inp.getAttribute('data-qty').split('|')
    updateQty(id, type, inp.value)
  }))
  const removes = app.querySelectorAll('[data-remove]')
  removes.forEach(b => b.addEventListener('click', () => {
    const [id, type] = b.getAttribute('data-remove').split('|')
    removeFromCart(id, type)
  }))
  const toPayment = document.getElementById('toPayment')
  if (toPayment) toPayment.addEventListener('click', () => renderRoute('#payment'))
  const clearCart = document.getElementById('clearCart')
  if (clearCart) clearCart.addEventListener('click', () => { state.cart = []; renderRoute('#cart') })
  const copyAcct = document.getElementById('copyAcct')
  if (copyAcct) copyAcct.addEventListener('click', async () => {
    const t = document.getElementById('acct').textContent.trim()
    try {
      await navigator.clipboard.writeText(t)
      copyAcct.textContent = 'Copied'
      setTimeout(() => copyAcct.textContent = 'Copy Account Number', 1600)
    } catch(e) {}
  })
  const paid = document.getElementById('paid')
  if (paid) paid.addEventListener('click', () => renderRoute('#contact'))
  const submitPhone = document.getElementById('submitPhone')
  if (submitPhone) submitPhone.addEventListener('click', () => {
    const v = (document.getElementById('phone').value || '').trim()
    const ok = /^\+?\d{9,15}$/.test(v)
    const msg = document.getElementById('phoneMsg')
    if (!ok) {
      msg.textContent = 'Please enter a valid phone number.'
      msg.style.color = '#DA9100'
      return
    }
    msg.textContent = 'Saved'
    msg.style.color = '#cfcfd2'
    const a = document.getElementById('okAnim')
    a.style.opacity = '1'
    a.style.transform = 'translateY(0)'
    setTimeout(() => renderRoute('#done'), 900)
  })
  const homeReset = document.getElementById('homeReset')
  if (homeReset) homeReset.addEventListener('click', () => { clearState(); renderRoute('#home') })
}

function updateMiniCart() {
  const mc = document.getElementById('miniCart')
  if (!mc) return
  mc.innerHTML = miniCartHTML()
}

window.addEventListener('hashchange', () => renderRoute())
document.addEventListener('DOMContentLoaded', () => renderRoute())
