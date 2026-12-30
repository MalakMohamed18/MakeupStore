'use client';
import { useState } from 'react';
import { BRAND } from '@/lib/brand';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [done, setDone] = useState(false);

  function submit(e) {
    e.preventDefault();
    if (!email || email.indexOf('@') < 1) {
      setNote('اكتبي إيميل صح.');
      return;
    }
    setDone(true);
    setNote('تمام. ده شكل بس — مفيش إيميل بيتبعت ولا بيتخزن في أي مكان.');
    setEmail('');
    window.setTimeout(() => setDone(false), 5000);
  }

  return (
    <>
      <form className="newsletter" onSubmit={submit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="إيميلك"
          aria-label="إيميلك"
          autoComplete="email"
        />
        <button type="submit" disabled={done}>
          {done ? 'تمام' : 'اعرفيني'}
        </button>
      </form>
      <p className="tiny" role="status">
        {note || 'المكان اللي بيتبعت منه: ' + BRAND.email + ' — النموذج ده شكلي، مش مربوط بأي خدمة.'}
      </p>
    </>
  );
}
