/* ============================================================
   صور المنتجات
   كل صورة استوديو حقيقية، متولّدة، ومقطوعة على خلفية شفافة،
   عشان تشتغل على الخلفية الفاتحة والغامقة من غير مربع أبيض.
   كل قسم له صورة واحدة، وكل منتج جواه بياخد زاوية عرض مختلفة
   (مقاسة/معكوسة) عشان شبكة المنتجات ما تبانش صورة واحدة مكررة.
   ============================================================ */

export const IMAGE_SIZE = 720;

const SHOTS = new Set([
  'foundation', 'concealer', 'powder', 'primer', 'mascara', 'eyeliner',
  'eyeshadow', 'brows', 'blush', 'bronzer', 'contour', 'highlighter',
  'lipstick', 'gloss', 'lipliner', 'setting-spray', 'brushes', 'makeup-remover',
]);

export function productImage(category) {
  const slug = SHOTS.has(category) ? category : 'foundation';
  return '/images/products/' + slug + '.webp';
}

/* أربع زوايا عرض للصورة الواحدة، عشان شبكة المنتجات ما تبانش نسخة مكررة:
   ٠ = زي ما هي، ١ = معكوسة، ٢ = مكبّرة، ٣ = معكوسة ومكبّرة أكتر */
export function shotVariant(slug) {
  const m = /-(\d+)$/.exec(slug || '');
  const n = m ? parseInt(m[1], 10) : 1;
  return (n - 1) % 4;
}

export function skinImage(toneId) {
  return '/images/skin/' + toneId + '.webp';
}
