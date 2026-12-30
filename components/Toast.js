'use client';
import { useCart } from './CartProvider';

export default function Toast() {
  const { toast } = useCart();
  return (
    <div className="toast" data-on={toast ? '1' : '0'} role="status" aria-live="polite">
      {toast || ''}
    </div>
  );
}
