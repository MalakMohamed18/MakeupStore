import Link from 'next/link';
import { BRAND } from '@/lib/brand';

export default function NotFound() {
  return (
    <div className="wrap nf">
      <div className="eyebrow">
        <span className="num">٤٠٤</span>
        <span className="rule" />
        <span>مش موجود</span>
      </div>
      <h1>مفيش حاجة هنا.</h1>
      <p>
        الصفحة اللي بتدوري عليها مش موجودة في {BRAND.name}. يمكن الرابط قديم، أو الدرجة دي اتشالت. ارجعي للمتجر أو
        ابدئي من دليل الدرجات.
      </p>
      <div style={{ display: 'flex', gap: 9, marginTop: 22, flexWrap: 'wrap' }}>
        <Link href="/shop" className="btn btn-solid">
          المتجر
        </Link>
        <Link href="/shade-finder" className="btn">
          دليل الدرجات
        </Link>
      </div>
    </div>
  );
}
