import ShopView from '@/components/ShopView';
import { CARD_PRODUCTS } from '@/lib/products';
import { CATEGORIES } from '@/lib/categories';
import { ar } from '@/lib/format';

export const metadata = {
  title: 'المتجر',
  description: 'كل منتجات كحل، بفلترة حسب القسم وبحث بالاسم أو بالدرجة.',
};

export default function ShopPage({ searchParams }) {
  const cat = searchParams && searchParams.cat ? String(searchParams.cat) : 'all';
  return (
    <>
      <div className="wrap shop-head">
        <div className="eyebrow">
          <span className="num">المتجر</span>
          <span className="rule" />
          <span>{ar(CARD_PRODUCTS.length)} منتج</span>
        </div>
        <h1>كل حاجة، في مكان واحد.</h1>
        <p className="body">
          ابحثي بالاسم، أو بدرجة زي «طوبي»، أو نزّلي بالقسم. كل منتج بدرجاته الكاملة جوه صفحته.
        </p>
      </div>
      <div className="wrap">
        <ShopView
          products={CARD_PRODUCTS}
          categories={CATEGORIES.map((c) => ({ slug: c.slug, name: c.name }))}
          initialCat={cat}
        />
      </div>
      <div style={{ height: 60 }} />
    </>
  );
}
