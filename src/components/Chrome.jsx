import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, SHIURIM } from '../data/content.js';
import { fmt, usePlayer } from '../lib/player.jsx';
import { Burger, CatNav, Close, Mag, Pause, Play } from './icons.jsx';
import { V3 } from '../lib/version.js';
import { useRegions } from '../lib/weather.js';

const B = import.meta.env.BASE_URL;

// version 3: on desktop the bar floats from the very top (no hero logo/menu)
function useWide() {
  const q = typeof window !== 'undefined' ? window.matchMedia('(min-width: 761px)') : null;
  const [w, setW] = useState(!!q?.matches);
  useEffect(() => { if (!q) return; const f = () => setW(q.matches); q.addEventListener('change', f); return () => q.removeEventListener('change', f); }, []);
  return w;
}

export function StickyHeader({ show: stuck, onSearch, onMenu, day, weather }) {
  const wide = useWide();
  const show = stuck || (V3 && wide);
  return (
    <div className={'sticky' + (show ? ' show' : '')} aria-hidden={!show} inert={!show ? '' : undefined}>
      <div className="sticky-in">
        <a href="#top" className="sticky-logo" aria-label="התיבה, לראש העמוד"><img src={`${B}img/logo-color.webp?v=5`} alt="התיבה" /></a>
        {V3 ? <CatNav className="v3-nav v3-sticky" /> : <nav className="sticky-nav" aria-label="קטגוריות">
          {CATEGORIES.slice(0, 7).map((c) => <a key={c.label} href={c.href}>{c.label}</a>)}
        </nav>}
        {V3 && <TodayStrip day={day} weather={weather} />}
        <div className="sticky-date" title={day.hebDate}><b>{day.hebDayMonth}</b><span>{day.chanukahCandle || (day.parasha && `פרשת ${day.parasha}`)}</span></div>
        <button className="sticky-btn" onClick={onSearch} aria-label="חיפוש (מקש /)"><Mag color="#254DED" /></button>
        {!V3 && <button className="sticky-btn o" onClick={onMenu} aria-label="תפריט"><Burger /></button>}
      </div>
      <ScrollBar />
    </div>
  );
}

// v3: date + next zman, weather and today's shiur live in the floating header (client: the right column felt stuck).
// Each part opens its own panel, like the old right column cards: zmanim, weather by region, today's shiurim.
function TodayStrip({ day, weather }) {
  const [i, setI] = useState(0);
  const [pop, setPop] = useState(null);
  const ref = useRef(null);
  const regions = useRegions(pop === 'wx');
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % SHIURIM.length), 4200); return () => clearInterval(t);
  }, []);
  useEffect(() => {
    if (!pop) return;
    const down = (e) => { if (ref.current && !ref.current.contains(e.target)) setPop(null); };
    const key = (e) => e.key === 'Escape' && setPop(null);
    document.addEventListener('pointerdown', down); document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', down); document.removeEventListener('keydown', key); };
  }, [pop]);
  const tog = (k) => () => setPop((p) => (p === k ? null : k));
  const s = SHIURIM[i];
  const zm = [
    { n: `הזמן הקרוב: ${day.next.n}`, t: day.next.t, hl: true },
    ...(day.chanukahCandle ? [{ n: day.chanukahCandle, t: day.sunset, hl: true }] : []),
    ...day.zmanim,
    { n: 'כניסת שבת', t: day.candles }, { n: 'צאת השבת', t: day.havdalah },
    { n: 'פרשת השבוע', t: day.parasha }, ...(day.daf ? [{ n: 'דף יומי', t: day.daf }] : []),
  ].filter((r) => r.t);
  return (
    <div className={'v3-today' + (pop ? ' open' : '')} ref={ref} aria-label="היום בתיבה">
      <button className={'vt-d' + (pop === 'zm' ? ' on' : '')} onClick={tog('zm')} aria-expanded={pop === 'zm'} aria-label={`יום ${day.weekday} ${day.hebDayMonth}, לכל זמני היום`}>
        <b>{day.hebDayMonth}</b><small>{day.next.n} {day.next.t}</small><i className="vt-c" aria-hidden="true" />
      </button>
      {weather && <button className={'vt-w' + (pop === 'wx' ? ' on' : '')} onClick={tog('wx')} aria-expanded={pop === 'wx'} aria-label={`מזג האוויר ב${weather.city}: ${weather.now}, למזג האוויר בכל הארץ`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
        <b>{weather.now}</b><small>{weather.city}</small><i className="vt-c" aria-hidden="true" />
      </button>}
      <button className={'vt-s' + (pop === 'sh' ? ' on' : '')} onClick={tog('sh')} aria-expanded={pop === 'sh'} aria-label={`שיעורי היום: ${s.name}, ${s.rav}, ${s.time}. לכל השיעורים`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5c-.8 0-1.5-.7-1.5-1.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z" /></svg>
        <span key={i}><b>{s.name}</b><small>{s.rav} · {s.time}</small></span><i className="vt-c" aria-hidden="true" />
      </button>

      <div className={'vt-panel' + (pop ? ' on' : '')} role="region" aria-hidden={!pop}>
        {pop === 'zm' && <>
          <h4>יום {day.weekday}, {day.hebDate}</h4>
          <div className="vt-rows">{zm.map((r, k) => <div className={'r' + (r.hl ? ' hl' : '')} key={k} style={{ '--i': k }}><span>{r.n}</span><b>{r.t}</b></div>)}</div>
        </>}
        {pop === 'wx' && <>
          <h4>מזג האוויר בארץ</h4>
          <div className="vt-reg">{regions.map((r, k) => <div key={r.n} style={{ '--i': k }}><span>{r.n}</span><b>{r.t}</b><small>{r.d}</small></div>)}</div>
          <h5>התחזית ב{weather.city}</h5>
          <div className="vt-rows">{weather.rows.map((r, k) => <div className="r" key={k} style={{ '--i': k + 8 }}><span>{r.n}</span><b>{r.t}</b></div>)}</div>
        </>}
        {pop === 'sh' && <>
          <h4>שיעורי היום</h4>
          <div className="vt-rows">{SHIURIM.map((x, k) => <a className="r" href="#torah" key={k} style={{ '--i': k }} onClick={() => setPop(null)}><span>{x.name} · {x.rav}</span><b>{x.time}</b></a>)}</div>
        </>}
      </div>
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
  if (V3 && String(p.item.key || '').startsWith('m3')) return null; // v3: music plays inside its own device player only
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
