import { useEffect, useRef, useState } from 'react';
import { CATEGORIES, CHANNELS, FLASH, IMG, RAV, SHIURIM, STORIES as STORIES_V1, STORIES_V3 } from '../data/content.js';
import { usePlayer } from '../lib/player.jsx';
import { useDismiss } from '../lib/hooks.js';
import { Bolt, Pause } from './icons.jsx';
import { openFlash } from './FlashPanel.jsx';

const B = import.meta.env.BASE_URL;
import { V3 } from '../lib/version.js';
const STORIES = V3 ? STORIES_V3 : STORIES_V1;
// The hero is the designer's artwork (2576×1449). Live parts are hotspots in % of that image.
const W = 2576, H = 1449;
const A = (x, y, w, h) => ({ left: `${(x / W) * 100}%`, top: `${(y / H) * 100}%`, width: `${(w / W) * 100}%`, height: `${(h / H) * 100}%` });

const CARDS_V1 = [[545, 828], [1164, 1461], [1785, 2084]];
// version 3: four channels (kids channel added on the left), spread wider; the layer is scaled .72 so they still fit
const CARDS = V3 ? [[210, 500], [834, 1117], [1458, 1755], [2082, 2381]] : CARDS_V1;
// presenters are their own cut-out images so filters that blur photos only touch them; card, titles and buttons are live layers
const PRES = V3 ? [[210, 532, 585, 417], [834, 536, 585, 417], [1459, 504, 585, 460], [2082, 506, 586, 460]] : [[545, 536, 585, 417], [1165, 504, 585, 460], [1785, 506, 586, 460]];
const CH = V3 ? [{ id: 4, name: 'תיבת הסיפורים', program: 'סיפור לפני השינה: הרועה הקטן', img: 'pres-kids' }, ...CHANNELS.map((c, i) => ({ ...c, img: `pres-${i + 1}` }))]
  : CHANNELS.map((c, i) => ({ ...c, img: `pres-${i + 1}` }));
const BX = V3 ? [285, 909, 1533, 2157] : [545, 1009, 1473, 1937];
const BUBBLES = [[545, 'בית ההוראה', 'rav', 'שאלו את הרב'], [1009, 'פרשת השבוע', 'parasha', 'שיעורים ודברי תורה'], [1473, 'דף יומי', 'daf', 'בשמע ובווידאו'], [1937, 'הלכה יומית', 'halacha', 'הלכה אחת בכל יום']].map((b, i) => [BX[i], ...b.slice(1)]);
// new labels painted over the artwork's bubbles (the artwork says "שיעורי היום" in all three)
// live lines for the hero Torah shortcuts: [badge, one-line teaser, full preview]
const B3LIVE = (day) => ({
  rav: ['לפני 4 דק׳', 'שכחתי להדליק את הפלטה לפני שבת. מה עושים?', 'שאלה חדשה: שכחתי להדליק את הפלטה לפני שבת. מה אפשר לעשות כדי לאכול חם? התשובה המלאה באזור שאל את הרב.'],
  parasha: ['משודר עכשיו', `פרשת ${day?.parasha || 'השבוע'} · הרב כהן`, `שיעור חי בפרשת ${day?.parasha || 'השבוע'} עם הרב כהן, בשידור עכשיו בקול התורה.`],
  daf: ['היום', `${day?.daf || 'הדף היומי'} · 12 דק׳`, `הדף היומי: ${day?.daf || 'הדף של היום'}. שיעור קצר של 12 דקות, בשמע ובווידאו.`],
  halacha: ['תקציר', 'נטילת ידיים: שופכים פעמיים על כל יד', 'נטילת ידיים לסעודה: שופכים מכלי פעמיים על כל יד, ומברכים "על נטילת ידיים" לפני הניגוב.'],
});
const BUB3_SUB = { rav: 'שאלות ותשובות', parasha: 'דברי תורה ושיעורים', daf: 'שיעור יומי קצר', halacha: 'הלכה אחת ביום' };
const BUB_ICON = {
  rav: <svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="17" /><path d="M19 19a5 5 0 1 1 7 4.6c-1.3.6-2 1.6-2 3V29" /><circle cx="24" cy="34.5" r="1.2" /></svg>,
  parasha: <svg viewBox="0 0 48 48"><path d="M10 8h24a5 5 0 0 1 5 5v27H15a5 5 0 0 1-5-5z" /><path d="M10 35a5 5 0 0 1 5-5h24M16 15h16M16 21h12" /><circle cx="10" cy="8" r="3" /><circle cx="39" cy="40" r="3" /></svg>,
  daf: <svg viewBox="0 0 48 48"><path d="M24 12c-4-3-10-4-17-3v28c7-1 13 0 17 3 4-3 10-4 17-3V9c-7-1-13 0-17 3z" /><path d="M24 12v28M12 16h7M12 22h7M12 28h7M29 16h7M29 22h7M29 28h7" /></svg>,
  halacha: <svg viewBox="0 0 48 48"><rect x="11" y="6" width="26" height="36" rx="4" /><path d="M17 14h14M17 20h14M17 26h9" /><path d="M29 31l3 3 6-7" /></svg>,
};
// channels + bubbles were shrunk in the artwork around (MID_X, H) by MID_S; the .hero-mid layer applies the same scale to their hotspots
// version 3: channels smaller and higher (the main story takes their place)
const MID_S = V3 ? 0.72 : 0.86, MID_X = 1460;
const MID_UP = V3 ? 585 : 90;
const mid = ([x, y, w]) => [MID_X + (x - MID_X) * MID_S, H + (y - H) * MID_S - MID_UP, w];
const POP_AT = { wx: [1880, 300, 480], zm: [1880, 236, 480], rav: mid([BX[0], 610, 520]), shiur: [2078, 846, 480], parasha: mid([BX[1], 640, 520]), daf: mid([BX[2], 640, 520]), halacha: mid([BX[3], 640, 520]) };

export function useStoryRotation(len, ms = 7000) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % len), ms);
    return () => clearInterval(t);
  }, [paused, len, ms]);
  return [i, setI, setPaused];
}

export function Intro({ show }) {
  if (!show) return null;
  return (
    <div className="intro" aria-hidden="true">
      <div className="ia">
        <div className="i-box" /><div className="i-slot" />
        <div className="i-wm"><img alt="" src={`${B}img/intro-wm.webp?v=5`} /><img className="wb" alt="" src={`${B}img/intro-wm-blue.webp?v=5`} /></div>
        <div className="i-tag"><img alt="" src={`${B}img/intro-tag.webp?v=5`} /></div>
      </div>
    </div>
  );
}

function ShiurCard({ on, onOpen, style }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % SHIURIM.length), 3800); return () => clearInterval(t);
  }, []);
  const s = SHIURIM[i];
  return (
    <button className={'shc' + (on ? ' on' : '')} style={style} onClick={onOpen} aria-expanded={on} aria-label={`שיעורי היום: ${s.name}, ${s.rav}, ${s.time}. לכל השיעורים`}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5c-.8 0-1.5-.7-1.5-1.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z" /></svg>
      <small>שיעורי היום</small>
      <span key={i} className="shc-in"><b>{s.name}</b><em>{s.rav} · {s.time}</em></span>
    </button>
  );
}

const FLASH_IMG = [IMG.jerusalem, null, IMG.music, null, IMG.books, null, IMG.sufganiyot, null];
function HeroPhone() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => { const t = setInterval(() => setNow(new Date()), 30000); return () => clearInterval(t); }, []);
  const hh = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
  const feed = FLASH.map((f, i) => (
    <a key={i} className={'hp-n' + (f.hot ? ' hot' : '')} href="#news" tabIndex={-1}>
      {FLASH_IMG[i] && <span className="hp-im" style={{ backgroundImage: `url(${FLASH_IMG[i]})` }} />}
      <span className="hp-m"><b>{f.hot ? 'מבזק' : 'עדכון'}</b><time>{f.time}</time></span>
      <span className="hp-t">{f.text}</span>
    </a>
  ));
  return (
    <div className="hp" style={A(70, 446, 428, 934)}>
      <div className="hp-body">
        <i className="hp-btn b1" /><i className="hp-btn b2" /><i className="hp-btn b3" />
        <div className="hp-scr">
          <div className="hp-sb"><span>{hh}</span><i className="hp-island" /><span className="hp-ic"><i /><i /><i /><i /></span></div>
          <div className="hp-hd" role="button" tabIndex={0} aria-label="פתיחת כל המבזקים" onClick={openFlash} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openFlash(); } }}><span><Bolt />מבזקים ועדכונים</span><span className="hp-live"><i />חי</span></div>
          <div className="hp-feed" aria-label="מבזקים ועדכונים">
            <div className="hp-tr">{feed}{feed.map((n) => ({ ...n, key: 'd' + n.key }))}</div>
          </div>
          <ul className="sr-only">{FLASH.map((f, i) => <li key={i}><a href="#news">{f.time} {f.text}</a></li>)}</ul>
          <a className="hp-all" href="#news" onClick={(e) => { e.preventDefault(); openFlash(); }}>לכל העדכונים</a>
          <i className="hp-home" />
        </div>
      </div>
    </div>
  );
}

// version 3: no phone (client), a quiet news board with its own flash content
const BOARD = [
  ['07:42', 'חדשות', 'שינויים בלוחות הזמנים של הקווים הבין עירוניים לקראת סוף השבוע', 'p-news'],
  ['07:20', 'קהילה', 'נפתחה ההרשמה לכולל הערב החדש בשכונת רמות'],
  ['06:58', 'מזג אוויר', 'אובך קל בבוקר, התבהרות בשעות הצהריים'],
  ['06:31', 'תורה', 'סיום מסכת ברכות במעמד רבנים ואלפי לומדים', 'g8'],
  ['06:05', 'צרכנות', 'הוזלה במחירי מוצרי היסוד ברשתות השיווק', 'g7'],
  ['05:40', 'מקומי', 'עבודות תשתית ברחוב הראשי: הסדרי תנועה חדשים', 'g4'],
  ['05:12', 'חינוך', 'משרד החינוך פרסם את לוח החופשות המעודכן'],
  ['04:50', 'חסד', 'מבצע חלוקת סלי מזון לקראת החג יוצא לדרך'],
];
function HeroBoard() {
  const rows = BOARD.map(([t, c, x, im], i) => (
    <a key={i} className={'hb3-r' + (im ? ' im' : '')} href="#news" tabIndex={-1}><time>{t}</time><span>{im && <i className="hb3-im" style={{ backgroundImage: `url(${B}img/${im}.webp)` }} />}<small>{c}</small>{x}</span></a>
  ));
  return (
    <div className="hb3" style={A(70, 236, 428, 1172)}>
      <button className="hb3-hd" onClick={openFlash} aria-label="פתיחת כל המבזקים"><b>מבזקים</b><span><i />עדכון אחרון {BOARD[0][0]}</span></button>
      <div className="hb3-feed"><div className="hb3-tr">{rows}{rows.map((r) => ({ ...r, key: 'd' + r.key }))}</div></div>
      <ul className="sr-only">{BOARD.map(([t, c, x], i) => <li key={i}><a href="#news">{t} {c}: {x}</a></li>)}</ul>
      <a className="hb3-all" href="#news" onClick={(e) => { e.preventDefault(); openFlash(); }}>לכל המבזקים ‹</a>
    </div>
  );
}

function DwPanel({ on, rows }) {
  return (
    <div className={'dw-x' + (on ? ' on' : '')} aria-hidden={!on}>
      <div>{rows.map((r, i) => <div className={'r' + (r.hl ? ' hl' : '')} key={i} style={{ '--i': i }}><span>{r.n}</span><b>{r.t}</b></div>)}</div>
    </div>
  );
}

export default function Hero({ day, weather, onOpenMenu, menuOpen, setMenuOpen }) {
  const [pop, setPop] = useState(null);
  const [intro, setIntro] = useState(() => { try { return !sessionStorage.getItem('teiva-intro'); } catch { return false; } });
  const [story, setStory, pauseStory] = useStoryRotation(STORIES.length);
  const player = usePlayer();
  const popRef = useRef(null);
  const menuRef = useRef(null);
  const dwRef = useRef(null);
  useDismiss(!!pop && pop !== 'wx' && pop !== 'zm', () => setPop(null), popRef);
  useDismiss(pop === 'wx' || pop === 'zm', () => setPop(null), dwRef);
  useDismiss(menuOpen, () => setMenuOpen(false), menuRef);

  useEffect(() => { if (intro) { try { sessionStorage.setItem('teiva-intro', '1'); } catch { /* storage blocked */ } const t = setTimeout(() => setIntro(false), 2800); return () => clearTimeout(t); } }, [intro]);

  const replay = (e) => { e.preventDefault(); setIntro(false); requestAnimationFrame(() => setIntro(true)); };
  const open = (k) => (e) => { e.stopPropagation(); setMenuOpen(false); setPop((p) => (p === k ? null : k)); };

  const POPS = {
    wx: { title: `מזג האוויר ב${weather.city}`, rows: weather.rows },
    zm: { title: `יום ${day.weekday}, ${day.hebDate}`, rows: [
      { n: `הזמן הקרוב: ${day.next.n}`, t: day.next.t, hl: true },
      ...(day.chanukahCandle ? [{ n: day.chanukahCandle, t: day.sunset, hl: true }] : []),
      ...day.zmanim,
      { n: 'כניסת שבת', t: day.candles }, { n: 'צאת השבת', t: day.havdalah },
      { n: 'פרשת השבוע', t: day.parasha }, ...(day.daf ? [{ n: 'דף יומי', t: day.daf }] : []),
    ] },
    rav: { title: 'בית ההוראה', rows: RAV },
    shiur: { title: 'שיעורי היום', rows: SHIURIM.map((s) => ({ n: `${s.name} · ${s.rav}`, t: s.time })) },
    parasha: { title: `פרשת ${day.parasha || 'השבוע'}`, rows: [
      { n: 'דבר תורה קצר על הפרשה', t: '3 דק׳ קריאה', hl: true }, { n: 'שיעור על הפרשה', t: 'שמע · 25 דק׳' },
      { n: 'סיפור לשולחן השבת', t: 'לילדים' }, { n: 'כניסת שבת', t: day.candles }, { n: 'צאת השבת', t: day.havdalah },
    ] },
    daf: { title: `דף יומי${day.daf ? ': ' + day.daf : ''}`, rows: [
      { n: 'שיעור הדף בשמע', t: '45 דק׳', hl: true }, { n: 'שיעור הדף בווידאו', t: '40 דק׳' },
      { n: 'סיכום הדף בקצרה', t: '5 דק׳ קריאה' }, { n: 'חזרה על הדף של אתמול', t: 'שמע' },
    ] },
    halacha: { title: 'הלכה יומית', rows: [
      ...(day.chanukahCandle ? [{ n: 'הלכות חנוכה: ' + day.chanukahCandle, t: 'היום', hl: true }] : []),
      { n: 'ההלכה של היום', t: '2 דק׳ קריאה', hl: !day.chanukahCandle }, { n: 'שאלה ותשובה מבית ההוראה', t: 'חדש' },
      { n: 'לכל ההלכות בנושא', t: 'ארכיון' },
    ] },
  };
  const dwOpen = pop === 'wx' || pop === 'zm';
  const P = pop && !dwOpen && POPS[pop];
  const s = STORIES[story];

  return (
    <header className="stage hero-desk" id="top">
      <picture>
        <source type="image/webp" srcSet={`${B}img/hero-1440.webp?v=7 1440w, ${B}img/hero-2576.webp?v=7 2576w`} sizes="100vw" />
        <img className="bgimg" src={`${B}img/hero-2576.jpg?v=7`} alt="התיבה, אתר הבית של הציבור החרדי" fetchPriority="high" draggable="false" />
      </picture>

      {V3 ? (
        <section className="hl3" style={A(540, 838, 1968, 570)} aria-label="הכתבה הראשית"
          onMouseEnter={() => pauseStory(true)} onMouseLeave={() => pauseStory(false)} onFocus={() => pauseStory(true)} onBlur={() => pauseStory(false)}>
          <a href={s.href || '#news'} {...(s.href ? { target: '_blank', rel: 'noopener' } : {})} className="hl3-main" key={story} style={{ backgroundImage: `url('${s.image}')` }}>
            <span className="hl3-tx" aria-live="polite">
              <em>{s.kicker}</em>
              <b>{s.title}</b>
              <span>{s.excerpt}</span>
              <small><i>לקריאת הכתבה ‹</i>{s.time}{s.source && <> · מקור: {s.source}</>}</small>
            </span>
          </a>
          <div className="hl3-side">
            {STORIES.map((x, i) => i === story ? null : (
              <button key={i} className="hl3-row" onClick={() => setStory(i)} aria-label={`להצגת הכתבה: ${x.title}`}>
                <span className="hl3-th" style={{ backgroundImage: `url('${x.image}')` }} />
                <span className="hl3-rt"><em>{x.kicker}</em><b>{x.title}</b><small>{x.time}</small></span>
              </button>
            ))}
          </div>
        </section>
      ) : (
      <article className="hs wide" style={A(76, 46, 1890, 380)} aria-roledescription="קרוסלה" aria-label="הכתבות הראשיות"
        onMouseEnter={() => pauseStory(true)} onMouseLeave={() => pauseStory(false)} onFocus={() => pauseStory(true)} onBlur={() => pauseStory(false)}>
        <a href="#news" className="hs-img" key={story} style={{ backgroundImage: `url('${s.image}')` }} aria-hidden="true" tabIndex={-1} />
        <div className="hs-tx" key={'t' + story} aria-live="polite"><small>{s.kicker} · {s.time}</small><h2><a href="#news">{s.title}</a></h2><p>{s.excerpt}</p></div>
        <div className="hs-dots" role="tablist" aria-label="בחירת כתבה">
          {STORIES.map((x, i) => (
            <button key={i} role="tab" aria-selected={i === story} className={i === story ? 'on' : ''} aria-label={`כתבה ${i + 1}: ${x.title}`} onClick={() => setStory(i)} />
          ))}
        </div>
        <span className="hs-notch" aria-hidden="true"><i className="c1" /><i className="c2" /></span>
        <a className="hs-btn" href="#news" aria-label="לכתבה המלאה"><span>לכתבה</span><i><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></i></a>
      </article>
      )}

      {V3 ? <HeroBoard /> : <HeroPhone />}
      {/* logo + menu as their own layers, so they stay visible even when the artwork is blocked or still loading */}
      <i className="hero-band" aria-hidden="true" style={A(0, 0, 2576, 462)} />
      {!V3 && <img className="hero-ov" src={`${B}img/n-logo.webp?v=5`} alt="" aria-hidden="true" draggable="false" style={A(2140, 90, 270, 88)} />}
      {!V3 && <img className="hero-ov" src={`${B}img/n-ham.webp`} alt="" aria-hidden="true" draggable="false" style={A(2452, 93, 88, 82)} />}
      {!V3 && <a className="lnk" href="#top" onClick={replay} aria-label="התיבה, הפעלת הפתיחה מחדש" style={A(2140, 90, 270, 88)} />}

      {!V3 && <div className={'dw' + (dwOpen ? ' open' : '')} ref={dwRef} style={dwOpen ? { ...A(2558 - 470, 232, 470, 372), height: 'auto' } : A(2372, 232, 186, 372)}>
        <button className={'dw-d' + (pop === 'zm' ? ' on' : '')} onClick={open('zm')} aria-expanded={pop === 'zm'} aria-label={`יום ${day.weekday} ${day.hebDayMonth}, לכל זמני היום`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 9.5h17M8 3v4M16 3v4" /></svg>
          <small>יום {day.weekday}</small><b>{day.hebDayMonth}</b><em>{day.next.n} {day.next.t}</em>
        </button>
        <DwPanel on={pop === 'zm'} rows={POPS.zm.rows} />
        <i className="dw-sep" />
        <button className={'dw-w' + (pop === 'wx' ? ' on' : '')} onClick={open('wx')} aria-expanded={pop === 'wx'} aria-label={`מזג האוויר: ${weather.now}, לתחזית המלאה`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" /></svg>
          <b>{weather.now}</b><small>{weather.city}</small>
        </button>
        <DwPanel on={pop === 'wx'} rows={POPS.wx.rows} />
        {dwOpen && <button className="dw-close" onClick={() => setPop(null)} aria-label="סגירה">×</button>}
      </div>}

      {!V3 && <ShiurCard on={pop === 'shiur'} onOpen={open('shiur')} style={A(2372, 626, 186, 200)} />}

      <div className="hero-mid">
      {CH.map((c, i) => {
        const [cx, circ] = CARDS[i];
        const key = 'ch' + c.id; const on = player.isOn(key);
        return [
          <i key={'c' + i} className="chc" aria-hidden="true" style={A(cx, 740, 585, 393)} />,
          <img key={'p' + i} className="chp" src={`${B}img/${c.img}.webp?v=2`} alt="" aria-hidden="true" draggable="false" style={A(...PRES[i])} />,
          <div key={'t' + i} className="ch-t" aria-hidden="true" style={V3 ? A(cx, 880, 585, 185) : A(cx, 935, 585, 185)}><b>{c.name}</b><span>לכל שידורי הערוץ ‹</span></div>,
          <a key={'l' + i} className="lnk" href="#vod" aria-label={`${c.name}, לכל שידורי הערוץ`} style={A(cx, 740, 585, 393)} />,
          <button key={'b' + i} className={'pbtn' + (on ? ' on' : '')} aria-pressed={on} aria-label={`${on ? 'השהיית' : 'השמעת'} ${c.name}`}
            onClick={() => player.toggle({ key, title: c.name, sub: c.program, live: true })} style={A(circ - 66, 780, 132, 132)}>
            <span className={'pp' + (on ? '' : ' chev')}>{on ? <Pause /> : <svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg>}</span>
          </button>,
          <button key={'n' + i} className={'onair now' + (on ? ' on' : '')} onClick={() => player.toggle({ key, title: c.name, sub: c.program, live: true })} aria-label={`עכשיו ב${c.name}: ${c.program}`} style={V3 ? A(cx + 60, 1068, 465, 46) : A(cx + 6, 1146, 470, 52)}><i />{c.program}</button>,
        ];
      })}

      {BUBBLES.map(([x, t, k, sub], i) => (
        V3 ? <a key={i} className={'bub3 bub3-' + k} href={k === 'rav' ? '#rav' : '#torah-q'} aria-label={`${k === 'rav' ? 'שאל את הרב' : t}: ${B3LIVE(day)[k][2]}`} style={A(x - 3, 1226, 440, 96)}>
          <i aria-hidden="true">{BUB_ICON[k]}</i><span className="b3t"><b>{k === 'rav' ? 'שאל את הרב' : t}<em className={'b3live' + (k === 'parasha' ? ' on' : '')}>{B3LIVE(day)[k][0]}</em></b><small>{B3LIVE(day)[k][1]}</small></span><span className="b3pop" aria-hidden="true"><em>{B3LIVE(day)[k][0]}</em>{B3LIVE(day)[k][2]}</span><span className="b3go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></span>
        </a> : <button key={i} className="hit bub" onClick={open(k)} aria-expanded={pop === k} aria-label={`${t}, ${sub}`} style={A(x, 1222, 434, 128)}>
          <span className="bub-in" aria-hidden="true"><b>{t}<small>{sub}</small></b><i>{BUB_ICON[k]}</i></span>
        </button>
      ))}
      </div>

      {!V3 && <button className="hit" onClick={(e) => { e.stopPropagation(); setPop(null); onOpenMenu(); }} aria-expanded={menuOpen} aria-controls="main-menu" aria-label="תפריט" style={A(2452, 93, 88, 74)} />}
      {menuOpen && (
        <nav className="menu" id="main-menu" ref={menuRef} aria-label="תפריט ראשי" style={A(1960, 200, 440, 560)}>
          {CATEGORIES.map((c) => <a key={c.label} href={c.href} onClick={() => setMenuOpen(false)}>{c.label}</a>)}
        </nav>
      )}

      {P && (
        <div className="pop" role="dialog" aria-label={P.title} ref={popRef}
          style={{ left: `${(POP_AT[pop][0] / W) * 100}%`, top: `${(POP_AT[pop][1] / H) * 100}%`, width: `${(POP_AT[pop][2] / W) * 100}%` }}>
          <h3><span>{P.title}</span><button onClick={() => setPop(null)} aria-label="סגירה">×</button></h3>
          {P.rows.map((r, i) => <div className={'r' + (r.hl ? ' hl' : '')} key={i}><span>{r.n}</span><b>{r.t}</b></div>)}
        </div>
      )}
      <Intro show={intro} />
    </header>
  );
}
