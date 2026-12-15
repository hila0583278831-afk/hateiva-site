import { useEffect, useState } from 'react';
import { CHANNELS, FLASH, RAV, SHIURIM, STORIES as STORIES_V1, STORIES_V3 } from '../data/content.js';
import { usePlayer } from '../lib/player.jsx';
import { Bolt, Close, Pause } from './icons.jsx';
import { openFlash } from './FlashPanel.jsx';
import { Intro, useStoryRotation } from './Hero.jsx';

const B = import.meta.env.BASE_URL;
import { V3 } from '../lib/version.js';
const STORIES = V3 ? STORIES_V3 : STORIES_V1;
import { CatNav } from './icons.jsx';

function Sheet({ title, rows, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = ''; };
  }, []);
  return (
    <div className="sheet-wrap" onClick={onClose}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="sheet-hd"><h3>{title}</h3><button onClick={onClose} aria-label="סגירה" autoFocus><Close /></button></div>
        {rows.map((r, i) => <div className="r" key={i}><span>{r.n}</span><b>{r.t}</b></div>)}
      </div>
    </div>
  );
}

export default function MobileHero({ day, weather, onOpenMenu }) {
  const [sheet, setSheet] = useState(null);
  const [story, setStory] = useStoryRotation(STORIES.length);
  const [intro, setIntro] = useState(() => { try { return !sessionStorage.getItem('teiva-intro'); } catch { return false; } });
  const player = usePlayer();
  useEffect(() => { if (intro) { try { sessionStorage.setItem('teiva-intro', '1'); } catch { /* storage blocked */ } const t = setTimeout(() => setIntro(false), 2800); return () => clearTimeout(t); } }, [intro]);

  const SHEETS = {
    wx: { title: `מזג האוויר ב${weather.city}`, rows: weather.rows },
    zm: { title: `זמני היום · ${day.city}`, rows: day.zmanim },
    rav: { title: 'בית ההוראה', rows: RAV },
    shiur: { title: 'שיעורי היום', rows: SHIURIM.map((s) => ({ n: `${s.name} · ${s.rav}`, t: s.time })) },
  };
  const s = STORIES[story];

  return (
    <header className="mhero" id="top">
      <div className="mh-bar">
        {!V3 && <button className="mh-ham" onClick={onOpenMenu} aria-label="תפריט" aria-controls="main-menu"><img src={`${B}img/n-ham.webp`} alt="" /></button>}
        <a href="#top" className="mh-logo" onClick={(e) => { e.preventDefault(); setIntro(false); requestAnimationFrame(() => setIntro(true)); }}>
          <img src={`${B}img/n-logo.webp?v=5`} alt="התיבה, אתר הבית של הציבור החרדי" fetchPriority="high" />
        </a>
        <div className="mh-side">
          <button className="mh-date" onClick={() => setSheet('zm')} aria-label={`יום ${day.weekday} ${day.hebDayMonth}, זמני היום`}>
            <span>יום {day.weekday}</span><b>{day.hebDayMonth}</b>
          </button>
          <button className="mh-wx" onClick={() => setSheet('wx')} aria-label={`מזג האוויר ${weather.now}`}>
            <img src={`${B}img/n-sun.webp`} alt="" /><b>{weather.now}</b>
          </button>
        </div>
      </div>

      {V3 && <CatNav className="v3-nav v3-mob" />}
      <div className="mh-times" aria-label="זמנים">
        <div><small>הזמן הקרוב</small><b>{day.next.t}</b><span>{day.next.n}</span></div>
        {day.chanukahCandle
          ? <div><small>נר חנוכה</small><b>{new Date().getDay() === 5 ? day.candles : day.sunset}</b><span>{day.chanukahCandle.replace('חנוכה: ', '')}</span></div>
          : <div><small>כניסת שבת</small><b>{day.candles}</b><span>{day.city}</span></div>}
        <div><small>פרשת השבוע</small><b>{day.parasha}</b><span>שבת קודש</span></div>
        <div><small>צאת השבת</small><b>{day.havdalah}</b><span>{day.city}</span></div>
      </div>

      <article className="mh-story" aria-label="הכתבה הראשית">
        <a href="#news" className="mh-story-img" key={story} style={{ backgroundImage: `url('${s.image}')` }} aria-hidden="true" tabIndex={-1} />
        <div className="mh-story-txt" key={'t' + story}>
          <small>{s.kicker} · {s.time}</small>
          <h2><a href="#news">{s.title}</a></h2>
        </div>
        <div className="dots" role="tablist" aria-label="בחירת כתבה">
          {STORIES.map((x, i) => <button key={i} role="tab" aria-selected={i === story} className={i === story ? 'on' : ''} aria-label={`כתבה ${i + 1}`} onClick={() => setStory(i)} />)}
        </div>
      </article>

      <div className="mh-channels" aria-label="ערוצי שידור">
        {CHANNELS.map((c) => {
          const key = 'ch' + c.id; const on = player.isOn(key);
          return (
            <div className="mh-ch" key={c.id}>
              <img src={`${B}img/${c.card}.webp`} alt="" loading="lazy" />
              <a href="#vod" className="mh-ch-link" aria-label={`${c.name}, לכל שידורי הערוץ`} />
              <button className={'mh-play' + (on ? ' on' : '')} aria-pressed={on} aria-label={`${on ? 'השהיית' : 'השמעת'} ${c.name}`}
                onClick={() => player.toggle({ key, title: c.name, sub: c.program, live: true })}>{on && <Pause />}</button>
              {on && <span className="onair"><i />משודר עכשיו</span>}
            </div>
          );
        })}
      </div>

      <div className="mh-bubbles">
        <button onClick={() => setSheet('rav')} aria-label="בית ההוראה, שאל את הרב"><img src={`${B}img/n-b1.webp`} alt="" /></button>
        <button onClick={() => setSheet('shiur')} aria-label="שיעורי היום"><img src={`${B}img/n-b2.webp`} alt="" /></button>
      </div>

      <section className="mh-flash" aria-label="מבזקים ועדכונים">
        <div className="fh" role="button" tabIndex={0} aria-label="פתיחת כל המבזקים" onClick={openFlash} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFlash(); } }}><span><Bolt />מבזקים ועדכונים</span></div>
        <ul>
          {FLASH.slice(0, 5).map((f, i) => (
            <li key={i}><a href="#news"><time>{f.time}</time><span>{f.hot && <em>חם</em>}{f.text}</span></a></li>
          ))}
        </ul>
        <a className="mh-flash-all" href="#news" onClick={(e) => { e.preventDefault(); openFlash(); }}>לכל העדכונים</a>
      </section>

      {sheet && <Sheet {...SHEETS[sheet]} onClose={() => setSheet(null)} />}
      <Intro show={intro} />
    </header>
  );
}
