
window.CheckoutPage = (function(){
  const { state, getStorage, setStorage, getLoggedUser, currency } = window.StoreUtils;

  function initCheckout(){
    const form=document.getElementById('form-checkout'); if(!form) return;
    if(!window.AuthPage.requireAuth()) return;
    const rows=window.Cart.getCartDetailed();
    if(!rows.length){ location.href='carrinho.html'; return; }
    const t=window.Cart.totals();
    document.getElementById('checkout-resumo').innerHTML = `<div class="summary"><p>Total de itens: ${t.qty}</p><p><strong>Total:</strong> ${currency(t.total)}</p></div>`;

    const delivery=document.getElementById('metodo-entrega');
    if (delivery) {
      if (!state.config.enableDelivery) delivery.querySelector('option[value="entrega"]').remove();
      if (!state.config.enablePickup) delivery.querySelector('option[value="retirada"]').remove();
    }

    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const data=Object.fromEntries(new FormData(form).entries());
      const user=getLoggedUser();
      const order={
        id:'ORD-'+Date.now(),
        data:new Date().toLocaleString('pt-BR'),
        status:'Simulado',
        cliente:user,
        itens:rows,
        total:t.total,
        observacoes:data.observacoes || '',
        metodoEntrega:data.metodoEntrega || 'entrega',
        dataEstimada:data.dataEstimada || '',
      };
      const orders=getStorage('orders',[]); orders.unshift(order); setStorage('orders',orders);
      window.Cart.clear();
      localStorage.setItem(window.StoreUtils.key('lastOrderId'), order.id);
      location.href='sucesso.html';
    });
  }

  function initPedidos(){
    const target=document.getElementById('lista-pedidos'); if(!target) return;
    if(!window.AuthPage.requireAuth()) return;
    const orders=getStorage('orders',[]);
    if(!orders.length){ target.innerHTML='<p>Nenhum registro encontrado.</p>'; return; }
    target.innerHTML=orders.map(o=>`<article class="card"><h3>${state.config.orderLabel||'Pedido'} ${o.id}</h3><p>Data: ${o.data}</p><p>Total: ${currency(o.total)}</p><p>Itens: ${o.itens.length}</p><p>Status: ${o.status}</p></article>`).join('');
  }

  function initSuccess(){
    const box=document.getElementById('sucesso-box'); if(!box) return;
    const id=localStorage.getItem(window.StoreUtils.key('lastOrderId'));
    box.innerHTML=`<h1>${state.config.orderLabel || 'Pedido'} registrado!</h1><p>Seu protocolo: <strong>${id || '-'}</strong></p><a class="btn" href="pedidos.html">Ver histórico</a>`;
  }

  return { initCheckout, initPedidos, initSuccess };
})();
