// small helpers for site-wide behavior
document.addEventListener('DOMContentLoaded', ()=> {
  // lazy: update cart count if product list exists
  if(typeof updateCartCount === 'function') updateCartCount();
});
