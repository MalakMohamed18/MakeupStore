import { notFound } from 'next/navigation';
import ProductView from '@/components/ProductView';
import { PRODUCTS, productBySlug, relatedProducts, toCard } from '@/lib/products';

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = productBySlug(params.slug);
  if (!p) return { title: 'منتج مش موجود' };
  return { title: p.name, description: p.desc };
}

export default function ProductPage({ params, searchParams }) {
  const product = productBySlug(params.slug);
  if (!product) notFound();
  const related = relatedProducts(product, 4).map(toCard);
  const initialShade = searchParams && searchParams.shade ? String(searchParams.shade) : null;

  return <ProductView product={product} related={related} initialShade={initialShade} />;
}
