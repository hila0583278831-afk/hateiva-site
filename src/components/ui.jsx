import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Chev, Close } from './icons.jsx';

export function Hd({ title, more, href = '#' }) {
  return (
    <div className="hd" data-reveal>
      <h2 className="hb">{title}</h2>
      {more && <a className="lk" href={href}>{more}<i><Chev /></i></a>}
    </div>
  );
}

export const bg = (url, overlay = true) => ({
  backgroundImage: overlay
    ? `linear-gradient(135deg,rgba(37,77,237,.30),rgba(255,97,48,.22)),url(${url})`
    : `url(${url})`,
});

/** Renders a fixed-size art-board (w×h) and scales it down to fit its parent. */
export function Scaler({ w, h, className = '', children }) {
  const ref = useRef(null);
  const [s, setS] = useState(1);
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(([e]) => setS(Math.min(1, e.contentRect.width / w)));
    ro.observe(el);
    return () => ro.disconnect();
  }, [w]);
  return (
    <div ref={ref} className={'scaler ' + className} style={{ position: 'relative', height: h * s }}>
      <div style={{ position: 'absolute', top: 0, left: '50%', width: w, height: h, transform: `translateX(-50%) scale(${s})`, transformOrigin: '50% 0' }}>
        {children}
      </div>
    </div>
  );
}

export function Modal({ label, onClose, children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const prev = document.activeElement;
    const k = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && ref.current) { // focus trap
        const f = ref.current.querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    ref.current?.querySelector('[autofocus],button,input')?.focus();
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; prev?.focus?.(); };
  }, []);
  return (
    <div className={'modal ' + className} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-in" role="dialog" aria-modal="true" aria-label={label} ref={ref}>
        <button className="modal-x" onClick={onClose} aria-label="סגירה"><Close /></button>
        {children}
      </div>
    </div>
  );
}

/** Animated number that counts up when first visible. */
export function CountUp({ value, decimals = 0, suffix = '', run }) {
  const [v, setV] = useState(run ? 0 : value);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setV(value); return; }
    let raf; const t0 = performance.now(); const D = 1600;
    const step = (t) => { const p = Math.min(1, (t - t0) / D); const e = 1 - Math.pow(1 - p, 4); setV(value * e); if (p < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, value]);
  return <>{v.toFixed(decimals)}{suffix}</>;
}
