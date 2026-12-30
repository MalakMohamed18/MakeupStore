/* أرقام عربية شرقية وتنسيقات صغيرة */
export const AR_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

export function ar(n) {
  return String(n).replace(/\d/g, (d) => AR_DIGITS[Number(d)]);
}

export function money(n) {
  return ar(n) + ' ج.م';
}

export function clockFor(p) {
  const mins = 4 + Math.round(34 * Math.max(0, Math.min(1, p)));
  const h = 7 + Math.floor(mins / 60);
  const m = mins % 60;
  return ar(h) + ':' + (m < 10 ? '٠' + ar(m) : ar(m));
}

export function pad2(n) {
  return n < 10 ? '٠' + ar(n) : ar(n);
}

export function ratingText(r) {
  return ar(r.toFixed(1));
}
