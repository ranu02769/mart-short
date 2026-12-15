async function loadFirstModule(candidates) {
  for (const url of candidates) {
    try {
      return await import(url);
    } catch (_) {
      // Try next path candidate (supports assets/, root ./, or asset/)
    }
  }
  throw new Error(`Unable to load module from ${candidates.join(', ')}`);
}

// Resilient asset image fallback if GitHub upload placed files in root ./ or asset/ instead of assets/
document.querySelectorAll('img[data-asset-file]').forEach((img) => {
  const file = img.dataset.assetFile;
  const candidates = [`assets/${file}`, `./${file}`, `asset/${file}`];
  let idx = 0;

  const tryNext = () => {
    idx += 1;
    if (idx < candidates.length) {
      img.src = candidates[idx];
      return;
    }
    // Clean visual fallback so broken alt-text never appears
    if (img.classList.contains('feature-banner-img')) {
      const box = img.parentElement;
      if (box) {
        box.innerHTML = `
          <div style="padding:28px 20px;background:linear-gradient(135deg,#FAF4EC,#FDE68A);text-align:center;">
            <div style="font-size:22px;font-weight:900;color:#2C1E16;">MART SORT: COZY SHELF MATCH</div>
            <div style="font-size:13px;font-weight:800;color:#755C4B;margin-top:4px;">100+ Levels • 20 Snacks • 6 Store Themes</div>
          </div>
        `;
      }
    } else {
      const badge = document.createElement('span');
      badge.className = 'brand-awning-icon';
      badge.setAttribute('aria-hidden', 'true');
      img.replaceWith(badge);
    }
  };

  img.addEventListener('error', tryNext);
  if (img.complete && img.naturalWidth === 0) {
    tryNext();
  }
});

const [{ PRODUCT_CATALOG }, { getItemSvg }] = await Promise.all([
  loadFirstModule(['./assets/tokens.js', './tokens.js', './asset/tokens.js']),
  loadFirstModule(['./assets/itemsArt.js', './itemsArt.js', './asset/itemsArt.js']),
]);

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

// ============================================================================
// INTERACTIVE PLAYABLE MINI-SHELF INSIDE HERO PHONE MOCKUP
// ============================================================================
const heroCabinet = document.getElementById('hero-cabinet');
const heroOrderIcon = document.getElementById('hero-order-icon');
const heroOrderName = document.getElementById('hero-order-name');
const heroCoinsVal = document.getElementById('hero-coins-val');
const heroComboPill = document.getElementById('hero-combo-pill');
const heroDemoStatus = document.getElementById('hero-demo-status');
const heroPhone = document.getElementById('hero-phone');
const btnHeroReset = document.getElementById('btn-hero-reset');

const INITIAL_HERO_CUBBIES = [
  ['strawberry_milk', 'strawberry_milk', null],
  ['matcha_boba', 'strawberry_milk', 'matcha_boba'],
  ['donut_box', 'donut_box', 'melon_soda'],
  ['spicy_ramen', 'matcha_boba', 'spicy_ramen'],
];

let demoCubbies = [];
let demoSelected = null; // { c, s }
let demoCoins = 480;
let demoMatches = 0;

function updateHeroRushBanner(clearedId = null) {
  const target = clearedId === 'matcha_boba' ? 'strawberry_milk' : 'matcha_boba';
  const prod = PRODUCT_CATALOG.find((p) => p.id === target) || PRODUCT_CATALOG[0];
  if (heroOrderIcon) heroOrderIcon.innerHTML = getItemSvg(prod.id);
  if (heroOrderName) heroOrderName.textContent = `Rush: ${prod.name}`;
}

function resetHeroDemo() {
  demoCubbies = INITIAL_HERO_CUBBIES.map((row) => [...row]);
  demoSelected = null;
  demoMatches = 0;
  if (heroDemoStatus) heroDemoStatus.textContent = 'Tap item → Empty slot';
  updateHeroRushBanner();
  renderHeroCabinet();
}

function checkHeroCubbyMatch(cIdx) {
  const row = demoCubbies[cIdx];
  if (!row || !row[0]) return;
  if (row[0] === row[1] && row[1] === row[2]) {
    const matchedId = row[0];
    demoMatches += 1;
    demoCoins += 30;
    if (heroCoinsVal) heroCoinsVal.textContent = String(demoCoins);
    if (heroComboPill) {
      heroComboPill.textContent = demoMatches >= 2 ? 'x5 FEVER 2X!' : 'COMBO x2!';
    }
    if (heroDemoStatus) {
      const prod = PRODUCT_CATALOG.find((p) => p.id === matchedId);
      heroDemoStatus.textContent = `Cleared ${prod?.name || 'Shelf'}! +30`;
    }
    updateHeroRushBanner(matchedId);

    const cubbyEl = heroCabinet?.children[cIdx];
    cubbyEl?.classList.add('is-matching');
    setTimeout(() => {
      demoCubbies[cIdx] = [null, null, null];
      renderHeroCabinet();
    }, 280);
  }
}

function handleHeroSlotTap(cIdx, sIdx) {
  const item = demoCubbies[cIdx]?.[sIdx] || null;
  if (!demoSelected) {
    if (!item) return;
    demoSelected = { c: cIdx, s: sIdx };
    renderHeroCabinet();
    return;
  }

  if (demoSelected.c === cIdx && demoSelected.s === sIdx) {
    demoSelected = null;
    renderHeroCabinet();
    return;
  }

  if (item) {
    demoSelected = { c: cIdx, s: sIdx };
    renderHeroCabinet();
    return;
  }

  const movingItem = demoCubbies[demoSelected.c][demoSelected.s];
  demoCubbies[demoSelected.c][demoSelected.s] = null;
  demoCubbies[cIdx][sIdx] = movingItem;
  demoSelected = null;
  renderHeroCabinet();
  checkHeroCubbyMatch(cIdx);
}

function renderHeroCabinet() {
  if (!heroCabinet) return;
  heroCabinet.innerHTML = demoCubbies
    .map(
      (row, cIdx) => `
      <div class="mini-cubby">
        ${row
          .map((id, sIdx) => {
            const isSel = demoSelected && demoSelected.c === cIdx && demoSelected.s === sIdx;
            const isTarget = Boolean(demoSelected) && !id;
            return `
              <button
                type="button"
                class="mini-cubby-item ${id ? 'has-item' : 'is-empty'} ${isSel ? 'is-selected' : ''} ${isTarget ? 'is-target' : ''}"
                data-c="${cIdx}"
                data-s="${sIdx}"
                aria-label="${id ? `Select ${id}` : 'Empty shelf slot'}"
              >
                ${id ? getItemSvg(id) : ''}
              </button>
            `;
          })
          .join('')}
      </div>
    `
    )
    .join('');

  heroCabinet.querySelectorAll('.mini-cubby-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      handleHeroSlotTap(Number(btn.dataset.c), Number(btn.dataset.s));
    });
  });
}

btnHeroReset?.addEventListener('click', resetHeroDemo);
resetHeroDemo();

function applyHeroTheme(themeId) {
  if (heroPhone) heroPhone.dataset.theme = themeId;
  document.querySelectorAll('[data-hero-theme]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.heroTheme === themeId);
  });
}

document.querySelectorAll('[data-hero-theme]').forEach((btn) => {
  btn.addEventListener('click', () => {
    applyHeroTheme(btn.dataset.heroTheme);
  });
});

// ============================================================================
// INTERACTIVE 20-ITEM SHELF GALLERY WITH UNLOCK TIER FILTERS
// ============================================================================
const catalogGrid = document.getElementById('catalog-grid');
const inspectorIcon = document.getElementById('inspector-icon');
const inspectorName = document.getElementById('inspector-name');
const inspectorMeta = document.getElementById('inspector-meta');
let activeCatalogFilter = 'all';

function selectCatalogItem(product) {
  if (!product) return;
  if (inspectorIcon) inspectorIcon.innerHTML = getItemSvg(product.id);
  if (inspectorName) inspectorName.textContent = product.name;
  if (inspectorMeta) {
    inspectorMeta.textContent = `Unlocks at Level ${product.unlockLevel} • Crisp tactile vector artwork • Album Collectible`;
  }
  catalogGrid?.querySelectorAll('.catalog-item-btn').forEach((el) => {
    el.classList.toggle('is-active', el.dataset.productId === product.id);
  });
}

function renderCatalogGrid() {
  if (!catalogGrid) return;
  const filtered = PRODUCT_CATALOG.filter((p) => {
    if (activeCatalogFilter === '1-4') return p.unlockLevel <= 4;
    if (activeCatalogFilter === '5-8') return p.unlockLevel >= 5 && p.unlockLevel <= 8;
    if (activeCatalogFilter === '9-12') return p.unlockLevel >= 9;
    return true;
  });

  catalogGrid.innerHTML = filtered
    .map(
      (p, idx) => `
      <button type="button" class="catalog-item-btn ${idx === 0 ? 'is-active' : ''}" data-product-id="${p.id}">
        <span class="catalog-lv-tag tabular">LV.${p.unlockLevel}</span>
        <span class="catalog-item-svg">${getItemSvg(p.id)}</span>
        <span class="catalog-item-label">${p.name}</span>
      </button>
    `
    )
    .join('');

  if (filtered[0]) selectCatalogItem(filtered[0]);

  catalogGrid.querySelectorAll('.catalog-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const product = PRODUCT_CATALOG.find((p) => p.id === btn.dataset.productId);
      if (product) selectCatalogItem(product);
    });
  });
}

document.querySelectorAll('[data-catalog-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    activeCatalogFilter = btn.dataset.catalogFilter;
    document.querySelectorAll('[data-catalog-filter]').forEach((b) => {
      b.classList.toggle('is-active', b === btn);
    });
    renderCatalogGrid();
  });
});

renderCatalogGrid();

// ============================================================================
// 6 THEMES SHOWCASE GRID (WITH LIVE PREVIEW JUMP TO HERO PHONE)
// ============================================================================
const themesGrid = document.getElementById('themes-showcase-grid');
if (themesGrid) {
  themesGrid.innerHTML = THEMES_DATA.map(
    (t) => `
      <article class="tactile-card theme-showcase-card">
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
        <button type="button" class="theme-preview-jump" data-jump-theme="${t.id}">
          Preview on Counter ↑
        </button>
      </article>
    `
  ).join('');

  themesGrid.querySelectorAll('[data-jump-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      applyHeroTheme(btn.dataset.jumpTheme);
      document.getElementById('preview-stage')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });
}
