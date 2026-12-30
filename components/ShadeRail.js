'use client';
/* شريط الدرجات: كل درجة معروضة على الست بشرات، ودرجتك محددة بدايرة */
import { TONES } from '@/lib/tones';
import { skinImage } from '@/lib/imagery';
import { ar } from '@/lib/format';
import { useTone } from './ToneProvider';

export default function ShadeRail({ shades }) {
  const { tone } = useTone();
  return (
    <div className="rail" role="list">
      {shades.map((s, i) => (
        <article className="shade" key={s.id} style={{ '--c': s.hex }} role="listitem">
          <div className="shade-field">
            <span className="shade-num">درجة {ar(i + 1)}</span>
            <svg className="stroke" viewBox="0 0 200 80" aria-hidden="true">
              <path d="M14 44C26 22 52 12 78 14c18 1 34 8 48 14 20 8 44 12 70 10-24 16-58 26-96 28C66 68 30 60 14 44Z" fill={s.hex} />
            </svg>
          </div>
          <div className="shade-body">
            <h3>{s.name}</h3>
            <p className="shade-sub">{s.tone ? 'معمولة لدرجة ' + s.name.split(' ')[0] : 'درجة واحدة، ست بشرات'}</p>
            <div className="tones">
              {TONES.map((t) => (
                <span
                  className="tone-chip-s"
                  key={t.id}
                  data-active={tone === t.id ? '1' : '0'}
                  style={{ '--s': t.skin, '--c': s.hex, '--skinimg': 'url(' + skinImage(t.id) + ')' }}
                  title={s.name + ' على ' + t.name}
                >
                  <i />
                </span>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
