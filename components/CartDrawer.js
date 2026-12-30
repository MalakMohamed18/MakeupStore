'use client';
import Link from 'next/link';
import { useCart } from './CartProvider';
import ProductArt from './ProductArt';
import { shapeFor } from './ProductCard';
import { money, ar } from '@/lib/format';

export default function CartDrawer() {
  const { open, setOpen, items, subtotal, shipping, total, inc, dec, remove, count } = useCart();

  return (
    <>
      <div className="scrim" data-on={open ? '1' : '0'} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside className="drawer" data-on={open ? '1' : '0'} aria-hidden={!open} aria-label="السلة">
        <div className="drawer-head">
          <h2>السلة ({ar(count)})</h2>
          <button type="button" className="drawer-close" onClick={() => setOpen(false)} aria-label="إغلاق">
            ×
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <p className="small" style={{ padding: '20px 0' }}>
              السلة فاضية. ابدئي من درجة بشرتك وشوفي اللي يناسبك.
            </p>
          ) : (
            items.map((i) => (
              <div className="dline" key={i.key}>
                <span className="dline-art" style={{ '--c': i.hex }}>
                  <ProductArt shape={shapeFor(i.category)} color={i.hex} />
                </span>
                <div>
                  <h3>{i.name}</h3>
                  <p>
                    {i.categoryName} · {i.shadeName}
                  </p>
                  <div className="qty" style={{ marginTop: 5 }}>
                    <button type="button" onClick={() => dec(i.key)} aria-label="أقل">
                      −
                    </button>
                    <span>{ar(i.qty)}</span>
                    <button type="button" onClick={() => inc(i.key)} aria-label="أكتر">
                      +
                    </button>
                  </div>
                </div>
                <div style={{ textAlign: 'end' }}>
                  <b>{money(i.price * i.qty)}</b>
                  <button type="button" className="remove" onClick={() => remove(i.key)} style={{ display: 'block', marginTop: 6 }}>
                    شيل
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="drawer-foot">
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
          <Link href="/cart" className="btn btn-solid btn-wide" style={{ marginTop: 12 }} onClick={() => setOpen(false)}>
            كمل في صفحة السلة
          </Link>
        </div>
      </aside>
    </>
  );
}
