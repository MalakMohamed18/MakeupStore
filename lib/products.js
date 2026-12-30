/* ============================================================
   المنتجات — بتتولّد بشكل ثابت (seeded) من lib/categories.js
   نفس البذرة كل مرة، فالمنتجات والدرجات والأسعار ما بتتغيرش.
   الأسماء والأوصاف مكتوبة بإيد، مش مولّدة.
   ============================================================ */
import { CATEGORIES, categoryBySlug } from './categories';
import { TONES } from './tones';
import { SHADE_POOLS } from './shades';

const BASE_CATS = { foundation: 1, concealer: 1, powder: 1 };

const DEPTH_NAME = { laban: 'لبن', qishda: 'قشطة', asali: 'عسلي', nuhasi: 'نحاسي', qamari: 'قمري', smera: 'سمرة' };
const UNDER_NAME = { warm: 'دافي', cool: 'بارد' };

const BESTSELLER_SLUGS = [
  'lipstick-1', 'foundation-1', 'blush-1', 'mascara-1',
  'highlighter-1', 'eyeshadow-1', 'concealer-1', 'gloss-3',
];

const NOTES = {
  'lipstick-1': 'أكتر درجة بتتطلب من إسكندرية، والدرجة اللي بنبدأ بيها أي حد جديد.',
  'foundation-1': 'الدرجة اللي بنقيس عليها كل حاجة تانية.',
  'blush-1': 'بيبان كأنه من جوه الوش مش محطوط فوقه.',
  'mascara-1': 'أول منتج عملناه، ولسه بنعمله بنفس الفرشاة.',
};

/* ---- عشوائية ثابتة ---- */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a) {
  return function () {
    a += 0x6d2b79f5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---- لون ---- */
function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function rgbToHex(r, g, b) {
  const f = (v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0');
  return '#' + f(r) + f(g) + f(b);
}

function mix(a, b, t) {
  const A = hexToRgb(a);
  const B = hexToRgb(b);
  return rgbToHex(A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t);
}

/* ---- درجات الأساس: بتتبني من الست بشرة نفسها ---- */
function baseSlots(count) {
  const warm = TONES.map((t) => ({ t, u: 'warm' }));
  const cool = TONES.map((t) => ({ t, u: 'cool' }));
  const all = warm.concat(cool);
  if (count >= 12) return all;
  if (count === 10) return warm.concat(cool.slice(0, 4));
  if (count === 8) return warm.concat([cool[0], cool[3]]);
  if (count === 6) return warm;
  return [warm[0], warm[2], warm[3], warm[5]];
}

function buildBaseShades(cat, idx, count) {
  const lift = cat.slug === 'concealer' ? 0.2 : cat.slug === 'powder' ? 0.34 : 0;
  return baseSlots(count).map(({ t, u }, i) => {
    let hex = mix(t.skin, u === 'warm' ? '#EFC078' : '#E091A0', u === 'warm' ? 0.17 : 0.14);
    if (lift) hex = mix(hex, '#FFF6EC', lift);
    return {
      id: cat.slug + '-' + (idx + 1) + '-' + t.id + '-' + u,
      name: DEPTH_NAME[t.id] + ' ' + UNDER_NAME[u],
      hex,
      tone: t.id,
      undertone: u,
      code: String(i + 1).padStart(2, '0'),
    };
  });
}

/* ---- درجات باقي الأقسام: من البولات، مع تدوير عشان كل منتج يختلف ---- */
function buildPoolShades(cat, idx, count) {
  const pool = SHADE_POOLS[cat.slug];
  const n = pool.names.length;
  const start = (idx * 2) % n;
  const lift = (idx % 3) * 0.05;
  const out = [];
  for (let k = 0; k < count; k++) {
    const j = (start + k) % n;
    let hex = pool.hexes[j];
    if (lift) hex = mix(hex, '#FFFFFF', lift);
    out.push({
      id: cat.slug + '-' + (idx + 1) + '-s' + (k + 1),
      name: pool.names[j],
      hex,
      tone: null,
      undertone: null,
      code: String(k + 1).padStart(2, '0'),
    });
  }
  return out;
}

function buildProduct(cat, item, idx) {
  const [name, desc, price, shadeCount] = item;
  const slug = cat.slug + '-' + (idx + 1);
  const rnd = mulberry32(hash(slug));
  const shades = BASE_CATS[cat.slug] ? buildBaseShades(cat, idx, shadeCount) : buildPoolShades(cat, idx, shadeCount);
  const rating = 4.2 + Math.round(rnd() * 7) / 10;
  const reviews = 18 + Math.floor(rnd() * 240);
  const badge = BESTSELLER_SLUGS.indexOf(slug) > -1 ? 'bestseller' : idx === 5 ? 'new' : null;
  return {
    id: slug,
    slug,
    name,
    desc,
    note: NOTES[slug] || null,
    price,
    rating: Math.round(rating * 10) / 10,
    reviews,
    category: cat.slug,
    categoryName: cat.name,
    variantLabel: cat.variant,
    tint: cat.tint,
    shades,
    size: cat.size,
    wear: cat.wear,
    ingredients: cat.ingredients,
    how: cat.how,
    base: !!BASE_CATS[cat.slug],
    badge,
  };
}

export const PRODUCTS = CATEGORIES.reduce((acc, cat) => {
  cat.items.forEach((item, idx) => acc.push(buildProduct(cat, item, idx)));
  return acc;
}, []);

const BY_SLUG = {};
PRODUCTS.forEach((p) => {
  BY_SLUG[p.slug] = p;
});

export function productBySlug(slug) {
  return BY_SLUG[slug] || null;
}

export function productsByCategory(slug) {
  return PRODUCTS.filter((p) => p.category === slug);
}

export function bestsellers() {
  return BESTSELLER_SLUGS.map((s) => BY_SLUG[s]).filter(Boolean);
}

export function newArrivals() {
  return PRODUCTS.filter((p) => p.badge === 'new').slice(0, 4);
}

export function relatedProducts(product, limit) {
  const same = PRODUCTS.filter((p) => p.category === product.category && p.slug !== product.slug);
  return same.slice(0, limit || 4);
}

export function categoryCounts() {
  const out = {};
  PRODUCTS.forEach((p) => {
    out[p.category] = (out[p.category] || 0) + 1;
  });
  return out;
}

/* بيانات مختصرة للكروت — بتتبعت للكلاينت بدل المنتج كامل */
export function toCard(p) {
  return {
    slug: p.slug,
    name: p.name,
    price: p.price,
    category: p.category,
    categoryName: p.categoryName,
    rating: p.rating,
    reviews: p.reviews,
    badge: p.badge,
    swatches: p.shades.slice(0, 3).map((s) => s.hex),
    shadeCount: p.shades.length,
    firstShade: p.shades[0] ? p.shades[0].hex : p.tint,
    variantLabel: p.variantLabel,
    search: (p.name + ' ' + p.categoryName + ' ' + p.desc + ' ' + p.shades.map((s) => s.name).join(' ')).toLowerCase(),
  };
}

export const CARD_PRODUCTS = PRODUCTS.map(toCard);

/* بيانات دليل الدرجات: الأساس والكونسيلر بس */
export function shadeFinderData() {
  return PRODUCTS.filter((p) => p.category === 'foundation' || p.category === 'concealer').map((p) => ({
    slug: p.slug,
    name: p.name,
    price: p.price,
    category: p.category,
    categoryName: p.categoryName,
    desc: p.desc,
    shades: p.shades,
  }));
}

export { categoryBySlug };
