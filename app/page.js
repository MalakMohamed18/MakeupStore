import Link from 'next/link';
import Reveal from '@/components/Reveal';
import HeroChip from '@/components/HeroChip';
import ShadeRail from '@/components/ShadeRail';
import ProductCard from '@/components/ProductCard';
import SceneArt from '@/components/SceneArt';
import Newsletter from '@/components/Newsletter';
import { BRAND } from '@/lib/brand';
import { CATEGORIES, GROUPS } from '@/lib/categories';
import { bestsellers, categoryCounts, productBySlug, toCard } from '@/lib/products';
import { ar } from '@/lib/format';

export default function Home() {
  const foundation = productBySlug('foundation-1');
  const best = bestsellers().slice(0, 4).map(toCard);
  const counts = categoryCounts();
  const catByGroup = GROUPS.map((g) => ({ ...g, list: CATEGORIES.filter((c) => c.group === g.id) }));

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="eyebrow">
            <span className="num">٠١</span>
            <span className="rule" />
            <span>٧:٠٤ الصبح</span>
          </div>

          <div className="hero-mid">
            <h1 className="wordmark">{BRAND.name}</h1>
            <p className="lead">
              الصفحة دي مش كتالوج. الصفحة دي بتبدأ من وشك، ومن درجتك انتي. {ar(18)} قسم ميكاب، كل درجة فيهم معروضة
              على ست بشرات.
            </p>
            <div className="hero-cta">
              <Link href="/shop" className="btn btn-solid">
                اتفرجي على الكل
              </Link>
              <Link href="/shade-finder" className="btn">
                دليل الدرجات
              </Link>
            </div>
            <HeroChip />
          </div>

          <div className="scrollhint">
            <span>انزلي</span>
            <svg width="12" height="26" viewBox="0 0 12 26" fill="none" aria-hidden="true">
              <path d="M6 1v22M1.5 18.5 6 23l4.5-4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </section>

      <section className="sec" id="shades">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow">
              <span className="num">٠٢</span>
              <span className="rule" />
              <span>٧:١٢ الأساس</span>
            </div>
            <h2>الأساس مش لازم يبان.</h2>
            <p className="body">
              كل درجة عندنا متصوّرة على ست بشرات مختلفة. نفس اللون بالظبط — وبيبان غير كده على كل واحدة. الدرجة اللي
              بتشوفيها هنا هي نفسها اللي هتلاقيها في صفحة الأساس.
            </p>
          </Reveal>
        </div>
        <ShadeRail shades={foundation.shades} />
        <div className="wrap rail-hint">
          <span className="rule-sm" />
          <span>اسحبي بالعرض — كل شريط ست بشرات: لبن، قشطة، عسلي، نحاسي، قمري، سمرة</span>
        </div>
      </section>

      <section className="sec" id="bestsellers">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow">
              <span className="num">٠٣</span>
              <span className="rule" />
              <span>٧:٢٠ المنتجات</span>
            </div>
            <h2>اللي بتحطيه، بتحطيه على وشك انتي.</h2>
            <p className="body">
              الأكثر مبيعاً عندنا في إسكندرية. كل منتج بدرجاته، وكل درجة معروضة على الست بشرات قبل ما تشتريها.
            </p>
          </Reveal>
          <div className="pgrid stagger">
            {best.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
          <div style={{ marginTop: 20 }}>
            <Link href="/shop" className="btn btn-sm">
              كل الـ{ar(108)} منتج
            </Link>
          </div>
        </div>
      </section>

      <section className="sec" id="categories">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow">
              <span className="num">٠٤</span>
              <span className="rule" />
              <span>٧:٢٦ الأقسام</span>
            </div>
            <h2>من الأساس للآخر رشة.</h2>
            <p className="body">
              تمنتاشر قسم، من الفاونديشن لإزالة الميكاب. كل قسم فيه ست منتجات على الأقل، وكل منتج له درجاته.
            </p>
          </Reveal>

          {catByGroup.map((g) => (
            <div className="cat-group" key={g.id}>
              <div className="cat-group-t">
                <span className="rule-sm" />
                <span>{g.name}</span>
              </div>
              <div className="cgrid">
                {g.list.map((c) => (
                  <Link className="cat" key={c.slug} href={'/category/' + c.slug} style={{ '--ct': c.tint }}>
                    <span className="cat-name">{c.name}</span>
                    <span className="cat-latin">{c.latin}</span>
                    <span className="cat-n">{ar(counts[c.slug] || 0)} منتجات</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="story">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow">
              <span className="num">٠٥</span>
              <span className="rule" />
              <span>٧:٣٠ الحكاية</span>
            </div>
            <h2>مش ستوديو أبيض فاضي.</h2>
            <p className="body">
              الصور عندنا من سطح بيت في بحري، ومن الشارع، ومن نور الصبح الحقيقي. والأسماء من حاجاتنا: شاي بلبن، طوبي،
              طمي، كركديه.
            </p>
          </Reveal>

          <Reveal>
            <SceneArt />
          </Reveal>

          <Reveal className="names" style={{ marginTop: 26 }}>
            <p className="small">أسماء الدرجات من كلامنا:</p>
            <ul className="name-list">
              {['شاي بلبن', 'لبن محروق', 'عسل نار', 'ترابي', 'طوبي', 'طمي', 'شفق', 'كركديه', 'ورد النيل', 'دهب الغروب'].map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
            <div style={{ marginTop: 18 }}>
              <Link href="/story" className="btn btn-sm">
                اقراي الحكاية كلها
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="sec" id="join">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow">
              <span className="num">٠٦</span>
              <span className="rule" />
              <span>٧:٣٨ خرجتي</span>
            </div>
            <h2>خرجتي.</h2>
            <p className="body">لو حبيتي تعرفي أول ما الدرجات الجديدة تنزل، سيبيلنا إيميلك.</p>
          </Reveal>
          <Newsletter />
          <div className="out-mark" aria-hidden="true">
            {BRAND.name}
          </div>
        </div>
      </section>
    </>
  );
}
