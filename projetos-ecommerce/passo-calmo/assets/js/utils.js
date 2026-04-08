
/* utilitários globais da loja */
window.StoreUtils = (function () {
  const state = { config: null, products: [], storeKey: 'ecommerce-base' };

  async function fetchJson(path) {
    const response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) throw new Error('Falha ao ler ' + path);
    return response.json();
  }

  async function loadStoreData() {
    try {
      state.config = await fetchJson('data/config.json');
      state.products = await fetchJson('data/products.json');
    } catch (error) {
      state.config = window.DEFAULT_CONFIG;
      state.products = window.DEFAULT_PRODUCTS;
    }
    if (!state.config || !state.products) {
      throw new Error('Configuração ou catálogo indisponíveis.');
    }
    state.storeKey = slugify(state.config.storeName || 'loja');
    applyTheme();
    renderShell();
    return state;
  }

  function applyTheme() {
    document.documentElement.style.setProperty('--primary', state.config.primaryColor || '#3a6ea5');
    document.documentElement.style.setProperty('--secondary', state.config.secondaryColor || '#e8f1f8');
    document.documentElement.style.setProperty('--button', state.config.buttonColor || '#2e7d32');
    document.title = state.config.storeName + ' | Loja';
  }

  function renderShell() {
    const header = document.getElementById('app-header');
    const footer = document.getElementById('app-footer');
    if (header) {
      const user = getLoggedUser();
      const authLink = user ? `<a href="conta.html">Minha Conta</a><a href="#" id="logout-link">Sair</a>` : '<a href="login.html">Entrar</a><a href="cadastro.html">Criar conta</a>';
      header.innerHTML = `
      <header class="site-header"><div class="container header-row">
      <a class="logo" href="index.html">${state.config.storeName}</a>
      <nav class="nav">
      <a href="index.html">Catálogo</a>
      <a href="carrinho.html">${state.config.cartLabel || 'Carrinho'}</a>
      <a href="pedidos.html">${state.config.orderLabel || 'Pedidos'}</a>
      ${authLink}
      </nav></div></header>`;
      const logout = document.getElementById('logout-link');
      if (logout) logout.addEventListener('click', (e) => { e.preventDefault(); logoutUser(); location.href='index.html';});
    }
    if (footer) {
      footer.innerHTML = `<footer class="site-footer"><div class="container">${state.config.storeName} • Simulação front-end para estudos.</div></footer>`;
    }
  }

  function slugify(text){ return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,''); }
  function key(name){ return `${state.storeKey}:${name}`; }
  function getStorage(name, fallback){ try{return JSON.parse(localStorage.getItem(key(name))) ?? fallback;}catch{return fallback;} }
  function setStorage(name, value){ localStorage.setItem(key(name), JSON.stringify(value)); }

  function getLoggedUser(){ return getStorage('loggedUser', null); }
  function setLoggedUser(user){ setStorage('loggedUser', user); }
  function logoutUser(){ localStorage.removeItem(key('loggedUser')); }
  function getUsers(){ return getStorage('users', []); }
  function saveUsers(users){ setStorage('users', users); }

  function currency(value){ const v = Number(value || 0); return v.toLocaleString('pt-BR',{ style:'currency', currency:'BRL' }); }
  function getProductName(p){ return p.nome || p.titulo || p.name || 'Item'; }
  function getProductPrice(p){ return Number(p.preco ?? p.valor ?? 0); }
  function getProductCategory(p){ return p.categoria || p.tipo || p.material || 'Geral'; }

  return { state, loadStoreData, key, getStorage, setStorage, getLoggedUser, setLoggedUser, logoutUser, getUsers, saveUsers, currency, getProductName, getProductPrice, getProductCategory };
})();
