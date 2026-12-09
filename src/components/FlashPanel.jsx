import { useEffect, useRef, useState } from 'react';
import { FLASH } from '../data/content.js';
import { useLocalStorage } from '../lib/hooks.js';
import { usePlayer } from '../lib/player.jsx';
import { Bolt, Close, Pause, Play } from './icons.jsx';

/* Breaking-news feed: opens from the side on "all updates"; can widen to full width. */
export const openFlash = () => window.dispatchEvent(new CustomEvent('teiva-flash'));

const MEDIA = { video: 'וידאו', audio: 'האזנה', image: 'תמונה' };

export default function FlashPanel() {
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(false);
  const [cat, setCat] = useState('הכל');
  const [liked, setLiked] = useLocalStorage('hateiva-flash-likes', []);
  const closeRef = useRef(null);
  const p = usePlayer();

  useEffect(() => {
    const on = () => setOpen(true);
    addEventListener('teiva-flash', on);
    return () => removeEventListener('teiva-flash', on);
  }, []);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement;
    closeRef.current?.focus();
    const k = (e) => e.key === 'Escape' && setOpen(false);
    addEventListener('keydown', k);
    document.documentElement.style.overflow = 'hidden';
    return () => { removeEventListener('keydown', k); document.documentElement.style.overflow = ''; prev?.focus?.(); };
  }, [open]);

  const cats = ['הכל', ...[...new Set(FLASH.map((f) => f.cat))]];
  const list = FLASH.map((f, i) => ({ ...f, i })).filter((f) => cat === 'הכל' || f.cat === cat);

  return (
    <div className={'fp' + (open ? ' open' : '') + (wide ? ' wide' : '')} aria-hidden={!open} inert={!open ? '' : undefined}>
      <div className="fp-bg" onClick={() => setOpen(false)} />
      <aside className="fp-panel" role="dialog" aria-modal="true" aria-label="מבזקים ועדכונים">
        <header className="fp-hd">
          <span className="fp-live"><i />חי</span>
          <h2><Bolt />מבזקים ועדכונים</h2>
          <button className="fp-wide" onClick={() => setWide((w) => !w)} aria-pressed={wide} aria-label={wide ? 'הצגה בצד' : 'הצגה בכל הרוחב'}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{wide ? <path d="M14 4v6h6M10 20v-6H4M14 10l6-6M10 14l-6 6" /> : <path d="M20 10V4h-6M4 14v6h6M20 4l-6 6M4 20l6-6" />}</svg>
          </button>
          <button ref={closeRef} className="fp-x" onClick={() => setOpen(false)} aria-label="סגירה"><Close /></button>
        </header>
        <div className="fp-cats" role="tablist" aria-label="סינון לפי קטגוריה">
          {cats.map((c) => <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <ol className="fp-list">
          {list.map((f) => {
            const isLiked = liked.includes(f.i);
            const key = 'flash' + f.i; const on = p.isOn(key);
            return (
              <li key={f.i} className={'fp-it' + (f.hot ? ' hot' : '')}>
                <div className="fp-meta"><time>{f.time}</time><span className="fp-cat">{f.cat}</span>{f.hot && <span className="fp-hot">מבזק</span>}</div>
                <p>{f.text}</p>
                {f.media && f.media !== 'audio' && (
                  <button className={'fp-media ' + f.media} style={{ backgroundImage: `url('${f.image}')` }} aria-label={`${MEDIA[f.media]}: ${f.text}`}
                    onClick={() => f.media === 'video' && p.toggle({ key, title: f.text, sub: f.cat, len: 90 })}>
                    {f.media === 'video' && <span className="fp-play">{on ? <Pause /> : <Play />}</span>}
                    <em>{MEDIA[f.media]}</em>
                  </button>
                )}
                {f.media === 'audio' && (
                  <button className={'fp-audio' + (on ? ' on' : '')} onClick={() => p.toggle({ key, title: f.text, sub: f.cat, len: 120 })} aria-label={`${on ? 'השהיית' : 'האזנה ל'}${f.text}`}>
                    <span>{on ? <Pause /> : <Play />}</span><i aria-hidden="true">{Array.from({ length: 22 }, (_, j) => <b key={j} style={{ height: 6 + ((j * 7) % 15) + 'px' }} />)}</i><em>2:00</em>
                  </button>
                )}
                <button className={'fp-like' + (isLiked ? ' on' : '')} aria-pressed={isLiked} aria-label={isLiked ? 'ביטול לייק' : 'לייק'}
                  onClick={() => setLiked((l) => (l.includes(f.i) ? l.filter((x) => x !== f.i) : [...l, f.i]))}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" /></svg>
                  <span>{f.likes + (isLiked ? 1 : 0)}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </aside>
    </div>
  );
}
