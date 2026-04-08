
window.Cart = (function(){
  const { state, getStorage, setStorage, currency, getProductName, getProductPrice } = window.StoreUtils;

  function getCart(){ return getStorage('cart', []); }
  function saveCart(items){ setStorage('cart', items); }

  function addItem(id, qty=1){
    const items = getCart();
    const existing = items.find(i => String(i.id)===String(id));
    if (existing) existing.qty += qty;
    else items.push({ id, qty });
    saveCart(items);
    alert('Item adicionado com sucesso.');
  }

  function removeItem(id){ saveCart(getCart().filter(i => String(i.id)!==String(id))); renderCartPage(); }
  function updateQty(id, qty){
    const items = getCart().map(i => String(i.id)===String(id) ? { ...i, qty: Math.max(1, Number(qty)||1) } : i);
    saveCart(items); renderCartPage();
  }

  function getCartDetailed(){
    return getCart().map(item => {
      const product = state.products.find(p => String(p.id)===String(item.id));
      const price = getProductPrice(product||{});
      return { ...item, product, name:getProductName(product||{}), price, subtotal: price*item.qty };
    }).filter(i=>i.product);
  }

  function totals(){ const rows=getCartDetailed(); return rows.reduce((acc,i)=>({ qty:acc.qty+i.qty, total:acc.total+i.subtotal }), { qty:0,total:0 }); }

  function renderCartPage(){
    const target = document.getElementById('cart-list'); if(!target) return;
    const rows=getCartDetailed();
    if(!rows.length){ target.innerHTML='<p>Seu carrinho está vazio.</p>'; document.getElementById('cart-summary').innerHTML=''; return; }
    target.innerHTML=`<table class="table"><thead><tr><th>Item</th><th>Preço</th><th>Qtd</th><th>Subtotal</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.name}</td><td>${currency(r.price)}</td><td><input data-qty="${r.id}" type="number" min="1" value="${r.qty}"></td><td>${currency(r.subtotal)}</td><td><button class="btn btn-outline" data-remove="${r.id}">Remover</button></td></tr>`).join('')}</tbody></table>`;
    const t=totals();
    document.getElementById('cart-summary').innerHTML=`<div class="summary"><p><strong>Total:</strong> ${currency(t.total)}</p><a class="btn" href="checkout.html">${state.config.checkoutLabel||'Finalizar'}</a></div>`;
    target.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>removeItem(b.dataset.remove)));
    target.querySelectorAll('[data-qty]').forEach(i=>i.addEventListener('change',()=>updateQty(i.dataset.qty,i.value)));
  }

  function clear(){ saveCart([]); }

  return { getCart, addItem, removeItem, updateQty, getCartDetailed, totals, renderCartPage, clear };
})();
