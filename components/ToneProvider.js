'use client';
/* درجة البشرة: حالة واحدة لكل الموقع، محفوظة في المتصفح،
   وبتتحرك بين الدرجات بمورف على تسع قيم لون. */
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { DEFAULT_TONE, PALETTE_KEYS, easeInOut, lerpPalette, paletteOf } from '@/lib/tones';

const ToneCtx = createContext(null);

export function useTone() {
  return useContext(ToneCtx);
}

function applyVars(pal) {
  const root = document.documentElement;
  for (let i = 0; i < PALETTE_KEYS.length; i++) root.style.setProperty('--' + PALETTE_KEYS[i], pal[PALETTE_KEYS[i]]);
  root.style.setProperty('--w', String(pal.w));
}

export default function ToneProvider({ children }) {
  const pathname = usePathname();
  const [tone, setTone] = useState(DEFAULT_TONE);
  const [picked, setPicked] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const raf = useRef(0);
  const current = useRef(paletteOf(DEFAULT_TONE));

  const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animateTo = useCallback((id) => {
    const target = paletteOf(id);
    cancelAnimationFrame(raf.current);
    if (reduced()) {
      current.current = target;
      applyVars(target);
      return;
    }
    const start = { ...current.current };
    const t0 = performance.now();
    const dur = 900;
    const step = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      const pal = lerpPalette(start, target, easeInOut(p));
      current.current = pal;
      applyVars(pal);
      if (p < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, []);

  /* أول ما الصفحة تفتح: نقرأ الدرجة المحفوظة */
  useEffect(() => {
    let saved = null;
    try {
      saved = localStorage.getItem('kahl:tone');
    } catch (e) {
      saved = null;
    }
    if (saved) {
      setTone(saved);
      setPicked(true);
      current.current = paletteOf(saved);
      applyVars(paletteOf(saved));
      document.documentElement.setAttribute('data-tone', saved);
    } else if (pathname === '/') {
      setPickerOpen(true);
    }
    setMounted(true);
  }, [pathname]);

  useEffect(() => {
    if (mounted) document.documentElement.setAttribute('data-tone', tone);
  }, [tone, mounted]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const preview = useCallback((id) => {
    if (!id) return;
    animateTo(id);
  }, [animateTo]);

  const endPreview = useCallback(() => {
    animateTo(tone);
  }, [animateTo, tone]);

  const choose = useCallback((id) => {
    setTone(id);
    setPicked(true);
    animateTo(id);
    try {
      localStorage.setItem('kahl:tone', id);
    } catch (e) {
      /* المتصفح مانع التخزين — الدرجة بتفضل شغالة في الصفحة */
    }
    window.setTimeout(() => setPickerOpen(false), 620);
  }, [animateTo]);

  const openPicker = useCallback(() => setPickerOpen(true), []);
  const closePicker = useCallback(() => setPickerOpen(false), []);

  const value = { tone, picked, pickerOpen, mounted, preview, endPreview, choose, openPicker, closePicker };
  return <ToneCtx.Provider value={value}>{children}</ToneCtx.Provider>;
}
