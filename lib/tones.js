/* ============================================================
   الست درجات بشرة + باليتة كل درجة
   كل درجة بتغيّر تسع قيم لون + وزن الخط.
   نفس الأرقام مستخدمة في app/globals.css تحت [data-tone="..."]
   عشان أول رسم للصفحة يطلع بالدرجة المحفوظة قبل ما الجافاسكريبت يشتغل.
   ============================================================ */
export const TONES = [
  { id: 'laban', name: 'لبن', skin: '#F0D3C0', w: 800,
    pal: { bg: '#F1EAE4', bg2: '#E9DFD6', ink: '#17110E', ink2: 'rgba(23,17,14,.64)', line: 'rgba(23,17,14,.15)', accent: '#A8324B', accent2: '#C97B6B', glow: '#E4C8BC' } },
  { id: 'qishda', name: 'قشطة', skin: '#E3BE9B', w: 800,
    pal: { bg: '#F5E7D6', bg2: '#EEDBC6', ink: '#241609', ink2: 'rgba(36,22,9,.64)', line: 'rgba(36,22,9,.15)', accent: '#B4501F', accent2: '#D08A4E', glow: '#EFCBA8' } },
  { id: 'asali', name: 'عسلي', skin: '#C99A6A', w: 700,
    pal: { bg: '#E0BC8E', bg2: '#D6AE7C', ink: '#23120A', ink2: 'rgba(35,18,10,.68)', line: 'rgba(35,18,10,.20)', accent: '#8C2F22', accent2: '#B85B33', glow: '#EFD3A8' } },
  { id: 'nuhasi', name: 'نحاسي', skin: '#9C5A38', w: 400,
    pal: { bg: '#8E4E32', bg2: '#7C4129', ink: '#FAE6D4', ink2: 'rgba(250,230,212,.74)', line: 'rgba(250,230,212,.22)', accent: '#FFC08A', accent2: '#E8895A', glow: '#D98A5C' } },
  { id: 'qamari', name: 'قمري', skin: '#6B4130', w: 300,
    pal: { bg: '#35211A', bg2: '#2B1A14', ink: '#F6E3D2', ink2: 'rgba(246,227,210,.72)', line: 'rgba(246,227,210,.17)', accent: '#E8A87A', accent2: '#C9714A', glow: '#8A4B31' } },
  { id: 'smera', name: 'سمرة', skin: '#4A2C22', w: 300,
    pal: { bg: '#150F0D', bg2: '#0E0908', ink: '#F7E8DB', ink2: 'rgba(247,232,219,.68)', line: 'rgba(247,232,219,.15)', accent: '#D98E5F', accent2: '#A85C3B', glow: '#6B3A25' } },
];

export const DEFAULT_TONE = 'qamari';

export const TONE_IDS = TONES.map((t) => t.id);

export function toneById(id) {
  return TONES.find((t) => t.id === id) || TONES[4];
}

export const PALETTE_KEYS = ['bg', 'bg2', 'ink', 'ink2', 'line', 'accent', 'accent2', 'glow', 'skin'];

export function paletteOf(id) {
  const t = toneById(id);
  return { ...t.pal, skin: t.skin, w: t.w };
}

export function cssVarsOf(id) {
  const p = paletteOf(id);
  const out = {};
  for (const k of PALETTE_KEYS) out['--' + k] = p[k];
  out['--w'] = String(p.w);
  return out;
}

/* ---- أدوات لون للمورف بين الدرجات ---- */
export function hexToRgb(hex) {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function parseColor(str) {
  if (str.startsWith('#')) return hexToRgb(str).concat([1]);
  const m = str.match(/rgba?\(([^)]+)\)/);
  if (!m) return [0, 0, 0, 1];
  const p = m[1].split(',').map((n) => parseFloat(n));
  return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1];
}

export function rgbToCss(c) {
  return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + Math.round(c[3] * 100) / 100 + ')';
}

export function lerpPalette(a, b, p) {
  const out = {};
  for (const k of PALETTE_KEYS) {
    const A = parseColor(a[k]);
    const B = parseColor(b[k]);
    out[k] = rgbToCss([
      A[0] + (B[0] - A[0]) * p,
      A[1] + (B[1] - A[1]) * p,
      A[2] + (B[2] - A[2]) * p,
      A[3] + (B[3] - A[3]) * p,
    ]);
  }
  out.w = String(Math.round(a.w + (b.w - a.w) * p));
  return out;
}

export function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
