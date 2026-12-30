import Link from 'next/link';
import ProductShot from './ProductShot';
import { ar, money, ratingText } from '@/lib/format';

export default function ProductCard({ product, artColor }) {
  const color = artColor || (product.swatches && product.swatches[0]) || '#9E3B2E';
  return (
    <Link href={'/product/' + product.slug} className="card">
      {product.badge === 'bestseller' ? <span className="card-badge">الأكثر مبيعاً</span> : null}
      {product.badge === 'new' ? <span className="card-badge new">جديد</span> : null}
      <div className="card-art" style={{ '--c': color }}>
        <ProductShot
          category={product.category}
          slug={product.slug}
          alt={product.name + ' — ' + product.categoryName}
        />
      </div>
      <div className="card-body">
        <span className="card-kind">{product.categoryName}</span>
        <h3 className="card-name">{product.name}</h3>
        <div className="card-swatches">
          {(product.swatches || []).map((h, i) => (
            <i key={i} style={{ background: h }} />
          ))}
          <span>{ar(product.shadeCount)} {product.variantLabel || 'درجة'}</span>
        </div>
        <div className="card-foot">
          <span className="price">{money(product.price)}</span>
          <span className="rate">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2l2.9 6.3 6.9.8-5 4.7 1.3 6.8L12 17.4 5.9 20.6 7.2 13.8 2.2 9.1l6.9-.8z" />
            </svg>
            {ratingText(product.rating)}
          </span>
        </div>
      </div>
    </Link>
  );
}
