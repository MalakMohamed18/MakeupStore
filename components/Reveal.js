'use client';
import { useEffect, useRef } from 'react';

export default function Reveal({ children, delay, className, as, style }) {
  const Tag = as || 'div';
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('in');
      return undefined;
    }
    /* لو الصفحة فتحت على مكان متسكرول (لينك بإنكر أو رجوع) العناصر اللي فوق تظهر على طول */
    if (el.getBoundingClientRect().top < 0) el.classList.add('in');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag ref={ref} className={className} style={style} data-reveal="" data-delay={delay || undefined}>
      {children}
    </Tag>
  );
}
