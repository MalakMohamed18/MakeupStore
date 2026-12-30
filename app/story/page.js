import Link from 'next/link';
import SceneArt from '@/components/SceneArt';
import Reveal from '@/components/Reveal';
import { BRAND } from '@/lib/brand';
import { CATEGORIES } from '@/lib/categories';
import { ar } from '@/lib/format';

export const metadata = {
  title: 'الحكاية',
  description: 'كحل: براند ميكاب من إسكندرية، بأسماء درجات من كلامنا، وكل درجة على ست بشرات.',
};

export default function StoryPage() {
  return (
    <>
      <div className="wrap shop-head">
        <div className="eyebrow">
          <span className="num">الحكاية</span>
          <span className="rule" />
          <span>{BRAND.city}</span>
        </div>
        <h1>بدأنا من حاجة ناقصة.</h1>
        <p className="body">
          مفيش براند ميكاب في مصر بيوريكي اللون على بشرتك انتي. كل حاجة على موديل واحد، فاتح، في ستوديو أبيض. وإحنا
          كلنا مش كده.
        </p>
      </div>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow">
              <span className="num">٠١</span>
              <span className="rule" />
              <span>الدرجة</span>
            </div>
            <h2>ست بشرات، مش واحدة.</h2>
            <p className="body">
              كل درجة في {BRAND.name} بتتصوّر على ست بشرة: لبن، قشطة، عسلي، نحاسي، قمري، سمرة. نفس اللون، وبيبان غير
              كده على كل واحدة. عشان كده بنوريكي الدرجة على درجتك قبل ما تشتريها.
            </p>
          </Reveal>
          <Reveal>
            <SceneArt caption="سطح بيت في بحري — ٧:٣١ الصبح" />
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow">
              <span className="num">٠٢</span>
              <span className="rule" />
              <span>الأسماء</span>
            </div>
            <h2>الأسماء من كلامنا.</h2>
            <p className="body">
              شاي بلبن. لبن محروق. عسل نار. ترابي. طوبي. طمي. شفق. كركديه. ورد النيل. دهب الغروب. دي أسماء حاجات
              بنشربها وبنشوفها كل يوم، مش أرقام إنجليزي.
            </p>
          </Reveal>
          <Reveal>
            <ul className="name-list">
              {['شاي بلبن', 'لبن محروق', 'عسل نار', 'ترابي', 'طوبي', 'طمي', 'شفق', 'كركديه', 'ورد النيل', 'دهب الغروب', 'نيلة', 'فحم', 'رملة', 'صحرا'].map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow">
              <span className="num">٠٣</span>
              <span className="rule" />
              <span>المكان</span>
            </div>
            <h2>إسكندرية، مش ستوديو.</h2>
            <p className="body">
              نور الصبح على سطح بيت في بحري. الغسيل على الحبل. الشارع بعد الفجر. ده اللي بنشوفه، وده اللي عايزين
              الصفحة تبان زيه.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <Reveal className="sec-head">
            <div className="eyebrow">
              <span className="num">٠٤</span>
              <span className="rule" />
              <span>الكتالوج</span>
            </div>
            <h2>{ar(CATEGORIES.length)} قسم، من الأساس للآخر رشة.</h2>
            <p className="body">كل قسم فيه ست منتجات على الأقل، وكل منتج له درجاته معروضة على الست بشرات.</p>
          </Reveal>
          <div className="name-list" style={{ marginTop: 14 }}>
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={'/category/' + c.slug} className="btn btn-sm">
                {c.name}
              </Link>
            ))}
          </div>
          <div style={{ marginTop: 26, display: 'flex', gap: 9, flexWrap: 'wrap' }}>
            <Link href="/shop" className="btn btn-solid">
              المتجر
            </Link>
            <Link href="/shade-finder" className="btn">
              دليل الدرجات
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
