'use client';
import { usePathname } from 'next/navigation';

export default function PageShell({ children }) {
  const pathname = usePathname();
  return (
    <div key={pathname} className="page-anim">
      {children}
    </div>
  );
}
