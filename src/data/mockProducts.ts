export const TINTS: Record<string, string> = {
  cloud: 'linear-gradient(135deg, #DEECF5, #BBD7E8)',
  blush: 'linear-gradient(135deg, #F8E1E8, #F1C1CD)',
  lavender: 'linear-gradient(135deg, #E8DEF5, #D2BFEA)',
  cream: 'linear-gradient(135deg, #FBF4E9, #F4E8D5)',
  mint: 'linear-gradient(135deg, #DCF1E4, #A8DDC1)',
  sunshine: 'linear-gradient(135deg, #FFF1CC, #FFD17A)',
  coral: 'linear-gradient(135deg, #FFE4D8, #FFAA8E)',
  skySoft: 'linear-gradient(160deg, #F1F7FB, #DEECF5)',
};

export const CATEGORIES = [
  {id: 'sleep', label: 'Sleep', icon: 'ph-moon-stars', tint: TINTS.lavender, blurb: 'swaddles, sleep sacks, white noise'},
  {id: 'bath', label: 'Bath & care', icon: 'ph-drop', tint: TINTS.cloud, blurb: 'towels, washes, brushes'},
  {id: 'feeding', label: 'Feeding', icon: 'ph-baby-bottle', tint: TINTS.cream, blurb: 'bottles, pacifiers, bibs'},
  {id: 'play', label: 'Play', icon: 'ph-puzzle-piece', tint: TINTS.mint, blurb: 'soft toys, sensory, books'},
  {id: 'travel', label: 'Out & about', icon: 'ph-stroller', tint: TINTS.sunshine, blurb: 'strollers, carriers, bags'},
  {id: 'mama', label: 'Mama', icon: 'ph-flower-tulip', tint: TINTS.blush, blurb: 'postpartum, nursing, you'},
  {id: 'apparel', label: 'Tiny apparel', icon: 'ph-t-shirt', tint: TINTS.coral, blurb: 'bodies, rompers, hats'},
  {id: 'nursery', label: 'Nursery', icon: 'ph-house-line', tint: TINTS.skySoft, blurb: 'cribs, monitors, nightlights'},
] as const;

export const BRANDS = [
  'Mori', 'Aden + Anais', 'Hevea', 'Frida Baby', 'Bibs',
  'Cybex', 'Pigeon', 'Stokke', 'Ergobaby', 'Tommee Tippee',
  "Sophie la Girafe", "Burt's Bees Baby",
];

export const AGES = ['0-3m', '3-6m', '6-12m', '1y+'] as const;

export interface MockProduct {
  id: string;
  category: string;
  brand: string;
  name: string;
  price: number;
  bg: string;
  tag?: string;
  tagBg?: string;
  tagColor?: string;
  vip: boolean;
  age: string[];
  rating: number;
  reviews: number;
  isNew: boolean;
  isBest: boolean;
  blurb: string;
}

const categoryTints: Record<string, string> = {
  sleep: TINTS.lavender, bath: TINTS.cloud, feeding: TINTS.cream,
  play: TINTS.mint, travel: TINTS.sunshine, mama: TINTS.blush,
  apparel: TINTS.coral, nursery: TINTS.skySoft,
};

let pid = 0;
function P(cat: string, brand: string, name: string, price: number, opts: Partial<MockProduct> = {}): MockProduct {
  pid += 1;
  return {
    id: `p${pid}`, category: cat, brand, name, price,
    bg: opts.bg || categoryTints[cat],
    tag: opts.tag, tagBg: opts.tagBg, tagColor: opts.tagColor,
    vip: opts.vip || false,
    age: opts.age || ['0-3m', '3-6m'],
    rating: opts.rating || (4.5 + Math.random() * 0.5),
    reviews: opts.reviews || Math.floor(40 + Math.random() * 200),
    isNew: opts.isNew || false,
    isBest: opts.isBest || false,
    blurb: opts.blurb || '',
  };
}

export const PRODUCTS: MockProduct[] = [
  P('sleep', 'Aden + Anais', 'Cloud muslin swaddle set', 6800, {isBest: true, vip: true, tag: 'BESTSELLER', tagBg: 'var(--color-blush-100)', tagColor: 'var(--color-blush-600)', age: ['0-3m', '3-6m'], blurb: 'whisper-soft 100% organic muslin in our softest cloud print.'}),
  P('sleep', 'Mori', 'Clever zip sleep sack 1.0 tog', 9200, {isNew: true, tag: 'NEW', tagBg: 'var(--color-mint)', tagColor: 'var(--color-ink-800)', age: ['0-3m', '3-6m', '6-12m']}),
  P('sleep', 'Halo', 'SleepSack wearable blanket', 7400, {age: ['3-6m', '6-12m']}),
  P('sleep', 'Aden + Anais', 'Dream blanket — pastel pond', 8100, {vip: true}),
  P('sleep', 'Mori', 'Bedside crib sheet — clouds', 4200),
  P('sleep', 'Hatch', 'Rest+ sound machine & nightlight', 18900, {isBest: true, age: ['0-3m', '3-6m', '6-12m', '1y+']}),

  P('bath', "Burt's Bees Baby", 'Hooded baby towel — cloud', 3900, {isBest: true}),
  P('bath', 'Frida Baby', 'DermaFrida the SkinSoother', 2800, {tag: 'AWARD', tagBg: 'var(--color-sunshine)', tagColor: 'var(--color-ink-800)'}),
  P('bath', 'Mustela', 'Gentle cleansing gel, 500ml', 4400),
  P('bath', 'Pigeon', 'Baby wash & shampoo, 200ml', 1900, {isNew: true, tag: 'NEW'}),
  P('bath', 'Aveeno', 'Daily moisture lotion, 227ml', 2600),
  P('bath', 'Mori', 'Bamboo washcloth set of 6', 2400),

  P('feeding', 'Pigeon', 'SofTouch bottle — wide neck 240ml', 2900, {isBest: true, vip: true}),
  P('feeding', 'Bibs', 'Pacifier 2-pack — Cloud + Blush', 2200, {tag: 'POPULAR', tagBg: 'var(--color-blush-100)', tagColor: 'var(--color-blush-600)'}),
  P('feeding', 'Tommee Tippee', 'Closer to Nature starter set', 12400),
  P('feeding', 'Mori', 'Stay-dry organic bib set of 3', 3200, {isNew: true, tag: 'NEW'}),
  P('feeding', 'Ezpz', 'Tiny silicone bowl + spoon', 3800),
  P('feeding', 'Haakaa', 'Silicone breast pump 150ml', 3400),
  P('feeding', 'Boon', 'Grass countertop drying rack', 5200),
  P('feeding', 'Munchkin', 'Sippy cup 4-pack', 2800),

  P('play', 'Sophie la Girafe', 'Sophie la Girafe — classic teether', 5800, {isBest: true, vip: true, tag: 'CLASSIC', tagBg: 'var(--color-mint)', tagColor: 'var(--color-ink-800)'}),
  P('play', 'Lovevery', 'The Senser play kit (3-4m)', 24500, {vip: true, age: ['3-6m']}),
  P('play', 'Manhattan Toy', 'Whoozit activity spiral', 4900),
  P('play', 'Indestructibles', 'Indestructible cloth book 2-pack', 2400, {age: ['0-3m', '3-6m']}),
  P('play', 'Skip Hop', 'Silver lining cloud activity gym', 14800, {isNew: true, tag: 'NEW'}),
  P('play', 'Fisher-Price', "Soothe 'n snuggle otter", 7200),
  P('play', 'Hape', 'Wooden rainbow stacker', 4400, {age: ['6-12m', '1y+']}),

  P('travel', 'Cybex', 'Cloud T i-Size infant car seat', 92000, {vip: true, isBest: true, tag: 'PREMIUM', tagBg: 'var(--color-lavender-100)', tagColor: 'var(--color-lavender-500)'}),
  P('travel', 'Ergobaby', 'Omni Breeze carrier — pearl grey', 28900, {vip: true}),
  P('travel', 'Stokke', 'Xplory X stroller', 142000, {vip: true, tag: 'FLAGSHIP', tagBg: 'var(--color-cream-200)', tagColor: 'var(--color-ink-800)'}),
  P('travel', 'Skip Hop', 'Forma diaper backpack — grey', 13900, {isNew: true, tag: 'NEW'}),
  P('travel', 'Boppy', 'Newborn lounger — neutral', 6400),
  P('travel', 'Bugaboo', 'Butterfly travel stroller', 78000),

  P('mama', 'Frida Mom', 'Postpartum recovery essentials kit', 9200, {isBest: true}),
  P('mama', 'Lansinoh', 'HPA lanolin nipple cream 40g', 1800),
  P('mama', 'Medela', 'Swing Maxi double electric pump', 38000, {vip: true}),
  P('mama', 'Bravado', 'Body silk seamless nursing bra', 6800),
  P('mama', 'Earth Mama', 'Organic perineal balm', 2200, {isNew: true, tag: 'NEW'}),
  P('mama', 'Frida Mom', 'Witch hazel perineal cooling pads', 2400),

  P('apparel', 'Mori', 'Clever zip sleepsuit — clouds', 4800, {isBest: true, vip: true}),
  P('apparel', 'Konges Slojd', 'Lyo body suit — peony pink', 3600, {tag: 'PASTEL', tagBg: 'var(--color-blush-100)', tagColor: 'var(--color-blush-600)'}),
  P('apparel', '1+ in the Family', 'Knit beanie — oat', 3200, {age: ['0-3m', '3-6m']}),
  P('apparel', 'Petit Bateau', 'Iconic milleraies bodysuit 3-pack', 6400),
  P('apparel', 'Mori', 'Yoga pant — sage stripe', 2900, {isNew: true, tag: 'NEW'}),
  P('apparel', 'H&M', 'Organic muslin bib set', 1400),
  P('apparel', 'Bobo Choses', 'Hooded baby cardigan — cream', 7800, {age: ['3-6m', '6-12m']}),

  P('nursery', 'Stokke', 'Sleepi crib v3 — natural', 124000, {vip: true, isBest: true}),
  P('nursery', 'Nanit', 'Pro smart baby monitor', 38900),
  P('nursery', 'Hatch', 'Rest mini sound machine', 8200),
  P('nursery', 'Snuz', 'SnuzPod 4 bedside crib', 86000, {vip: true}),
  P('nursery', 'Cloud B', 'Twilight turtle nightlight', 6900, {isNew: true, tag: 'NEW'}),
  P('nursery', 'Mori', 'Crib mattress protector', 4200),
  P('nursery', 'IKEA', 'Sundvik changing table', 18900),
];

export const BUNDLES = [
  {id: 'b1', name: 'Newborn welcome basket', price: 18900, tint: TINTS.lavender, items: 8, blurb: 'everything for the first four weeks'},
  {id: 'b2', name: 'First bath ritual', price: 9400, tint: TINTS.cloud, items: 5, blurb: 'towel, wash, brush, lotion, balm'},
  {id: 'b3', name: 'Sleep like a cloud', price: 22400, tint: TINTS.blush, items: 6, blurb: 'swaddles, sleep sack, sound machine'},
  {id: 'b4', name: "Mama's first kit", price: 14800, tint: TINTS.cream, items: 7, blurb: 'postpartum care, gentle and complete'},
];

export const JOURNAL_POSTS = [
  {id: 'j1', title: 'How we choose: the Baaby authenticity standard', cat: 'Brand', date: 'May 14, 2026', read: '4 min', tint: TINTS.cloud},
  {id: 'j2', title: 'A first-night swaddle ritual — 4 things, in order', cat: 'Sleep', date: 'May 06, 2026', read: '3 min', tint: TINTS.lavender},
  {id: 'j3', title: 'Tropical nights: dressing baby for Colombo heat', cat: 'Care', date: 'Apr 29, 2026', read: '5 min', tint: TINTS.sunshine},
  {id: 'j4', title: 'The pacifier question, answered gently', cat: 'Feeding', date: 'Apr 12, 2026', read: '6 min', tint: TINTS.blush},
  {id: 'j5', title: 'Postpartum, on your terms', cat: 'Mama', date: 'Apr 02, 2026', read: '7 min', tint: TINTS.cream},
  {id: 'j6', title: 'What to pack in your hospital bag', cat: 'Care', date: 'Mar 21, 2026', read: '4 min', tint: TINTS.mint},
];

export function formatPrice(cents: number): string {
  return 'Rs. ' + Math.round(cents).toLocaleString('en-LK');
}
