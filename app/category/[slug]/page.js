import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import ShadeRail from '@/components/ShadeRail';
import Reveal from '@/components/Reveal';
import { CATEGORIES, categoryBySlug } from '@/lib/categories';
import { productsByCategory, toCard } from '@/lib/products';
import { ar } from '@/lib/format';

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }) {
  const cat = categoryBySlug(params.slug);
  if (!cat) return { title: 'قسم مش موجود' };
  return { title: cat.name, description: cat.blurb };
}

export default function CategoryPage({ params }) {
  const cat = categoryBySlug(params.slug);
  if (!cat) notFound();
  const items = productsByCategory(cat.slug);
  const cards = items.map(toCard);
  const others = CATEGORIES.filter((c) => c.group === cat.group && c.slug !== cat.slug);

  return (
    <>
      <div className="wrap shop-head">
        <div className="crumbs">
          <Link href="/">الرئيسية</Link>
          <span>/</span>
          <Link href="/shop">المتجر</Link>
          <span>/</span>
          <span>{cat.name}</span>
        </div>
        <div className="eyebrow">
          <span className="num">{cat.latin}</span>
          <span className="rule" />
          <span>{ar(items.length)} منتجات</span>
        </div>
        <h1>{cat.name}</h1>
        <p className="body">{cat.blurb}</p>
      </div>

      <div className="wrap">
        <div className="pgrid stagger" style={{ marginTop: 22 }}>
          {cards.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </div>

      {items[0] ? (
        <section className="sec">
          <div className="wrap">
            <Reveal className="sec-head">
              <div className="eyebrow">
                <span className="num">درجات</span>
                <span className="rule" />
                <span>{items[0].name}</span>
              </div>
              <h2>الدرجة على ست بشرات.</h2>
              <p className="body">
                دي درجات {items[0].name} — نفس اللي هتلاقيها جوه صفحته. اسحبي بالعرض وشوفي كل واحدة على كل بشرة.
              </p>
            </Reveal>
          </div>
          <ShadeRail shades={items[0].shades} />
        </section>
      ) : null}

      <section className="sec">
        <div className="wrap">
          <div className="cat-group-t">
            <span className="rule-sm" />
            <span>من نفس المجموعة</span>
          </div>
          <div className="cgrid">
            {others.map((c) => (
              <Link className="cat" key={c.slug} href={'/category/' + c.slug} style={{ '--ct': c.tint }}>
                <span className="cat-name">{c.name}</span>
                <span className="cat-latin">{c.latin}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
