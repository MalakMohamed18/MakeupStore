'use client';
/* السلة: حالة + تخزين في المتصفح، عشان تفضل بعد إعادة التحميل */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND } from '@/lib/brand';

const CartCtx = createContext(null);
const KEY = 'kahl:cart';

export function useCart() {
  return useContext(CartCtx);
}

export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem(KEY);
    } catch (e) {
      saved = null;
    }
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setItems(parsed.filter((i) => i && i.slug && i.qty > 0));
      } catch (e) {
        /* بيانات قديمة بايظة — بنبدأ من الأول */
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch (e) {
      /* التخزين مش متاح */
    }
  }, [items, ready]);

  const showToast = useCallback((msg) => {
    setToast(msg);
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const add = useCallback((product, shade, qty) => {
    const n = qty || 1;
    const key = product.slug + '|' + shade.id;
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, qty: Math.min(99, i.qty + n) } : i));
      return prev.concat([
        {
          key,
          slug: product.slug,
          name: product.name,
          categoryName: product.categoryName,
          category: product.category,
          shadeId: shade.id,
          shadeName: shade.name,
          hex: shade.hex,
          price: product.price,
          qty: n,
        },
      ]);
    });
    showToast('تمت الإضافة للسلة — ' + shade.name);
  }, [showToast]);

  const inc = useCallback((key) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.min(99, i.qty + 1) } : i)));
  }, []);

  const dec = useCallback((key) => {
    setItems((prev) => prev.map((i) => (i.key === key ? { ...i, qty: Math.max(0, i.qty - 1) } : i)).filter((i) => i.qty > 0));
  }, []);

  const remove = useCallback((key) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = useMemo(() => items.reduce((a, i) => a + i.qty, 0), [items]);
  const subtotal = useMemo(() => items.reduce((a, i) => a + i.price * i.qty, 0), [items]);
  const shipping = subtotal === 0 || subtotal >= BRAND.freeShippingOver ? 0 : BRAND.shipping;
  const total = subtotal + shipping;

  const value = { items, ready, count, subtotal, shipping, total, add, inc, dec, remove, clear, open, setOpen, toast, showToast };
  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}
