'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BRAND } from '@/lib/brand';
import { ar, clockFor } from '@/lib/format';
import { toneById } from '@/lib/tones';
import { useTone } from './ToneProvider';
import { useCart } from './CartProvider';

const NAV = [
  { href: '/', label: 'الرئيسية' },
  { href: '/shop', label: 'المتجر' },
  { href: '/#categories', label: 'الأقسام' },
  { href: '/shade-finder', label: 'دليل الدرجات' },
  { href: '/story', label: 'الحكاية' },
];

export default function Header() {
  const pathname = usePathname();
  const { tone, openPicker } = useTone();
  const { count, setOpen } = useCart();
  const [progress, setProgress] = useState(0);
  const raf = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const max = Math.max(1, doc.scrollHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, window.scrollY / max));
        setProgress(p);
        doc.style.setProperty('--sp', String(Math.round(p * 1000) / 1000));
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf.current);
    };
  }, [pathname]);

  const onHome = pathname === '/';
  const toneName = toneById(tone).name;
  const active = (href) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname === href || pathname.startsWith(href + '/') || (href === '/shop' && (pathname.startsWith('/category') || pathname.startsWith('/product')));
  };

  return (
    <header className="topbar">
      <div className="topbar-in">
        <Link href="/" className="brand" aria-label={BRAND.name}>
          {BRAND.name}
          <small>{BRAND.latin}</small>
        </Link>

        <div className="topbar-mid">
          {onHome ? (
            <span className="clock">
              <span className="clock-t">{clockFor(progress)}</span>
              <span className="clock-ampm">الصبح</span>
            </span>
          ) : (
            <span className="clock-label">
              {pathname === '/shop' ? 'المتجر' : pathname === '/cart' ? 'السلة' : pathname === '/shade-finder' ? 'دليل الدرجات' : pathname === '/story' ? 'الحكاية' : pathname.startsWith('/category') ? 'قسم' : pathname.startsWith('/product') ? 'منتج' : BRAND.name}
            </span>
          )}
          <span className="pbar" aria-hidden="true">
            <i style={{ width: (progress * 100).toFixed(1) + '%' }} />
          </span>
        </div>

        <div className="topbar-actions">
          <button type="button" className="tone-chip" onClick={openPicker} aria-label="غيّري درجة بشرتك">
            <span className="dot" />
            <span className="tone-label">
              درجتك: <b>{toneName}</b>
            </span>
          </button>
          <button type="button" className="cart-btn" onClick={() => setOpen(true)} aria-label="السلة">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z" />
              <path d="M9 7V5.6A3 3 0 0 1 12 3a3 3 0 0 1 3 2.6V7" />
            </svg>
            <span>السلة</span>
            <span className="cart-n">{ar(count)}</span>
          </button>
        </div>
      </div>

      <nav className="nav" aria-label="روابط الموقع">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} data-active={active(n.href) ? '1' : '0'}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
