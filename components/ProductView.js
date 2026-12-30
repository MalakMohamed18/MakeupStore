'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import ProductShot from './ProductShot';
import ProductCard from './ProductCard';
import { TONES } from '@/lib/tones';
import { skinImage } from '@/lib/imagery';
import { ar, money, ratingText } from '@/lib/format';
import { useTone } from './ToneProvider';
import { useCart } from './CartProvider';

export default function ProductView({ product, related, initialShade }) {
  const { tone } = useTone();
  const { add } = useCart();
  const [shadeId, setShadeId] = useState(() => {
    if (initialShade && product.shades.some((s) => s.id === initialShade)) return initialShade;
    const match = product.shades.find((s) => s.tone === tone);
    return match ? match.id : product.shades[0].id;
  });
  const [qty, setQty] = useState(1);

  const shade = useMemo(() => product.shades.find((s) => s.id === shadeId) || product.shades[0], [product, shadeId]);

  return (
    <>
      <div className="wrap pdp">
        <div className="crumbs">
          <Link href="/">الرئيسية</Link>
          <span>/</span>
          <Link href="/shop">المتجر</Link>
          <span>/</span>
          <Link href={'/category/' + product.category}>{product.categoryName}</Link>
          <span>/</span>
          <span>{product.name}</span>
        </div>

        <div className="pdp-grid">
          <div className="pdp-art" style={{ '--c': shade.hex }}>
            <ProductShot
              category={product.category}
              slug={product.slug}
              alt={product.name + ' بدرجة ' + shade.name}
              priority
            />
            <span className="pdp-art-tag">
              <i style={{ background: shade.hex }} />
              {shade.name} · {product.variantLabel} {ar(product.shades.length)}
            </span>
          </div>

          <div className="pdp-info">
            <span className="kicker">{product.categoryName}</span>
            <h1>{product.name}</h1>
            <p className="pdp-desc">{product.desc}</p>
            {product.note ? <p className="pdp-note">{product.note}</p> : null}

            <div className="pdp-price">
              <b>{money(product.price)}</b>
              <span>
                ★ {ratingText(product.rating)} · {ar(product.reviews)} تقييم
              </span>
            </div>

            <div className="shade-head">
              <h2>اختاري {product.variantLabel}</h2>
              <b>
                {shade.name} {shade.tone ? '· على بشرتك ' + toneNameOf(tone) : ''}
              </b>
            </div>
            <div className="shade-picker">
              {product.shades.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="sw-btn"
                  style={{ '--c': s.hex }}
                  data-on={s.id === shade.id ? '1' : '0'}
                  onClick={() => setShadeId(s.id)}
                  title={s.name}
                  aria-label={s.name}
                  aria-pressed={s.id === shade.id}
                />
              ))}
            </div>

            <div className="six">
              <div className="six-t">
                <span>نفس الدرجة على الست بشرات</span>
                <span>{shade.name}</span>
              </div>
              <div className="six-row">
                {TONES.map((t) => (
                  <div className="face" key={t.id} data-active={tone === t.id ? '1' : '0'}>
                    <span
                      className="face-c"
                      style={{ '--s': t.skin, '--c': shade.hex, '--skinimg': 'url(' + skinImage(t.id) + ')' }}
                    />
                    <span>{t.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pdp-actions">
              <div className="qty" style={{ padding: '0 4px' }}>
                <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="أقل">
                  −
                </button>
                <span>{ar(qty)}</span>
                <button type="button" onClick={() => setQty(Math.min(9, qty + 1))} aria-label="أكتر">
                  +
                </button>
              </div>
              <button type="button" className="btn btn-solid" onClick={() => add(product, shade, qty)}>
                حطيه في السلة — {money(product.price * qty)}
              </button>
            </div>

            <div className="pdp-meta">
              <details open>
                <summary>المكونات</summary>
                <p>{product.ingredients}</p>
              </details>
              <details>
                <summary>طريقة الاستخدام</summary>
                <p>{product.how}</p>
              </details>
              <details>
                <summary>الحجم والثبات</summary>
                <p>
                  {product.size}
                  {product.wear && product.wear !== '—' ? ' · ثبات لحد ' + product.wear : ''}
                </p>
              </details>
              <details>
                <summary>الشحن والاسترجاع</summary>
                <p>
                  الشحن داخل مصر {money(60)}، ومجاني فوق {money(900)}. الاسترجاع خلال ١٤ يوم لو العلبة مقفولة.
                </p>
              </details>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="sec">
          <div className="wrap">
            <div className="sec-head">
              <div className="eyebrow">
                <span className="num">زيها</span>
                <span className="rule" />
                <span>من نفس القسم</span>
              </div>
              <h2>حاجات تكمّل بعض.</h2>
            </div>
            <div className="pgrid">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
}

function toneNameOf(id) {
  const t = TONES.find((x) => x.id === id);
  return t ? t.name : '';
}
