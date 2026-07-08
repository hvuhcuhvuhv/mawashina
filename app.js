/* ── مواشينا – Shared App Logic ── */

function getCart() {
  return JSON.parse(localStorage.getItem('mawashina_cart') || '[]');
}

function getUser() {
  return JSON.parse(localStorage.getItem('mawashina_user') || 'null');
}

function saveUser(user) {
  localStorage.setItem('mawashina_user', JSON.stringify(user));
}

function getOrders() {
  return JSON.parse(localStorage.getItem('mawashina_user_orders') || '[]');
}

function saveOrders(orders) {
  localStorage.setItem('mawashina_user_orders', JSON.stringify(orders));
}

function placeOrder(paymentMethod, paymentNote) {
  const cart = getCart();
  if (!cart.length) return null;
  const total = cart.reduce((s, i) => s + Number(i.price) * (i.qty || 1), 0);
  const user = getUser();
  const order = {
    id: 'ORD-' + Date.now(),
    date: new Date().toLocaleDateString('ar-AE', { year:'numeric', month:'short', day:'numeric' }),
    items: cart.map(i => ({ name: i.name, price: i.price, qty: i.qty || 1, img: i.img || '' })),
    total,
    status: 'جديد',
    payment: paymentMethod || 'card',
    paymentNote: paymentNote || '',
    location: user?.emirate || localStorage.getItem('mawashina_location') || 'غير محدد',
    address: user?.address || '',
    customerPhone: user?.phone || '',
    customerName: user?.name || '',
  };
  const orders = getOrders();
  orders.unshift(order);
  saveOrders(orders);
  localStorage.setItem('mawashina_cart', '[]');
  return order;
}

function updateCartUI() {
  const n = getCart().length;
  ['mob-cart-badge', 'dh-cart-count'].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = n || '';
    if (id === 'dh-cart-count') el.style.display = n ? '' : 'none';
  });
}

function showToast(msg) {
  const t = document.createElement('div');
  t.style.cssText = 'position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:#2a3328;color:#fff;padding:10px 20px;border-radius:10px;font-size:13px;z-index:9999';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

function formatPrice(n) {
  return Number(n).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + ' AED';
}

const ORDER_STATUS = {
  'جديد':       { cls: 'st-new',    label: 'جديد' },
  'قيد التوصيل': { cls: 'st-ship',   label: 'قيد التوصيل' },
  'تم التوصيل':  { cls: 'st-done',   label: 'تم التوصيل' },
  'ملغي':        { cls: 'st-cancel', label: 'ملغي' },
};
