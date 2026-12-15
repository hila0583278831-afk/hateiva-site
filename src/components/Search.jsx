import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { POPULAR_SEARCHES as POP1, SEARCH_INDEX } from '../data/content.js';
import { V3 } from '../lib/version.js';
// version 3: no Chanukah searches (it's over)
const POPULAR_SEARCHES = V3 ? ['הלכות שבת', 'דף יומי', 'מוזיקה לשבת', 'מתכוני שישי', 'סיפורים לילדים'] : POP1;
import { Chev, Close, Mag } from './icons.jsx';

// Hebrew-aware matching: ignore nikud, geresh/gershayim and final letters.
const FINALS = { 'ך': 'כ', 'ם': 'מ', 'ן': 'נ', 'ף': 'פ', 'ץ': 'צ' };
const norm = (s) => s.toLowerCase().replace(/[֑-ׇ"'׳״]/g, '').replace(/[ךםןףץ]/g, (c) => FINALS[c]);

export function searchSite(q) {
  const words = norm(q).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return SEARCH_INDEX
    .map((it) => {
      const hay = norm(`${it.title} ${it.type}`);
      const score = words.reduce((a, w) => a + (hay.includes(w) ? (norm(it.title).startsWith(w) ? 3 : 2) : -10), 0);
      return { ...it, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8);
}

function Mark({ text, q }) {
  const w = q.trim().split(/\s+/).filter(Boolean)[0];
  if (!w) return text;
  const i = text.indexOf(w);
  if (i < 0) return text;
  return <>{text.slice(0, i)}<mark>{text.slice(i, i + w.length)}</mark>{text.slice(i + w.length)}</>;
}

export function SearchBox({ autoFocus, onPick, big = true }) {
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const res = useMemo(() => searchSite(q), [q]);
  const id = useId();
  const go = (it) => { setOpen(false); onPick?.(); location.hash = it.href; };
  return (
    <div className="sbox">
      <form className="sr" role="search" onSubmit={(e) => { e.preventDefault(); if (res[active]) go(res[active]); }}>
        <label className="fld">
          <Mag />
          <input type="search" value={q} autoFocus={autoFocus} placeholder="חפשו שיעור, כתבה, ניגון או מתכון" aria-label="חיפוש באתר"
            role="combobox" aria-expanded={open && q.length > 0} aria-controls={id} aria-autocomplete="list"
            aria-activedescendant={res[active] ? `${id}-${active}` : undefined}
            onFocus={() => setOpen(true)} onBlur={() => setTimeout(() => setOpen(false), 150)}
            onChange={(e) => { setQ(e.target.value); setActive(0); setOpen(true); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') { e.preventDefault(); setActive((a) => Math.min(a + 1, res.length - 1)); }
              if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
            }} />
        </label>
        {big && <button className="lk" type="submit">חיפוש<i><Chev /></i></button>}
      </form>
      {open && q && (
        <ul className="sres" id={id} role="listbox" aria-label="תוצאות חיפוש">
          {res.length ? res.map((r, i) => (
            <li key={i} id={`${id}-${i}`} role="option" aria-selected={i === active} className={i === active ? 'on' : ''}
              onMouseDown={(e) => { e.preventDefault(); go(r); }} onMouseEnter={() => setActive(i)}>
              <em>{r.type}</em><span><Mark text={r.title} q={q} /></span>
            </li>
          )) : <li className="none">לא מצאנו תוצאות ל״{q}״. נסו מילה אחרת.</li>}
        </ul>
      )}
      <div className="tg3">חיפושים פופולריים:{POPULAR_SEARCHES.map((t) => (
        <button type="button" key={t} onClick={() => { setQ(t); setOpen(true); }}>{t}</button>
      ))}</div>
    </div>
  );
}

export function SearchModal({ onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, []);
  return (
    <div className="smodal" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="smodal-in" ref={ref} role="dialog" aria-modal="true" aria-label="חיפוש באתר">
        <button className="smodal-x" onClick={onClose} aria-label="סגירת החיפוש"><Close /></button>
        <h2>מה מחפשים היום?</h2>
        <SearchBox autoFocus onPick={onClose} />
      </div>
    </div>
  );
}
