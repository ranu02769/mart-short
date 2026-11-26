import { PRODUCT_CATALOG } from './assets/tokens.js';
import { getItemSvg } from './assets/itemsArt.js';

const THEMES_DATA = [
  {
    id: 'konbini',
    name: 'Tokyo Konbini',
    tagline: 'Warm Cream & Honey Oak',
    costLabel: 'FREE',
    bg: '#FAF4EC',
    wood: '#B97A4B',
    cubby: '#7D4E2D',
    accent: '#EA580C',
    items: ['strawberry_milk', 'matcha_boba', 'sushi_bento'],
  },
  {
    id: 'bakery',
    name: 'Parisian Bakery',
    tagline: 'Soft Rose & Birch Shelf',
    costLabel: '450 Coins',
    bg: '#FFF1F2',
    wood: '#DFC7B2',
    cubby: '#9C7A63',
    accent: '#E11D48',
    items: ['donut_box', 'butter_croissant', 'iced_coffee'],
  },
  {
    id: 'matcha',
    name: 'Matcha Garden',
    tagline: 'Sage Tea & Bamboo Wood',
    costLabel: '700 Coins',
    bg: '#F0F7F1',
    wood: '#A4B47B',
    cubby: '#5B6E43',
    accent: '#15803D',
    items: ['melon_soda', 'mochi_box', 'matcha_boba'],
  },
  {
    id: 'fruitstand',
    name: 'Sunny Fruit Stand',
    tagline: 'Golden Citrus & Cedar',
    costLabel: '850 Coins',
    bg: '#FFFBEB',
    wood: '#D9822B',
    cubby: '#8C4D19',
    accent: '#EA580C',
    items: ['mango_juice', 'watermelon_pop', 'yuzu_tea'],
  },
  {
    id: 'nightmarket',
    name: 'Midnight Market',
    tagline: 'Deep Indigo & Mahogany',
    costLabel: '950 Coins',
    bg: '#161B33',
    wood: '#6E3B23',
    cubby: '#2B1B2E',
    accent: '#F59E0B',
    items: ['spicy_ramen', 'taiyaki_cake', 'honey_jar'],
  },
  {
    id: 'wintercafe',
    name: 'Winter Cocoa Cafe',
    tagline: 'Frost Blue & Dark Roast',
    costLabel: '1100 Coins',
    bg: '#EFF6FF',
    wood: '#8A6352',
    cubby: '#4E372E',
    accent: '#2563EB',
    items: ['iced_coffee', 'choco_cookies', 'taiyaki_cake'],
  },
];

// Mobile Menu Drawer Toggle
const mobileBtn = document.getElementById('btn-mobile-menu');
const mobileDrawer = document.getElementById('mobile-drawer');
mobileBtn?.addEventListener('click', () => {
  const isHidden = mobileDrawer?.classList.toggle('hidden');
  mobileBtn.setAttribute('aria-expanded', String(!isHidden));
});
mobileDrawer?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileDrawer.classList.add('hidden');
    mobileBtn?.setAttribute('aria-expanded', 'false');
  });
});

// Interactive Hero Phone Cabinet Showcase
const heroCabinet = document.getElementById('hero-cabinet');
const heroOrderIcon = document.getElementById('hero-order-icon');
const heroOrderName = document.getElementById('hero-order-name');
const heroPhone = document.getElementById('hero-phone');

const HERO_CUBBIES = [
  ['strawberry_milk', 'strawberry_milk', 'strawberry_milk'],
  ['matcha_boba', 'donut_box', 'matcha_boba'],
  ['melon_soda', 'mochi_box', 'melon_soda'],
  ['spicy_ramen', 'taiyaki_cake', 'yuzu_tea'],
];

if (heroOrderIcon) heroOrderIcon.innerHTML = getItemSvg('matcha_boba');
if (heroOrderName) heroOrderName.textContent = 'Matcha Boba';
if (heroCabinet) {
  heroCabinet.innerHTML = HERO_CUBBIES.map(
    (row) => `
      <div class="mini-cubby">
        ${row.map((id) => `<div class="mini-cubby-item">${getItemSvg(id)}</div>`).join('')}
      </div>
    `
  ).join('');
}

document.querySelectorAll('[data-hero-theme]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const theme = btn.dataset.heroTheme;
    if (heroPhone) heroPhone.dataset.theme = theme;
    document.querySelectorAll('[data-hero-theme]').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
  });
});

// Interactive 20-Item Shelf Gallery
const catalogGrid = document.getElementById('catalog-grid');
const inspectorIcon = document.getElementById('inspector-icon');
const inspectorName = document.getElementById('inspector-name');
const inspectorMeta = document.getElementById('inspector-meta');

function selectCatalogItem(product) {
  if (inspectorIcon) inspectorIcon.innerHTML = getItemSvg(product.id);
  if (inspectorName) inspectorName.textContent = product.name;
  if (inspectorMeta) {
    inspectorMeta.textContent = `Unlocks at Level ${product.unlockLevel} • Crisp tactile vector artwork`;
  }
  catalogGrid?.querySelectorAll('.catalog-item-btn').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.productId === product.id);
  });
}

if (catalogGrid) {
  catalogGrid.innerHTML = PRODUCT_CATALOG.map(
    (p, idx) => `
      <button type="button" class="catalog-item-btn ${idx === 0 ? 'is-active' : ''}" data-product-id="${p.id}">
        <span class="catalog-item-svg">${getItemSvg(p.id)}</span>
        <span class="catalog-item-label">${p.name}</span>
      </button>
    `
  ).join('');

  selectCatalogItem(PRODUCT_CATALOG[0]);

  catalogGrid.querySelectorAll('.catalog-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const product = PRODUCT_CATALOG.find((p) => p.id === btn.dataset.productId);
      if (product) selectCatalogItem(product);
    });
  });
}

// 6 Themes Showcase Grid
const themesGrid = document.getElementById('themes-showcase-grid');
if (themesGrid) {
  themesGrid.innerHTML = THEMES_DATA.map(
    (t) => `
      <article class="tactile-card">
        <div class="theme-card-preview" style="background:${t.bg};--t-accent:${t.accent}">
          <div class="theme-card-awning"></div>
          <div class="theme-card-cubby" style="background:${t.cubby}">
            ${t.items.map((id) => `<div class="theme-card-item">${getItemSvg(id)}</div>`).join('')}
          </div>
          <div class="theme-card-ledge" style="background:${t.wood}"></div>
        </div>
        <div class="theme-card-meta">
          <h3>${t.name}</h3>
          <span class="theme-cost-pill tabular">${t.costLabel}</span>
        </div>
        <p>${t.tagline}</p>
      </article>
    `
  ).join('');
}
