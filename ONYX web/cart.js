const CART_KEY = 'onyx_cart';

function showToast(msg) {
  let toast = document.getElementById('onyx-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'onyx-toast';
    toast.style.cssText = 'position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:#111;color:#fff;padding:12px 24px;font-size:12px;letter-spacing:2px;z-index:9999;opacity:0;transition:opacity 0.3s;pointer-events:none;white-space:nowrap;';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2000);
}

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(name, price, color, imageSrc) {
  if (!color || color.trim() === '') {
    alert('Please select a color first.');
    return false;
  }
  const cart = getCart();
  const existing = cart.find(i => i.name === name && i.color === color);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, color, imageSrc, qty: 1 });
  }
  saveCart(cart);
  return true;
}

function updateQty(index, delta) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart(cart);
}

function removeItem(index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
}

function clearCart() {
  localStorage.removeItem(CART_KEY);
  updateCartBadge();
}

function getCartCount() {
  return getCart().reduce((sum, i) => sum + i.qty, 0);
}

function updateCartBadge() {
  const badge = document.getElementById('cart-count');
  if (!badge) return;
  const count = getCartCount();
  badge.textContent = count;
  badge.style.display = count > 0 ? 'flex' : 'none';
}

// Called from product cards
function addToCartFromCard(btn, event) {
  event.stopPropagation();
  const card     = btn.closest('.product-card');
  const carousel = card.querySelector('.carousel');
  const idx      = parseInt(carousel.dataset.index);
  const imgs     = carousel.querySelectorAll('img');
  const activeImg = imgs[idx];
  const color    = activeImg ? activeImg.dataset.color : '';

  if (!color || color.trim() === '') {
    showToast('Please select a color first.');
    return;
  }

  const name     = card.querySelector('.product-name').textContent.trim();
  const price    = card.querySelector('.product-price').textContent.trim();
  const imageSrc = activeImg.getAttribute('src');

  const added = addToCart(name, price, color, imageSrc);
  if (added) {
    const orig = btn.textContent;
    btn.textContent = 'ADDED ✓';
    btn.style.background = '#2a7a2a';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
    }, 1500);
  }
}

document.addEventListener('DOMContentLoaded', updateCartBadge);
