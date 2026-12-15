/**
 * Mart Sort: Cozy Shelf Match — Design Tokens, Product Catalog & Progression Config
 * Contract File: js/tokens.js (Shared across Parts 1–4)
 */

export const THEME_TOKENS = Object.freeze({
  ink: '#2C1E16',
  inkMuted: '#755C4B',
  cream: '#FAF4EC',
  stripe: '#F3E9DC',
  alabaster: '#FFFDF9',
  woodFrame: '#B97A4B',
  cubbyInterior: '#7D4E2D',
  ctaCoral: '#EA580C',
  gold: '#F59E0B',
  feverRose: '#E11D48',
  success: '#15803D',
  warning: '#B45309',
  danger: '#B91C1C',
});

/**
 * 20 Cozy Konbini & Artisan Mart Products (Zero Emojis — Rendered via js/itemsArt.js)
 */
export const PRODUCT_CATALOG = Object.freeze([
  { id: 'strawberry_milk', name: 'Strawberry Milk', unlockLevel: 1, accent: '#F472B6' },
  { id: 'cola_can',        name: 'Classic Cola',    unlockLevel: 1, accent: '#DC2626' },
  { id: 'matcha_boba',     name: 'Matcha Boba',     unlockLevel: 1, accent: '#4ADE80' },
  { id: 'spicy_ramen',     name: 'Spicy Ramen',     unlockLevel: 1, accent: '#F97316' },
  { id: 'donut_box',       name: 'Glazed Donuts',   unlockLevel: 2, accent: '#EC4899' },
  { id: 'mango_juice',     name: 'Mango Juice',     unlockLevel: 2, accent: '#FACC15' },
  { id: 'blueberry_yogurt',name: 'Blueberry Yogurt',unlockLevel: 3, accent: '#2563EB' },
  { id: 'choco_cookies',   name: 'Choco Cookies',   unlockLevel: 3, accent: '#78350F' },
  { id: 'sushi_bento',     name: 'Sushi Bento',     unlockLevel: 4, accent: '#FB7185' },
  { id: 'iced_coffee',     name: 'Iced Coffee',     unlockLevel: 5, accent: '#B45309' },
  { id: 'mint_icecream',   name: 'Mint Ice Cream',  unlockLevel: 6, accent: '#14B8A6' },
  { id: 'lemon_soda',      name: 'Lemon Soda',      unlockLevel: 7, accent: '#84CC16' },
  { id: 'grape_jelly',     name: 'Grape Jelly',     unlockLevel: 8, accent: '#7C3AED' },
  { id: 'butter_croissant',name: 'Butter Croissant',unlockLevel: 9, accent: '#D97706' },
  { id: 'watermelon_pop',  name: 'Watermelon Pop',  unlockLevel: 10, accent: '#F43F5E' },
  { id: 'honey_jar',       name: 'Artisan Honey',   unlockLevel: 12, accent: '#F59E0B' },
  { id: 'melon_soda',      name: 'Melon Soda',      unlockLevel: 4,  accent: '#10B981' },
  { id: 'mochi_box',       name: 'Sakura Mochi',    unlockLevel: 6,  accent: '#F9A8D4' },
  { id: 'taiyaki_cake',    name: 'Custard Taiyaki', unlockLevel: 8,  accent: '#D97706' },
  { id: 'yuzu_tea',        name: 'Honey Yuzu Tea',  unlockLevel: 11, accent: '#EAB308' },
]);

/**
 * Difficulty Curve & Economy Constants
 */
export const GAME_CONFIG = Object.freeze({
  slotsPerCubby: 3,
  minEmptyFrontSlots: 4,
  comboDurationMs: 5500,
  baseMatchScore: 100,
  levelClearCoins: 25,
  startingCoins: 120,
});

/**
 * Returns deterministic difficulty parameters for any level 1..100+
 */
export function getLevelSpec(level) {
  const lv = Math.max(1, Math.floor(level));

  // Cubby layout scales from 6 cubbies (2x3) up to 12 cubbies (3x4)
  let cols = 2;
  let rows = 3;
  if (lv >= 3 && lv <= 6) {
    cols = 2;
    rows = 4; // 8 cubbies
  } else if (lv >= 7 && lv <= 14) {
    cols = 3;
    rows = 3; // 9 cubbies
  } else if (lv >= 15) {
    cols = 3;
    rows = 4; // 12 cubbies
  }

  const cubbyCount = cols * rows;

  // Depth layers scale gently from 1 -> 4
  let maxDepth = 1;
  if (lv === 2) maxDepth = 2;
  else if (lv >= 3 && lv <= 8) maxDepth = 2;
  else if (lv >= 9 && lv <= 20) maxDepth = 3;
  else if (lv > 20) maxDepth = 4;

  // Available product pool based on unlockLevel
  const unlockedProducts = PRODUCT_CATALOG.filter((p) => p.unlockLevel <= lv);

  // Number of distinct item types in this stage
  const desiredTypes = Math.min(
    unlockedProducts.length,
    Math.max(4, Math.min(14, 3 + Math.floor(lv * 0.65)))
  );

  // Total triples to spawn (guaranteed multiple of 3 items)
  const rawCapacity = cubbyCount * 3 * maxDepth;
  const maxTriplesBySpace = Math.floor((rawCapacity - GAME_CONFIG.minEmptyFrontSlots) / 3);
  const targetTriples = Math.max(
    4,
    Math.min(maxTriplesBySpace, Math.round(cubbyCount * (0.75 + maxDepth * 0.55)))
  );

  const isBossShift = lv >= 5 && lv % 5 === 0;

  // Fair countdown timer (90s to 180s scaled by total triples; tighter on Boss shifts)
  const baseTime = Math.min(180, Math.max(90, 72 + targetTriples * 5));
  const timeLimitSec = isBossShift ? Math.max(75, baseTime - 8) : baseTime;

  return {
    level: lv,
    cols,
    rows,
    cubbyCount,
    maxDepth,
    unlockedProducts,
    distinctTypes: desiredTypes,
    totalTriples: targetTriples,
    timeLimitSec,
    isBossShift,
  };
}
