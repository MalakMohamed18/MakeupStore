'use client';
/* دليل الدرجات: تلات أسئلة، وبعدها منتجات ودرجات حقيقية من الكتالوج */
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { TONES } from '@/lib/tones';
import { ar, money } from '@/lib/format';
import { useTone } from './ToneProvider';

const UNDERTONES = [
  { id: 'warm', name: 'دافي', hint: 'عروق خضرا، بتدفي في الدهبي' },
  { id: 'cool', name: 'بارد', hint: 'عروق زرقا، بتدفي في الوردي' },
  { id: 'neutral', name: 'محايد', hint: 'الاتنين شبه بعض' },
];

const SKIN_TYPES = [
  { id: 'oily', name: 'دهنية', hint: 'بتلمع بعد ساعتين' },
  { id: 'dry', name: 'جافة', hint: 'بتقشر أو بتشد' },
  { id: 'combo', name: 'مختلطة', hint: 'لمعة في المنطقة T وجفاف في الخدود' },
  { id: 'normal', name: 'عادية', hint: 'مش بتزعجك' },
];

const FOUNDATION_BY_SKIN = { oily: 'foundation-1', dry: 'foundation-5', combo: 'foundation-2', normal: 'foundation-3' };
const CONCEALER_BY_SKIN = { oily: 'concealer-6', dry: 'concealer-1', combo: 'concealer-2', normal: 'concealer-4' };

function pickShade(product, toneId, undertone) {
  if (!product) return null;
  const exact = product.shades.find((s) => s.tone === toneId && s.undertone === undertone);
  if (exact) return exact;
  const byTone = product.shades.find((s) => s.tone === toneId);
  if (byTone) return byTone;
  return product.shades[0];
}

export default function ShadeFinder({ items }) {
  const { tone, choose } = useTone();
  const [step, setStep] = useState(0);
  const [undertone, setUndertone] = useState(null);
  const [skinType, setSkinType] = useState(null);

  const result = useMemo(() => {
    if (!undertone || !skinType) return null;
    const u = undertone === 'neutral' ? 'warm' : undertone;
    const alt = u === 'warm' ? 'cool' : 'warm';
    const fSlug = FOUNDATION_BY_SKIN[skinType];
    const cSlug = CONCEALER_BY_SKIN[skinType];
    const foundation = items.find((p) => p.slug === fSlug) || items.find((p) => p.category === 'foundation');
    const concealer = items.find((p) => p.slug === cSlug) || items.find((p) => p.category === 'concealer');
    return {
      foundation: { product: foundation, shade: pickShade(foundation, tone, u) },
      alternative: { product: foundation, shade: pickShade(foundation, tone, alt) },
      concealer: { product: concealer, shade: pickShade(concealer, tone, u) },
    };
  }, [items, tone, undertone, skinType]);

  const totalSteps = 3;
  const done = step >= totalSteps;

  return (
    <div className="wrap finder">
      <div className="finder-head">
        <div className="eyebrow">
          <span className="num">دليل الدرجات</span>
          <span className="rule" />
          <span>تلات أسئلة</span>
        </div>
        <h1>نلاقي لونك.</h1>
        <p className="body">
          مش بنخمّن. بناخد درجة بشرتك، وميلها، ونوعها، وبنطلعلك الدرجة من الكتالوج نفسه — بنفس الاسم اللي هتلاقيه على
          الصفحة.
        </p>
      </div>

      <div className="finder-progress" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <i key={i} data-on={step > i || done ? '1' : '0'} />
        ))}
      </div>

      {step === 0 ? (
        <div className="fstep">
          <p className="q">بشرتك لونها إيه؟</p>
          <p className="q-sub">نفس الست درجات اللي في الصفحة كلها. لو مش متأكدة، اختاري اللي أقرب.</p>
          <div className="opts three">
            {TONES.map((t) => (
              <button
                key={t.id}
                type="button"
                className="opt"
                data-on={tone === t.id ? '1' : '0'}
                onClick={() => {
                  choose(t.id);
                  setStep(1);
                }}
              >
                <span className="opt-dot" style={{ '--s': t.skin }} />
                <span>
                  <span className="opt-t">{t.name}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 1 ? (
        <div className="fstep">
          <p className="q">ميل بشرتك إيه؟</p>
          <p className="q-sub">بصّي على عروق معصمك في نور النهار.</p>
          <div className="opts">
            {UNDERTONES.map((u) => (
              <button
                key={u.id}
                type="button"
                className="opt"
                data-on={undertone === u.id ? '1' : '0'}
                onClick={() => {
                  setUndertone(u.id);
                  setStep(2);
                }}
              >
                <span className="opt-t">{u.name}</span>
                <span className="opt-s">{u.hint}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {step === 2 ? (
        <div className="fstep">
          <p className="q">بشرتك نوعها إيه؟</p>
          <p className="q-sub">ده بيحدد نوع الأساس اللي ينفع معاكي، مش الدرجة.</p>
          <div className="opts">
            {SKIN_TYPES.map((s) => (
              <button
                key={s.id}
                type="button"
                className="opt"
                data-on={skinType === s.id ? '1' : '0'}
                onClick={() => {
                  setSkinType(s.id);
                  setStep(3);
                }}
              >
                <span className="opt-t">{s.name}</span>
                <span className="opt-s">{s.hint}</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {done && result && result.foundation.product ? (
        <div className="fstep" style={{ maxWidth: 760 }}>
          <p className="q">ده اللي يطلعلك.</p>
          <p className="q-sub">
            درجة {toneName(tone)}، ميل {undertoneName(undertone)}، وبشرة {skinTypeName(skinType)}.
          </p>
          <div className="res-list">
            <ResultCard tag="الأساس" res={result.foundation} toneId={tone} />
            <ResultCard tag="أقرب بديل" res={result.alternative} toneId={tone} />
            <ResultCard tag="الكونسيلر" res={result.concealer} toneId={tone} />
          </div>
          <div className="finder-nav">
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                setStep(0);
                setUndertone(null);
                setSkinType(null);
              }}
            >
              من الأول
            </button>
            <Link href="/shop" className="btn btn-sm">
              اتفرجي على الكل
            </Link>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function ResultCard({ tag, res, toneId }) {
  if (!res || !res.product || !res.shade) return null;
  const t = TONES.find((x) => x.id === toneId) || TONES[4];
  return (
    <Link className="res" href={'/product/' + res.product.slug + '?shade=' + encodeURIComponent(res.shade.id)}>
      <span className="res-sw" style={{ '--s': t.skin, '--c': res.shade.hex }}>
        <i />
      </span>
      <span className="res-body">
        <span className="res-tag">{tag}</span>
        <h3>{res.product.name}</h3>
        <p>
          {res.product.categoryName} · {res.shade.name} · {money(res.product.price)}
        </p>
      </span>
      <span className="res-go">شوفيه</span>
    </Link>
  );
}

function toneName(id) {
  const t = TONES.find((x) => x.id === id);
  return t ? t.name : '';
}
function undertoneName(id) {
  const u = UNDERTONES.find((x) => x.id === id);
  return u ? u.name : '';
}
function skinTypeName(id) {
  const s = SKIN_TYPES.find((x) => x.id === id);
  return s ? s.name : '';
}
