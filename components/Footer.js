import Link from 'next/link';
import { BRAND } from '@/lib/brand';
import { CATEGORIES } from '@/lib/categories';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-top">
          <div>
            <div className="foot-brand">{BRAND.name}</div>
            <p className="small" style={{ marginTop: 8, maxWidth: '28ch' }}>
              {BRAND.tagline}
            </p>
          </div>
          <div className="foot-cols">
            <div className="foot-col">
              <h4>المتجر</h4>
              <Link href="/shop">كل المنتجات</Link>
              <Link href="/shade-finder">دليل الدرجات</Link>
              <Link href="/cart">السلة</Link>
            </div>
            <div className="foot-col">
              <h4>أقسام</h4>
              {CATEGORIES.slice(0, 4).map((c) => (
                <Link key={c.slug} href={'/category/' + c.slug}>
                  {c.name}
                </Link>
              ))}
            </div>
            <div className="foot-col">
              <h4>كلمينا</h4>
              <a href={'mailto:' + BRAND.email}>{BRAND.email}</a>
              <p>{BRAND.city}، مصر</p>
              <Link href="/story">حكاية البراند</Link>
            </div>
          </div>
        </div>
        <div className="foot-in">
          <span>
            {BRAND.name} — {BRAND.city}
          </span>
          <span>درجات على ست بشرات</span>
          <span>{BRAND.year}</span>
        </div>
      </div>
    </footer>
  );
}
