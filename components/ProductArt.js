/* رسومات المنتجات — SVG بس، مفيش صور.
   كل شكل بيتلوّن بلون الدرجة المختارة. */
export default function ProductArt({ shape, color }) {
  const c = color || '#9E3B2E';
  const dark = 'rgba(20,15,13,.92)';
  const dark2 = 'rgba(52,38,32,.95)';
  const shine = 'rgba(255,255,255,.16)';

  if (shape === 'bottle') {
    return (
      <svg viewBox="0 0 120 170" aria-hidden="true">
        <rect x="45" y="6" width="30" height="24" rx="4" fill={dark} />
        <rect x="52" y="28" width="16" height="10" fill={dark2} />
        <rect x="34" y="36" width="52" height="126" rx="12" fill={dark2} />
        <rect x="34" y="36" width="18" height="126" rx="12" fill={shine} />
        <rect x="44" y="66" width="32" height="52" rx="5" fill={c} stroke="rgba(255,255,255,.16)" />
        <rect x="44" y="66" width="32" height="52" rx="5" fill="none" stroke="rgba(255,255,255,.16)" />
        <rect x="48" y="126" width="24" height="3" rx="1.5" fill={shine} />
      </svg>
    );
  }

  if (shape === 'tube') {
    return (
      <svg viewBox="0 0 120 170" aria-hidden="true">
        <rect x="40" y="34" width="40" height="126" rx="8" fill={dark2} />
        <rect x="40" y="34" width="14" height="126" rx="8" fill={shine} />
        <rect x="46" y="60" width="28" height="34" rx="4" fill={c} stroke="rgba(255,255,255,.16)" />
        <rect x="43" y="8" width="34" height="30" rx="5" fill={dark} />
        <rect x="43" y="8" width="11" height="30" rx="5" fill={shine} />
      </svg>
    );
  }

  if (shape === 'compact') {
    return (
      <svg viewBox="0 0 120 170" aria-hidden="true">
        <circle cx="60" cy="86" r="46" fill={dark2} />
        <circle cx="60" cy="86" r="46" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="1.5" />
        <circle cx="60" cy="86" r="33" fill={c} />
        <circle cx="60" cy="86" r="33" fill="none" stroke="rgba(0,0,0,.22)" strokeWidth="2" />
        <circle cx="48" cy="74" r="12" fill="rgba(255,255,255,.14)" />
        <rect x="34" y="36" width="52" height="7" rx="3.5" fill={dark} />
      </svg>
    );
  }

  if (shape === 'pen') {
    return (
      <svg viewBox="0 0 120 170" aria-hidden="true">
        <rect x="52" y="30" width="16" height="120" rx="6" fill={dark2} />
        <rect x="52" y="30" width="5" height="120" rx="3" fill={shine} />
        <path d="M52 150 L68 150 L60 168 Z" fill={c} />
        <rect x="50" y="30" width="20" height="26" rx="4" fill={dark} />
        <rect x="52" y="66" width="16" height="14" fill={c} opacity=".85" stroke="rgba(255,255,255,.18)" />
      </svg>
    );
  }

  if (shape === 'brush') {
    return (
      <svg viewBox="0 0 120 170" aria-hidden="true">
        <rect x="53" y="70" width="14" height="90" rx="6" fill={c} />
        <rect x="53" y="70" width="4" height="90" rx="2" fill={shine} />
        <rect x="50" y="56" width="20" height="18" rx="3" fill="#C9C3BC" />
        <path d="M50 56 C50 30 54 16 60 10 C66 16 70 30 70 56 Z" fill={c} opacity=".92" />
        <path d="M60 10 C64 20 66 38 66 56 L60 56 Z" fill="rgba(0,0,0,.16)" />
      </svg>
    );
  }

  /* jar */
  return (
    <svg viewBox="0 0 120 170" aria-hidden="true">
      <rect x="34" y="60" width="52" height="98" rx="14" fill={dark2} />
      <rect x="34" y="60" width="17" height="98" rx="14" fill={shine} />
      <rect x="36" y="34" width="48" height="30" rx="8" fill={dark} />
      <rect x="42" y="84" width="36" height="46" rx="6" fill={c} opacity=".9" />
    </svg>
  );
}
