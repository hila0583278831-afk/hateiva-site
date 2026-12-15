import { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../data/content.js';
import { fmt, usePlayer } from '../lib/player.jsx';
import { Burger, CatNav, Close, Mag, Pause, Play } from './icons.jsx';
import { V3 } from '../lib/version.js';

const B = import.meta.env.BASE_URL;

// version 3: on desktop the bar floats from the very top (no hero logo/menu)
function useWide() {
  const q = typeof window !== 'undefined' ? window.matchMedia('(min-width: 761px)') : null;
  const [w, setW] = useState(!!q?.matches);
  useEffect(() => { if (!q) return; const f = () => setW(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f); }, []);
  return w;
}

export function StickyHeader({ show: stuck, onSearch, onMenu, day }) {
  const wide = useWide();
  const show = stuck || (V3 && wide);
  return (
    <div className={'sticky' + (show ? ' show' : '')} aria-hidden={!show} inert={!show ? '' : undefined}>
      <div className="sticky-in">
        <a href="#top" className="sticky-logo" aria-label="התיבה, לראש העמוד"><img src={`${B}img/logo-color.webp?v=5`} alt="התיבה" /></a>
        {V3 ? <CatNav className="v3-nav v3-sticky" /> : <nav className="sticky-nav" aria-label="קטגוריות">
          {CATEGORIES.slice(0, 7).map((c) => <a key={c.label} href={c.href}>{c.label}</a>)}
        </nav>}
        <div className="sticky-date" title={day.hebDate}><b>{day.hebDayMonth}</b><span>{day.chanukahCandle || (day.parasha && `פרשת ${day.parasha}`)}</span></div>
        <button className="sticky-btn" onClick={onSearch} aria-label="חיפוש (מקש /)"><Mag color="#254DED" /></button>
        {!V3 && <button className="sticky-btn o" onClick={onMenu} aria-label="תפריט"><Burger /></button>}
      </div>
      <ScrollBar />
    </div>
  );
}

function ScrollBar() {
  const ref = useRef(null);
  useEffect(() => {
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const h = document.documentElement; const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    }); };
    window.addEventListener('scroll', on, { passive: true }); on();
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="sbar" aria-hidden="true"><i ref={ref} /></div>;
}

export function MenuDrawer({ open, onClose, onSearch, day }) {
  useEffect(() => {
    if (!open) return;
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, [open]);
  if (!open) return null;
  return (
    <div className="fm" role="dialog" aria-modal="true" aria-label="תפריט ראשי">
      <div className="fm-top">
        <button className="fm-x" onClick={onClose} aria-label="סגירת התפריט" autoFocus><Close /></button>
        <button className="fm-search" onClick={() => { onClose(); onSearch(); }}><Mag />חיפוש באתר</button>
        <img className="fm-logo" src={`${B}img/logo-color.webp?v=5`} alt="התיבה" />
      </div>
      <nav className="fm-nav" id="main-menu" aria-label="תפריט ראשי">
        {CATEGORIES.map((c, i) => <a key={c.label} href={c.href} onClick={onClose} style={{ '--i': i }}>{c.label}</a>)}
      </nav>
      <div className="fm-day">
        <b>יום {day.weekday}, {day.hebDate}</b>
        {day.parasha && <span>פרשת {day.parasha}</span>}
        {day.daf && <span>דף יומי: {day.daf}</span>}
      </div>
    </div>
  );
}

export function MiniPlayer() {
  const p = usePlayer();
  if (!p.item) return null;
  const { item, playing, pos } = p;
  return (
    <div className={'mini' + (playing ? ' is-playing' : '')} role="region" aria-label="נגן">
      <button className="mini-pp" onClick={() => p.toggle(item)} aria-label={playing ? 'השהיה' : 'המשך השמעה'}>{playing ? <Pause /> : <Play />}</button>
      <div className="mini-eq" aria-hidden="true"><i /><i /><i /><i /></div>
      <div className="mini-t">
        <small>{item.live ? 'שידור חי' : 'מתנגן עכשיו'}</small>
        <b>{item.title}</b>
        {item.sub && <span>{item.sub}</span>}
      </div>
      {item.len ? (
        <div className="mini-bar" aria-hidden="true"><i style={{ width: `${(pos / item.len) * 100}%` }} /><em>{fmt(pos)} / {fmt(item.len)}</em></div>
      ) : <span className="mini-live"><i />חי</span>}
      <button className="mini-x" onClick={p.stop} aria-label="סגירת הנגן"><Close /></button>
    </div>
  );
}
