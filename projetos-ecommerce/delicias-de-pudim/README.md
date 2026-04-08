# Delícias de Pudim

Projeto front-end simulando pudins artesanais com receitas autorais e entrega local.

## Como executar localmente
- Opção 1: abrir `index.html` diretamente no navegador (fallback com `store-data.js`).
- Opção 2 (recomendada): usar servidor estático para carregar JSON:
  - `python -m http.server` e abrir `http://localhost:8000/delicias-de-pudim/`

## GitHub Pages
1. Envie a pasta para o repositório.
2. Em **Settings > Pages**, selecione branch e pasta raiz (`/`) ou `docs`.
3. Acesse a URL publicada.

## Personalização
- Cores, nomenclaturas e recursos: `data/config.json`
- Catálogo: `data/products.json`
- Estilos globais: `assets/css/style.css`
- Lógica JS: `assets/js/*.js`
