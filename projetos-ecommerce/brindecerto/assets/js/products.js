
window.ProductsPage = (function () {
  const { state, currency, getProductName, getProductPrice, getProductCategory } = window.StoreUtils;

  function buildDynamicFilters() {
    const container = document.getElementById('extra-filters');
    if (!container) return [];
    const filters = state.config.filterFields || [];
    container.innerHTML = '';
    const created = [];

    filters.forEach((field) => {
      if (field.type === 'priceRange') {
        const wrap = document.createElement('div');
        wrap.innerHTML = `<label>${field.label}<select id="f-${field.key}"><option value="">Todas as faixas</option></select></label>`;
        const select = wrap.querySelector('select');
        (field.ranges || []).forEach((range, idx) => {
          const op = document.createElement('option');
          op.value = String(idx);
          op.textContent = range.label;
          select.appendChild(op);
        });
        container.appendChild(wrap);
        created.push({ field, element: select });
      } else {
        const values = [...new Set(state.products.map((p) => p[field.key]).filter(Boolean))];
        const wrap = document.createElement('div');
        wrap.innerHTML = `<label>${field.label}<select id="f-${field.key}"><option value="">Todos</option></select></label>`;
        const select = wrap.querySelector('select');
        values.forEach((value) => {
          const op = document.createElement('option');
          op.value = String(value);
          op.textContent = String(value);
          select.appendChild(op);
        });
        container.appendChild(wrap);
        created.push({ field, element: select });
      }
    });
    return created;
  }

  function initHome() {
    const banner = document.getElementById('banner');
    banner.innerHTML = `<h1>${state.config.storeName}</h1><p>${state.config.storeSegment}</p>`;

    const categories = [...new Set(state.products.map(getProductCategory))];
    const categorySelect = document.getElementById('filtro-categoria');
    categories.forEach((cat) => {
      const op = document.createElement('option');
      op.value = cat;
      op.textContent = cat;
      categorySelect.appendChild(op);
    });

    const dynamicFilters = buildDynamicFilters();

    function matchesDynamicFilters(product) {
      return dynamicFilters.every(({ field, element }) => {
        const selected = element.value;
        if (!selected) return true;

        if (field.type === 'priceRange') {
          const range = field.ranges?.[Number(selected)];
          const price = getProductPrice(product);
          if (!range) return true;
          return price >= (range.min ?? 0) && price <= (range.max ?? Number.MAX_SAFE_INTEGER);
        }

        return String(product[field.key]) === selected;
      });
    }

    function renderList() {
      const q = document.getElementById('busca').value.trim().toLowerCase();
      const cat = categorySelect.value;
      const list = state.products.filter((p) => {
        const matchName = getProductName(p).toLowerCase().includes(q);
        const matchCat = !cat || getProductCategory(p) === cat;
        return matchName && matchCat && matchesDynamicFilters(p);
      });
      const container = document.getElementById('catalogo');
      container.innerHTML = list.map((p) => cardTemplate(p)).join('') || '<p>Nenhum item encontrado.</p>';
      container.querySelectorAll('[data-add]').forEach((btn) =>
        btn.addEventListener('click', () => window.Cart.addItem(btn.dataset.add))
      );
    }

    document.getElementById('busca').addEventListener('input', renderList);
    categorySelect.addEventListener('change', renderList);
    dynamicFilters.forEach((f) => f.element.addEventListener('change', renderList));
    renderList();
  }

  function cardTemplate(product) {
    const name = getProductName(product);
    return `<article class="card">
      <img src="${product.imagem || ''}" alt="${name}">
      <span class="badge">${getProductCategory(product)}</span>
      <h3>${name}</h3>
      <p>${product.descricaoCurta || ''}</p>
      <strong class="price">${currency(getProductPrice(product))}</strong>
      <a class="btn btn-outline" href="produto.html?id=${product.id}">Ver detalhes</a>
      <button class="btn" data-add="${product.id}">Adicionar</button>
    </article>`;
  }

  function initProductDetail() {
    const id = new URLSearchParams(location.search).get('id');
    const product = state.products.find((p) => String(p.id) === String(id));
    const target = document.getElementById('produto-detalhe');
    if (!product) {
      target.innerHTML = '<p>Item não encontrado.</p>';
      return;
    }
    const details = Object.entries(product)
      .filter(([k]) => !['id', 'imagem', 'descricaoCurta', 'descricaoCompleta', 'nome', 'titulo', 'preco', 'valor'].includes(k))
      .map(([k, v]) => `<li><strong>${k}:</strong> ${v}</li>`)
      .join('');
    target.innerHTML = `
      <article class="card">
        <img src="${product.imagem || ''}" alt="${getProductName(product)}">
        <h1>${getProductName(product)}</h1>
        <p>${product.descricaoCompleta || product.descricaoCurta || ''}</p>
        <p class="price">${currency(getProductPrice(product))}</p>
        <ul>${details}</ul>
        <button class="btn" id="btn-add-product">Adicionar ao ${state.config.cartLabel || 'Carrinho'}</button>
      </article>`;
    document.getElementById('btn-add-product').addEventListener('click', () => window.Cart.addItem(product.id));
  }

  return { initHome, initProductDetail };
})();
