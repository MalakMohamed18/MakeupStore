import './globals.css';
import Script from 'next/script';
import { BRAND } from '@/lib/brand';
import ToneProvider from '@/components/ToneProvider';
import CartProvider from '@/components/CartProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import TonePicker from '@/components/TonePicker';
import PageShell from '@/components/PageShell';
import Toast from '@/components/Toast';

export const metadata = {
  title: {
    default: BRAND.name + ' — ميكاب على ست بشرات',
    template: '%s — ' + BRAND.name,
  },
  description:
    BRAND.name + ': ميكاب بأسماء مصرية، كل درجة معروضة على ست بشرات. اختاري درجة بشرتك والصفحة كلها بتتغير معاها.',
  applicationName: BRAND.name,
};

export const viewport = {
  themeColor: '#150F0D',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" data-tone="qamari">
      <body>
        <Script id="tone-init" src="/tone-init.js" strategy="beforeInteractive" />
        <div className="grain" aria-hidden="true" />
        <div className="glow g1" aria-hidden="true" />
        <div className="glow g2" aria-hidden="true" />
        <ToneProvider>
          <CartProvider>
            <Header />
            <main>
              <PageShell>{children}</PageShell>
            </main>
            <Footer />
            <CartDrawer />
            <TonePicker />
            <Toast />
          </CartProvider>
        </ToneProvider>
      </body>
    </html>
  );
}
