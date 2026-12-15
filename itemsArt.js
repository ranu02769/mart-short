/**
 * Mart Sort: Cozy Shelf Match — 20 Chunky 3D-Shaded Cozy Konbini Vector Products
 * Contract File: js/itemsArt.js (Zero Emojis, Per-Instance Gradient IDs, Bold #2C1E16 Ink & Gloss)
 */

const INK = '#2C1E16';
let svgInstanceUid = 0;

const ITEM_SHAPES = {
  // 1. Strawberry Milk Carton (Chunky 3D Berry Carton)
  strawberry_milk: (u) => `
    <defs>
      <linearGradient id="sm_body_${u}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#FFFDF9"/>
        <stop offset="68%" stop-color="#FFF5F7"/>
        <stop offset="100%" stop-color="#FBCFE8"/>
      </linearGradient>
      <linearGradient id="sm_pink_${u}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F472B6"/>
        <stop offset="100%" stop-color="#DB2777"/>
      </linearGradient>
    </defs>
    <path d="M16 14L32 5L48 14L50 22H14L16 14Z" fill="#F9A8D4" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M32 5L48 14L50 22H32V5Z" fill="#F472B6" opacity="0.45"/>
    <rect x="24" y="3" width="16" height="5" rx="2.5" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
    <ellipse cx="40" cy="14" rx="4" ry="2.2" fill="#EC4899" stroke="${INK}" stroke-width="1.6"/>
    <rect x="14" y="21" width="36" height="38" rx="4" fill="url(#sm_body_${u})" stroke="${INK}" stroke-width="2.2"/>
    <path d="M14 35C22 32 28 37 36 34C42 32 46 35 50 33V55C50 57.2 48.2 59 46 59H18C15.8 59 14 57.2 14 55V35Z" fill="url(#sm_pink_${u})" stroke="${INK}" stroke-width="2.2"/>
    <path d="M32 37C26.5 37 24 41.2 24 45.2C24 50.5 32 55.5 32 55.5C32 55.5 40 50.5 40 45.2C40 41.2 37.5 37 32 37Z" fill="#FB7185" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="29" cy="43" r="1.1" fill="#FEF08A"/>
    <circle cx="34.5" cy="44" r="1.1" fill="#FEF08A"/>
    <circle cx="31.5" cy="48.5" r="1.1" fill="#FEF08A"/>
    <path d="M27.5 36.5L32 39.5L36.5 36.5" stroke="#16A34A" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="17.5" y="25" width="3.5" height="27" rx="1.75" fill="#FFFFFF" opacity="0.72"/>
  `,

  // 2. Classic Cola Can (Fat Chilled Crimson Soda Can + Condensation)
  cola_can: (u) => `
    <defs>
      <linearGradient id="cc_red_${u}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#EF4444"/>
        <stop offset="32%" stop-color="#F87171"/>
        <stop offset="68%" stop-color="#DC2626"/>
        <stop offset="100%" stop-color="#991B1B"/>
      </linearGradient>
    </defs>
    <rect x="15" y="10" width="34" height="47" rx="6" fill="url(#cc_red_${u})" stroke="${INK}" stroke-width="2.2"/>
    <rect x="16" y="7" width="32" height="6" rx="3" fill="#E5E7EB" stroke="${INK}" stroke-width="2"/>
    <ellipse cx="32" cy="9" rx="11" ry="1.8" fill="#FFFFFF" opacity="0.8"/>
    <rect x="16" y="54" width="32" height="5" rx="2.5" fill="#D1D5DB" stroke="${INK}" stroke-width="2"/>
    <path d="M15 26C23 21 41 33 49 27V39C41 45 23 33 15 38V26Z" fill="#FFFDF9" stroke="${INK}" stroke-width="1.8"/>
    <path d="M15 32C24 27 40 39 49 33" stroke="#FCA5A5" stroke-width="2" fill="none"/>
    <rect x="19" y="15" width="4" height="36" rx="2" fill="#FFFFFF" opacity="0.35"/>
    <circle cx="40" cy="18" r="1.8" fill="#FEF2F2" stroke="#991B1B" stroke-width="0.6"/>
    <circle cx="43" cy="45" r="2" fill="#FEF2F2" stroke="#991B1B" stroke-width="0.6"/>
    <circle cx="26" cy="48" r="1.5" fill="#FEF2F2"/>
  `,

  // 3. Matcha Boba Cup (Cream Foam Dome, Chunky Pearls & Green Straw)
  matcha_boba: (u) => `
    <defs>
      <linearGradient id="mb_tea_${u}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#86EFAC"/>
        <stop offset="55%" stop-color="#4ADE80"/>
        <stop offset="100%" stop-color="#16A34A"/>
      </linearGradient>
    </defs>
    <path d="M40 4L34 22" stroke="#15803D" stroke-width="6" stroke-linecap="round"/>
    <path d="M40 4L34 22" stroke="${INK}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M13 21H51L46 54C45.6 56.8 43.3 59 40.5 59H23.5C20.7 59 18.4 56.8 18 54L13 21Z" fill="url(#mb_tea_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M14 23C19 29 26 24 32 28C38 32 45 25 50 26L51 21H13L14 23Z" fill="#FFFDF9"/>
    <path d="M14 19C14 12.5 22 9 32 9C42 9 50 12.5 50 19Z" fill="#F0FDF4" stroke="${INK}" stroke-width="2.2"/>
    <rect x="11" y="18" width="42" height="5" rx="2.5" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
    <circle cx="24" cy="53" r="3" fill="${INK}"/>
    <circle cx="32" cy="54" r="3" fill="${INK}"/>
    <circle cx="40" cy="52.5" r="3" fill="${INK}"/>
    <circle cx="28" cy="48.5" r="2.7" fill="${INK}"/>
    <circle cx="36" cy="48" r="2.7" fill="${INK}"/>
    <circle cx="23.2" cy="52" r="0.9" fill="#FFFDF9"/>
    <circle cx="35.2" cy="47" r="0.8" fill="#FFFDF9"/>
    <rect x="18.5" y="29" width="3.5" height="17" rx="1.75" fill="#FFFFFF" opacity="0.55"/>
  `,

  // 4. Spicy Ramen Cup (Steaming Fiery Noodle Bowl)
  spicy_ramen: (u) => `
    <defs>
      <linearGradient id="sr_cup_${u}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#FB923C"/>
        <stop offset="50%" stop-color="#EA580C"/>
        <stop offset="100%" stop-color="#C2410C"/>
      </linearGradient>
    </defs>
    <path d="M22 13C22 9.5 25 9.5 25 6M32 13C32 9 35 9 35 5M42 13C42 9.5 45 9.5 45 6" stroke="#EA580C" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M10 22H54L48 54C47.6 56.8 45.2 59 42.3 59H21.7C18.8 59 16.4 56.8 16 54L10 22Z" fill="url(#sr_cup_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="8" y="16" width="48" height="7" rx="3.5" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2"/>
    <path d="M13 31H51L49 47H15L13 31Z" fill="#FEF3C7" stroke="${INK}" stroke-width="1.8"/>
    <path d="M19 37C22 33.5 25 40.5 28 37C31 33.5 34 40.5 37 37C40 33.5 43 40.5 45 37" stroke="#DC2626" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M21 42.5C24 39.5 27 45 30 42.5C33 39.5 36 45 39 42.5C41 40.5 42.5 43 43.5 42" stroke="#F59E0B" stroke-width="2" stroke-linecap="round"/>
    <rect x="14" y="25" width="3.5" height="25" rx="1.75" fill="#FFFFFF" opacity="0.32"/>
  `,

  // 5. Glazed Donut Box (Plump Sprinkled Donut in Glossy Berry Window Box)
  donut_box: (u) => `
    <defs>
      <linearGradient id="db_box_${u}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F9A8D4"/>
        <stop offset="100%" stop-color="#EC4899"/>
      </linearGradient>
    </defs>
    <rect x="7" y="13" width="50" height="44" rx="9" fill="url(#db_box_${u})" stroke="${INK}" stroke-width="2.2"/>
    <path d="M7 22H57" stroke="#BE185D" stroke-width="2" opacity="0.35"/>
    <rect x="12" y="18" width="40" height="34" rx="6" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
    <circle cx="32" cy="35.5" r="14.5" fill="#F59E0B" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="32" cy="35.5" r="13" fill="#FBBF24"/>
    <path d="M18.5 34C18.5 26 24.5 21 32 21C39.5 21 45.5 26 45.5 34C43 37.5 39.5 33.5 37 36.5C34.5 39.5 29.5 39.5 27 36.5C24.5 33.5 21 37.5 18.5 34Z" fill="#EC4899" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="32" cy="35.5" r="4.8" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
    <path d="M23 26.5C26 23.5 31 23 35 24" stroke="#FBCFE8" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="23" y1="30" x2="26" y2="32" stroke="#FEF08A" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="37" y1="27" x2="40" y2="29.5" stroke="#93C5FD" stroke-width="2.2" stroke-linecap="round"/>
    <line x1="30" y1="25" x2="33" y2="26.5" stroke="#4ADE80" stroke-width="2.2" stroke-linecap="round"/>
  `,

  // 6. Mango Juice Bottle (Plump Craft Bottle with Leaf & Highlight)
  mango_juice: (u) => `
    <defs>
      <linearGradient id="mj_body_${u}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#FDE047"/>
        <stop offset="45%" stop-color="#FACC15"/>
        <stop offset="100%" stop-color="#EA580C"/>
      </linearGradient>
    </defs>
    <rect x="24" y="5" width="16" height="8" rx="2.5" fill="#EA580C" stroke="${INK}" stroke-width="2.1"/>
    <line x1="28" y1="5" x2="28" y2="12" stroke="#FED7AA" stroke-width="1.6"/>
    <line x1="36" y1="5" x2="36" y2="12" stroke="#9A3412" stroke-width="1.6"/>
    <path d="M24 13H40L48 25V52C48 55.9 44.9 59 41 59H23C19.1 59 16 55.9 16 52V25L24 13Z" fill="url(#mj_body_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="16" y="31" width="32" height="18" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
    <ellipse cx="32" cy="40" rx="8.5" ry="6" fill="#FB923C" stroke="${INK}" stroke-width="1.8"/>
    <path d="M32 34C35 31.5 39 32.5 40 35" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="20" y="21" width="3.8" height="28" rx="1.9" fill="#FFFFFF" opacity="0.58"/>
  `,

  // 7. Blueberry Yogurt Cup (Domed Foil Lid + Juicy Berry Duo)
  blueberry_yogurt: (u) => `
    <defs>
      <linearGradient id="by_cup_${u}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#60A5FA"/>
        <stop offset="50%" stop-color="#2563EB"/>
        <stop offset="100%" stop-color="#1E40AF"/>
      </linearGradient>
    </defs>
    <path d="M12 22H52L46 54C45.6 56.8 43.2 59 40.3 59H23.7C20.8 59 18.4 56.8 18 54L12 22Z" fill="url(#by_cup_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M10 17C10 12 18 10 32 10C46 10 54 12 54 17V22H10V17Z" fill="#BFDBFE" stroke="${INK}" stroke-width="2.2"/>
    <rect x="8" y="19" width="48" height="5" rx="2.5" fill="#EFF6FF" stroke="${INK}" stroke-width="2"/>
    <circle cx="29" cy="41" r="7" fill="#1D4ED8" stroke="${INK}" stroke-width="2"/>
    <circle cx="38" cy="44" r="5.8" fill="#3B82F6" stroke="${INK}" stroke-width="2"/>
    <circle cx="27" cy="39" r="2" fill="#93C5FD"/>
    <path d="M30 33.5C32 30.5 36 30.5 38 32.5" stroke="#4ADE80" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="16" y="27" width="3.5" height="22" rx="1.75" fill="#FFFFFF" opacity="0.45"/>
  `,

  // 8. Chocolate Cookie Pack (3D Foil Snack Bag + Giant Cookie)
  choco_cookies: (u) => `
    <defs>
      <linearGradient id="ck_bag_${u}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#92400E"/>
        <stop offset="60%" stop-color="#78350F"/>
        <stop offset="100%" stop-color="#451A03"/>
      </linearGradient>
    </defs>
    <rect x="10" y="9" width="44" height="49" rx="6" fill="url(#ck_bag_${u})" stroke="${INK}" stroke-width="2.2"/>
    <path d="M10 15H54M10 52H54" stroke="${INK}" stroke-width="1.8" opacity="0.6"/>
    <rect x="14" y="11" width="36" height="4" rx="1.5" fill="#FDE68A"/>
    <circle cx="32" cy="34" r="14.5" fill="#F59E0B" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="32" cy="34" r="12.5" fill="#D97706"/>
    <circle cx="27" cy="29" r="2.7" fill="${INK}"/>
    <circle cx="37" cy="30.5" r="2.4" fill="${INK}"/>
    <circle cx="30" cy="39.5" r="2.8" fill="${INK}"/>
    <circle cx="38" cy="38.5" r="2.1" fill="${INK}"/>
    <circle cx="24.5" cy="36" r="1.8" fill="${INK}"/>
    <path d="M24 25C27 23 31 22.5 35 23.5" stroke="#FDE68A" stroke-width="2" stroke-linecap="round"/>
  `,

  // 9. Sushi Bento Box (Deluxe Lacquer Tray with Salmon Nigiri & Maki)
  sushi_bento: () => `
    <rect x="6" y="14" width="52" height="42" rx="8" fill="#1F1612" stroke="${INK}" stroke-width="2.2"/>
    <rect x="10" y="18" width="44" height="34" rx="5" fill="#FFFDF9" stroke="${INK}" stroke-width="1.6"/>
    <path d="M35 18V52" stroke="#E5E7EB" stroke-width="2"/>
    <rect x="13" y="23" width="19" height="24" rx="6" fill="#FB7185" stroke="${INK}" stroke-width="2"/>
    <path d="M15 28L29 33M15 35L29 40M15 42L27 46" stroke="#FFE4E6" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="44.5" cy="27" r="6.8" fill="#1F1612"/>
    <circle cx="44.5" cy="27" r="5" fill="#FFFDF9"/>
    <circle cx="44.5" cy="27" r="2.6" fill="#16A34A"/>
    <circle cx="44.5" cy="43" r="6.8" fill="#1F1612"/>
    <circle cx="44.5" cy="43" r="5" fill="#FFFDF9"/>
    <circle cx="44.5" cy="43" r="2.6" fill="#F97316"/>
  `,

  // 10. Iced Coffee Tumbler (Caramel Swirl + Whip Dome + Wide Straw)
  iced_coffee: (u) => `
    <defs>
      <linearGradient id="ic_cup_${u}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F59E0B"/>
        <stop offset="50%" stop-color="#D97706"/>
        <stop offset="100%" stop-color="#78350F"/>
      </linearGradient>
    </defs>
    <path d="M32 3V17" stroke="#2C1E16" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M14 21H50L44.5 54C44.1 56.8 41.7 59 38.8 59H25.2C22.3 59 19.9 56.8 19.5 54L14 21Z" fill="url(#ic_cup_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M16 32H48L46 47H18L16 32Z" fill="#FEF3C7" stroke="${INK}" stroke-width="1.8"/>
    <path d="M12 18C12 11.5 21 9 32 9C43 9 52 11.5 52 18V22H12V18Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="32" cy="39.5" r="4.5" fill="#78350F"/>
    <rect x="23" y="24" width="6" height="5" rx="1.2" fill="#FFFFFF" opacity="0.65" transform="rotate(-12 23 24)"/>
    <rect x="35" y="25" width="5.5" height="5" rx="1.2" fill="#FFFFFF" opacity="0.55" transform="rotate(14 35 25)"/>
  `,

  // 11. Mint Ice Cream Tub (Swirled Scoop + Waffle Stick + Choco Chips)
  mint_icecream: (u) => `
    <defs>
      <linearGradient id="mi_tub_${u}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#5EEAD4"/>
        <stop offset="60%" stop-color="#2DD4BF"/>
        <stop offset="100%" stop-color="#0D9488"/>
      </linearGradient>
    </defs>
    <path d="M39 7L47 11L42 22L35 19Z" fill="#FBBF24" stroke="${INK}" stroke-width="2"/>
    <path d="M18 22C18 13.5 24 8 32 8C40 8 46 13.5 46 22Z" fill="#99F6E4" stroke="${INK}" stroke-width="2.2"/>
    <path d="M11 25H53L47 54C46.5 56.8 44.1 59 41.2 59H22.8C19.9 59 17.5 56.8 17 54L11 25Z" fill="url(#mi_tub_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="9" y="19" width="46" height="7" rx="3.5" fill="#CCFBF1" stroke="${INK}" stroke-width="2.2"/>
    <rect x="24" y="34" width="4.2" height="3.2" rx="1" fill="${INK}" transform="rotate(-18 24 34)"/>
    <rect x="36" y="39" width="4.2" height="3.2" rx="1" fill="${INK}" transform="rotate(22 36 39)"/>
    <rect x="27" y="47" width="4.2" height="3.2" rx="1" fill="${INK}" transform="rotate(12 27 47)"/>
    <circle cx="29" cy="14" r="1.8" fill="${INK}"/>
    <circle cx="36" cy="15" r="1.6" fill="${INK}"/>
  `,

  // 12. Lemon Soda Bottle (Zesty Sparkle Bottle + Citrus Wheel)
  lemon_soda: (u) => `
    <defs>
      <linearGradient id="ls_body_${u}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#BEF264"/>
        <stop offset="48%" stop-color="#84CC16"/>
        <stop offset="100%" stop-color="#4D7C0F"/>
      </linearGradient>
    </defs>
    <rect x="24.5" y="5" width="15" height="7.5" rx="2.5" fill="#FACC15" stroke="${INK}" stroke-width="2"/>
    <path d="M24.5 12.5H39.5L47 24V52C47 55.9 43.9 59 40 59H24C20.1 59 17 55.9 17 52V24L24.5 12.5Z" fill="url(#ls_body_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="17" y="31" width="30" height="17" fill="#FEF9C3" stroke="${INK}" stroke-width="2"/>
    <circle cx="32" cy="39.5" r="6.8" fill="#FACC15" stroke="${INK}" stroke-width="1.8"/>
    <path d="M32 33V46M25.5 39.5H38.5M27.5 35L36.5 44M36.5 35L27.5 44" stroke="#FFFDF9" stroke-width="1.5"/>
    <rect x="20.5" y="20" width="3.5" height="27" rx="1.75" fill="#FFFFFF" opacity="0.52"/>
  `,

  // 13. Grape Jelly Jar (Plump Preserve Jar + Glossy Grape Cluster)
  grape_jelly: (u) => `
    <defs>
      <linearGradient id="gj_glass_${u}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#A78BFA"/>
        <stop offset="50%" stop-color="#7C3AED"/>
        <stop offset="100%" stop-color="#4C1D95"/>
      </linearGradient>
    </defs>
    <rect x="17" y="9" width="30" height="9" rx="3.5" fill="#FDE047" stroke="${INK}" stroke-width="2.2"/>
    <path d="M22 9V18M32 9V18M42 9V18" stroke="#CA8A04" stroke-width="1.8"/>
    <rect x="13" y="18" width="38" height="40" rx="9" fill="url(#gj_glass_${u})" stroke="${INK}" stroke-width="2.2"/>
    <rect x="17" y="29" width="30" height="20" rx="4" fill="#FFFDF9" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="29" cy="36.5" r="3.4" fill="#8B5CF6" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="35.5" cy="36.5" r="3.4" fill="#8B5CF6" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="32.2" cy="42" r="3.4" fill="#7C3AED" stroke="${INK}" stroke-width="1.5"/>
    <path d="M32 33C33.5 30.5 36.5 30.5 37.5 32.5" stroke="#16A34A" stroke-width="2" stroke-linecap="round"/>
    <rect x="16.5" y="22" width="4" height="28" rx="2" fill="#FFFFFF" opacity="0.38"/>
  `,

  // 14. Butter Croissant Pack (Golden Flaky Pastry in Bakery Sleeve)
  butter_croissant: (u) => `
    <defs>
      <linearGradient id="bc_gold_${u}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FBBF24"/>
        <stop offset="100%" stop-color="#B45309"/>
      </linearGradient>
    </defs>
    <rect x="7" y="14" width="50" height="42" rx="9" fill="#FEF3C7" stroke="${INK}" stroke-width="2.2"/>
    <rect x="10" y="17" width="44" height="36" rx="7" fill="#FFFDF9" stroke="#FDE68A" stroke-width="2"/>
    <path d="M12 42C12 27 21 21 32 21C43 21 52 27 52 42C47.5 46 43 42.5 39.5 39.5C35.5 42.5 28.5 42.5 24.5 39.5C21 42.5 16.5 46 12 42Z" fill="url(#bc_gold_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M24 23L21 40M40 23L43 40M32 21V41" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M26 26C30 24.5 34 24.5 38 26" stroke="#FEF08A" stroke-width="2.4" stroke-linecap="round"/>
  `,

  // 15. Watermelon Popsicle (Chilled Ruby Ice Bar + Cream + Lime Rind)
  watermelon_pop: (u) => `
    <defs>
      <linearGradient id="wp_red_${u}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FB7185"/>
        <stop offset="100%" stop-color="#E11D48"/>
      </linearGradient>
    </defs>
    <rect x="27" y="42" width="10" height="17" rx="4.5" fill="#FDE68A" stroke="${INK}" stroke-width="2.2"/>
    <path d="M15 24C15 12.5 22 6 32 6C42 6 49 12.5 49 24V44H15V24Z" fill="url(#wp_red_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="15" y="34" width="34" height="4.5" fill="#FFFDF9"/>
    <path d="M15 38.5H49V44H15V38.5Z" fill="#22C55E" stroke="${INK}" stroke-width="2.2"/>
    <ellipse cx="26" cy="20" rx="1.8" ry="2.8" fill="${INK}"/>
    <ellipse cx="38" cy="20" rx="1.8" ry="2.8" fill="${INK}"/>
    <ellipse cx="32" cy="28" rx="1.8" ry="2.8" fill="${INK}"/>
    <path d="M20 19C21 13.5 24.5 10.5 28.5 9.5" stroke="#FECDD3" stroke-width="2.8" stroke-linecap="round"/>
  `,

  // 16. Honey Jar (Dripping Golden Comb Pot)
  honey_jar: (u) => `
    <defs>
      <linearGradient id="hj_amber_${u}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FDE047"/>
        <stop offset="50%" stop-color="#F59E0B"/>
        <stop offset="100%" stop-color="#D97706"/>
      </linearGradient>
    </defs>
    <rect x="18" y="8" width="28" height="9" rx="4" fill="#92400E" stroke="${INK}" stroke-width="2.2"/>
    <path d="M19 17H45L51 28V49C51 54.5 46.5 59 41 59H23C17.5 59 13 54.5 13 49V28L19 17Z" fill="url(#hj_amber_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M15 23C20 28 24 21 29 27C34 32 39 22 44 26C47 28.5 49 25 50 24" stroke="#FEF9C3" stroke-width="3" stroke-linecap="round"/>
    <polygon points="32,33 40,37.5 40,46.5 32,51 24,46.5 24,37.5" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
    <polygon points="32,37 36.2,39.5 36.2,44.5 32,47 27.8,44.5 27.8,39.5" fill="#FBBF24"/>
    <rect x="17" y="29" width="3.8" height="20" rx="1.9" fill="#FFFFFF" opacity="0.45"/>
  `,

  // 17. Melon Cream Soda (Vibrant Float Glass + Vanilla Scoop + Cherry)
  melon_soda: (u) => `
    <defs>
      <linearGradient id="ms_fizz_${u}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#34D399"/>
        <stop offset="50%" stop-color="#10B981"/>
        <stop offset="100%" stop-color="#047857"/>
      </linearGradient>
    </defs>
    <path d="M41 4L35 19" stroke="#EC4899" stroke-width="4" stroke-linecap="round"/>
    <path d="M17 20H47L43 53C42.6 56.4 39.7 59 36.3 59H27.7C24.3 59 21.4 56.4 21 53L17 20Z" fill="url(#ms_fizz_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M17 22C17 15 24 11 32 11C40 11 47 15 47 22H17Z" fill="#FFFDF9" stroke="${INK}" stroke-width="2.2"/>
    <circle cx="32" cy="10" r="4.5" fill="#EF4444" stroke="${INK}" stroke-width="2"/>
    <circle cx="30.5" cy="8.5" r="1.2" fill="#FECACA"/>
    <circle cx="27" cy="40" r="2.4" fill="#A7F3D0"/>
    <circle cx="37" cy="45" r="2.6" fill="#A7F3D0"/>
    <circle cx="31" cy="51" r="1.8" fill="#A7F3D0"/>
    <rect x="21" y="28" width="3.5" height="20" rx="1.75" fill="#FFFFFF" opacity="0.45"/>
  `,

  // 18. Sakura Mochi Tray (Pink & Matcha Rice Cakes + Blossom Leaf)
  mochi_box: () => `
    <rect x="7" y="16" width="50" height="39" rx="8" fill="#FBCFE8" stroke="${INK}" stroke-width="2.2"/>
    <rect x="11" y="20" width="42" height="31" rx="5.5" fill="#FFFDF9" stroke="${INK}" stroke-width="1.8"/>
    <ellipse cx="23" cy="36" rx="9" ry="7.5" fill="#F472B6" stroke="${INK}" stroke-width="2"/>
    <ellipse cx="41" cy="36" rx="9" ry="7.5" fill="#4ADE80" stroke="${INK}" stroke-width="2"/>
    <path d="M16 42C20 39 26 39 30 42" stroke="#15803D" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="22.5" cy="33" r="2" fill="#FCE7F3"/>
    <circle cx="40.5" cy="33" r="2" fill="#DCFCE7"/>
    <circle cx="32" cy="24" r="2.2" fill="#F43F5E"/>
  `,

  // 19. Custard Taiyaki (Golden Crispy Fish Waffle in Craft Bag)
  taiyaki_cake: (u) => `
    <defs>
      <linearGradient id="tc_fish_${u}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FBBF24"/>
        <stop offset="100%" stop-color="#B45309"/>
      </linearGradient>
    </defs>
    <rect x="9" y="13" width="46" height="44" rx="7" fill="#FEF3C7" stroke="${INK}" stroke-width="2.2"/>
    <rect x="12" y="16" width="40" height="38" rx="5" fill="#FFFDF9" stroke="#FDE68A" stroke-width="1.8"/>
    <path d="M13 35C13 24.5 22 18.5 32.5 18.5C39.5 18.5 44.5 22.5 47 28L52 21.5V48.5L47 42C44.5 47.5 39.5 51.5 32.5 51.5C22 51.5 13 45.5 13 35Z" fill="url(#tc_fish_${u})" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="21" cy="32" r="2.5" fill="${INK}"/>
    <circle cx="20.2" cy="31.2" r="0.8" fill="#FFFDF9"/>
    <path d="M27.5 28C31 31 31 39 27.5 42M34.5 28C38 31 38 39 34.5 42" stroke="#FEF08A" stroke-width="2.2" stroke-linecap="round"/>
  `,

  // 20. Honey Yuzu Tea Bottle (Artisan Apothecary Marmalade Bottle)
  yuzu_tea: (u) => `
    <defs>
      <linearGradient id="yt_bottle_${u}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#FEF08A"/>
        <stop offset="50%" stop-color="#FACC15"/>
        <stop offset="100%" stop-color="#CA8A04"/>
      </linearGradient>
    </defs>
    <rect x="22" y="6" width="20" height="8" rx="3" fill="#854D0E" stroke="${INK}" stroke-width="2.2"/>
    <rect x="14" y="14" width="36" height="44" rx="9" fill="url(#yt_bottle_${u})" stroke="${INK}" stroke-width="2.2"/>
    <rect x="14" y="29" width="36" height="19" fill="#FFFDF9" stroke="${INK}" stroke-width="2"/>
    <circle cx="32" cy="38.5" r="7" fill="#FACC15" stroke="${INK}" stroke-width="1.8"/>
    <path d="M32 32V45M25.5 38.5H38.5" stroke="#FEF9C3" stroke-width="1.6"/>
    <path d="M32 31C34.5 28.5 38 29 39 31.8" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="22" cy="21" r="1.8" fill="#EA580C" opacity="0.6"/>
    <circle cx="42" cy="23" r="1.5" fill="#EA580C" opacity="0.6"/>
    <rect x="18" y="18" width="3.8" height="30" rx="1.9" fill="#FFFFFF" opacity="0.52"/>
  `,
};

/**
 * Returns crisp procedural SVG markup for a product ID with unique per-instance gradient IDs
 */
export function getItemSvg(productId) {
  const builder = ITEM_SHAPES[productId] || ITEM_SHAPES.strawberry_milk;
  const uid = ++svgInstanceUid;
  return `<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${builder(uid)}</svg>`;
}
