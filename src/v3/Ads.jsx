import { useEffect, useState } from 'react';
const B = import.meta.env.BASE_URL;
const P = (n) => `${B}img/ad-${n}.webp?v=1`;

// demo creatives (fictional advertisers) until real campaigns arrive
const ADS = {
  w1: { img: P('w1'), brand: 'דרך האבות', title: 'סיורי חורף בעיר העתיקה', text: 'סיורים מודרכים למשפחות ולקבוצות, כל יום חוץ משבת', cta: 'להזמנת סיור', tone: 'blue' },
  w2: { img: P('w2'), brand: 'הדר יודאיקה', title: 'כלי כסף לשולחן השבת', text: 'גביעים, פמוטים ומגשים בעבודת יד · משלוח עד הבית', cta: 'לקטלוג', tone: 'gold' },
  w3: { img: P('w3'), brand: 'שוק טרי', title: 'הסל של שישי עד הדלת', text: 'פירות וירקות טריים בכשרות מהודרת · משלוח חינם מעל 300\u00a0₪', cta: 'להזמנה', tone: 'green' },
  box: { img: P('box'), brand: 'ספרי עולם', title: 'מבצע חורף על ספרי הלכה', text: '20% הנחה על סטים מלאים', cta: 'לחנות', tone: 'blue' },
  r1: { img: P('r1'), brand: 'קול נעים', title: 'אולפן הקלטות מקצועי', text: 'הקלטת שירים, ניגונים ושיעורים', cta: 'לתיאום', tone: 'night' },
  r2: { img: P('r2'), brand: 'נווה תורה', title: 'דירות חדשות בבית שמש', text: 'פרויקט בלב קהילה תורנית · 4-5 חדרים', cta: 'לפרטים', tone: 'gold' },
};
function Creative({ ad, onClick, className }) {
  return (
    <button className={'ad-cr ' + className + ' t-' + ad.tone} onClick={onClick} aria-label={`פרסומת: ${ad.brand}, ${ad.title}`}>
      <span className="ad-ph" style={{ backgroundImage: `url(${ad.img})` }} />
      <span className="ad-tag">פרסומת</span>
      <span className="ad-tx">
        <small>{ad.brand}</small>
        <b>{ad.title}</b>
        <span>{ad.text}</span>
        <em>{ad.cta} ‹</em>
      </span>
    </button>
  );
}

// v3 ad slots: designed placeholders until real campaigns arrive; each opens the advertise form.
function Slot({ size, onClick, className = '' }) {
  return (
    <button className={'ad-slot ' + className} onClick={onClick} aria-label={`מקום לפרסום ${size}, לפרטים על פרסום בתיבה`}>
      <span className="ad-tag">פרסומת</span>
      <span className="ad-in">
        <b>מקום לפרסום</b>
        <small dir="ltr">{size}</small>
        <em>לפרסום בתיבה ‹</em>
      </span>
    </button>
  );
}

export function AdBand({ tone = 'light', slot = 'w1', onClick }) {
  return (
    <aside className={'ad-band ' + tone} aria-label="פרסומת">
      <Creative ad={ADS[slot]} className="wide" onClick={onClick} />
    </aside>
  );
}

export function AdBox({ onClick }) {
  return <Creative ad={ADS.box} className="box" onClick={onClick} />;
}

// only sections with calm side margins; rails show only while the section covers the whole rail height
const RAIL_ZONES = ['vod', 'torah'];
// two skyscrapers in the side margins on wide screens, shown after the hero
export function AdRails({ show, onClick }) {
  const [wide, setWide] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(min-width:1760px)').matches);
  useEffect(() => {
    const m = matchMedia('(min-width:1760px)'); const f = () => setWide(m.matches);
    m.addEventListener('change', f); return () => m.removeEventListener('change', f);
  }, []);
  // only beside selected sections (Hila: not across the whole site)
  const [inZone, setInZone] = useState(false);
  useEffect(() => {
    if (!wide) return;
    let raf = 0;
    const check = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const mid = innerHeight / 2;
      const top = mid - 260 - 24, bot = mid + 340 + 24;
      setInZone(RAIL_ZONES.some((id) => { const el = document.getElementById(id); if (!el) return false; const r = el.getBoundingClientRect(); return r.top <= top && r.bottom >= bot; }));
    }); };
    addEventListener('scroll', check, { passive: true }); addEventListener('resize', check); check();
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', check); removeEventListener('resize', check); };
  }, [wide]);
  if (!wide) return null;
  const vis = show && inZone;
  return (
    <div className={'ad-rails' + (vis ? ' on' : '')} aria-hidden={!vis}>
      <Creative ad={ADS.r1} className="rail r" onClick={onClick} />
      <Creative ad={ADS.r2} className="rail l" onClick={onClick} />
    </div>
  );
}
