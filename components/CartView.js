'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from './CartProvider';
import ProductArt from './ProductArt';
import { shapeFor } from './ProductCard';
import { ar, money } from '@/lib/format';
import { BRAND } from '@/lib/brand';

export default function CartView() {
  const { items, subtotal, shipping, total, inc, dec, remove, clear, count, ready } = useCart();
  const [note, setNote] = useState('');

  if (!ready) {
    return (
      <div className="wrap cart-page">
        <h1>السلة</h1>
        <p className="small">لحظة…</p>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="wrap cart-page">
        <h1>السلة</h1>
        <div className="cart-empty">
          <p>السلة فاضية دلوقتي.</p>
          <Link href="/shop" className="btn btn-solid">
            ابدئي من المتجر
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wrap cart-page">
      <h1>السلة</h1>
      <p className="small" style={{ marginBottom: 20 }}>
        {ar(count)} قطعة. السلة محفوظة على الجهاز، هتفضل زي ما هي لو عملتي ريفريش.
      </p>

      <div className="cart-wrap">
        <div>
          <div className="cart-lines">
            {items.map((i) => (
              <div className="cline" key={i.key}>
                <span className="cline-art" style={{ '--c': i.hex }}>
                  <ProductArt shape={shapeFor(i.category)} color={i.hex} />
                </span>
                <div className="cline-body">
                  <h3>{i.name}</h3>
                  <p>
                    <i style={{ background: i.hex }} />
                    {i.shadeName} · {i.categoryName}
                  </p>
                  <div className="qty">
                    <button type="button" onClick={() => dec(i.key)} aria-label="أقل">
                      −
                    </button>
                    <span>{ar(i.qty)}</span>
                    <button type="button" onClick={() => inc(i.key)} aria-label="أكتر">
                      +
                    </button>
                  </div>
                </div>
                <div className="cline-side">
                  <b>{money(i.price * i.qty)}</b>
                  <button type="button" className="remove" onClick={() => remove(i.key)}>
                    شيل
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button type="button" className="btn btn-sm" style={{ marginTop: 14 }} onClick={clear}>
            فضّي السلة
          </button>
        </div>

        <aside className="summary">
          <div className="sum-row">
            <span>المجموع</span>
            <b>{money(subtotal)}</b>
          </div>
          <div className="sum-row">
            <span>الشحن</span>
            <b>{shipping === 0 ? 'مجاني' : money(shipping)}</b>
          </div>
          <div className="sum-total">
            <span>الإجمالي</span>
            <b>{money(total)}</b>
          </div>
          <button
            type="button"
            className="btn btn-solid btn-wide"
            style={{ marginTop: 14 }}
            onClick={() => setNote('الدفع مش متوصل بأي حاجة في النسخة دي — ده تصميم، مفيش فلوس بتتحرك.')}
          >
            كمل للدفع
          </button>
          <p className="cart-note" role="status">
            {note ||
              'الشحن ' + money(BRAND.shipping) + '، ومجاني فوق ' + money(BRAND.freeShippingOver) + '. الدفع في النسخة دي شكلي.'}
          </p>
        </aside>
      </div>
    </div>
  );
}
