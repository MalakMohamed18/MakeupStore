'use client';
import { useState } from 'react';
import { TONES } from '@/lib/tones';
import { skinImage } from '@/lib/imagery';
import { BRAND } from '@/lib/brand';
import { useTone } from './ToneProvider';

export default function TonePicker() {
  const { pickerOpen, tone, picked, choose, preview, endPreview, closePicker } = useTone();
  const [flash, setFlash] = useState(null);

  if (!pickerOpen) return null;

  function pick(id, e) {
    const r = e.currentTarget.getBoundingClientRect();
    setFlash({ x: r.left + r.width / 2, y: r.top + r.height / 2 });
    choose(id);
  }

  return (
    <>
      <div className="picker" role="dialog" aria-modal="true" aria-labelledby="toneQ">
        <div className="picker-inner">
          <div className="picker-top">
            <span className="picker-brand">{BRAND.name}</span>
            <span>
              {picked ? (
                <button type="button" className="link" onClick={closePicker}>
                  رجوع
                </button>
              ) : (
                'قبل ما نبدأ'
              )}
            </span>
          </div>

          <div className="picker-main">
            <p className="kicker">خطوة واحدة</p>
            <h1 className="q" id="toneQ">بشرتك لونها إيه؟</h1>
            <p className="q-sub">اختاري أقرب درجة ليكي. الصفحة كلها — الألوان، الخط، والنور — هتتغير معاها، ومنها بنعرف نوريكي الدرجات على بشرتك انتي.</p>
            <div className="swatches">
              {TONES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="sw"
                  aria-pressed={tone === t.id && picked}
                  aria-label={'درجة ' + t.name}
                  onPointerEnter={(e) => {
                    if (e.pointerType === 'mouse') preview(t.id);
                  }}
                  onPointerLeave={(e) => {
                    if (e.pointerType === 'mouse') endPreview();
                  }}
                  onFocus={() => preview(t.id)}
                  onBlur={() => endPreview()}
                  onClick={(e) => pick(t.id, e)}
                >
                  <span
                    className="sw-face"
                    style={{ '--c': t.skin, '--skinimg': 'url(' + skinImage(t.id) + ')' }}
                  />
                  <span className="sw-name">{t.name}</span>
                </button>
              ))}
            </div>
            <p className="picker-foot">تقدري تغيّريها في أي وقت من فوق.</p>
          </div>
        </div>
      </div>
      <div
        className="flash"
        aria-hidden="true"
        data-on={flash ? '1' : '0'}
        style={flash ? { '--fx': flash.x + 'px', '--fy': flash.y + 'px' } : undefined}
      />
    </>
  );
}
