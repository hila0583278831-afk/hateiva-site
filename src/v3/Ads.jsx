import { useEffect, useState } from 'react';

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

export function AdBand({ tone = 'light', onClick }) {
  return (
    <aside className={'ad-band ' + tone} aria-label="פרסומת">
      <Slot size="970×250" className="wide" onClick={onClick} />
    </aside>
  );
}

export function AdBox({ onClick }) {
  return <Slot size="300×250" className="box" onClick={onClick} />;
}

// two skyscrapers in the side margins on wide screens, shown after the hero
export function AdRails({ show, onClick }) {
  const [wide, setWide] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(min-width:1640px)').matches);
  useEffect(() => {
    const m = matchMedia('(min-width:1640px)'); const f = () => setWide(m.matches);
    m.addEventListener('change', f); return () => m.removeEventListener('change', f);
  }, []);
  if (!wide) return null;
  return (
    <div className={'ad-rails' + (show ? ' on' : '')} aria-hidden={!show}>
      <Slot size="160×600" className="rail r" onClick={onClick} />
      <Slot size="160×600" className="rail l" onClick={onClick} />
    </div>
  );
}
