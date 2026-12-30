'use client';
import { toneById } from '@/lib/tones';
import { useTone } from './ToneProvider';

export default function HeroChip() {
  const { tone, openPicker } = useTone();
  return (
    <div className="hero-meta">
      <span className="chip">
        <i className="dot" />
        درجتك: <b>{toneById(tone).name}</b>
      </span>
      <button type="button" className="link" onClick={openPicker}>
        غيّريها
      </button>
    </div>
  );
}
