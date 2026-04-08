
/* Arquivo de inicialização por página */
document.addEventListener('DOMContentLoaded', async () => {
  try {
    await window.StoreUtils.loadStoreData();
  } catch (error) {
    document.body.innerHTML = '<main class="container"><p class="error">Falha ao carregar dados da loja.</p></main>';
    return;
  }

  const page = document.body.dataset.page;
  if (page === 'home') window.ProductsPage.initHome();
  if (page === 'produto') window.ProductsPage.initProductDetail();
  if (page === 'carrinho') window.Cart.renderCartPage();
  if (page === 'cadastro') window.AuthPage.initCadastro();
  if (page === 'login') window.AuthPage.initLogin();
  if (page === 'conta') window.AuthPage.initConta();
  if (page === 'checkout') window.CheckoutPage.initCheckout();
  if (page === 'pedidos') window.CheckoutPage.initPedidos();
  if (page === 'sucesso') window.CheckoutPage.initSuccess();
});
