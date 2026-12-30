'use client';
import { useMemo, useState } from 'react';
import ProductCard from './ProductCard';
import { ar } from '@/lib/format';

const SORTS = [
  { id: 'pick', label: 'المختار' },
  { id: 'cheap', label: 'الأرخص الأول' },
  { id: 'pricey', label: 'الأغلى الأول' },
  { id: 'rated', label: 'الأعلى تقييماً' },
];

export default function ShopView({ products, categories, initialCat }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState(initialCat || 'all');
  const [sort, setSort] = useState('pick');

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let out = products.filter((p) => (cat === 'all' ? true : p.category === cat));
    if (term) out = out.filter((p) => p.search.indexOf(term) > -1);
    if (sort === 'cheap') out = out.slice().sort((a, b) => a.price - b.price);
    if (sort === 'pricey') out = out.slice().sort((a, b) => b.price - a.price);
    if (sort === 'rated') out = out.slice().sort((a, b) => b.rating - a.rating);
    return out;
  }, [products, q, cat, sort]);

  return (
    <>
      <div className="toolbar">
        <div className="search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m16.5 16.5 4 4" />
          </svg>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="دوّري على منتج أو درجة… زي طوبي أو ماسكارا"
            aria-label="بحث"
          />
        </div>
        <div className="filters">
          <button type="button" className="fchip" data-on={cat === 'all' ? '1' : '0'} onClick={() => setCat('all')}>
            الكل
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className="fchip"
              data-on={cat === c.slug ? '1' : '0'}
              onClick={() => setCat(c.slug)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="sortbar">
          <span>{ar(list.length)} منتج</span>
          <label>
            <span className="sr">ترتيب</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="empty">مفيش حاجة بالاسم ده. جرّبي كلمة تانية أو شيلي الفلتر.</p>
      ) : (
        <div className="pgrid stagger">
          {list.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </>
  );
}
