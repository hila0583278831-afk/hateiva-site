import { useEffect, useRef, useState } from 'react';
import * as C from '../data/content.js';
import { fmt, usePlayer } from '../lib/player.jsx';
import { useInView, useLocalStorage } from '../lib/hooks.js';
import { CAT_ICON, Check, Chev, Next, Pause, Play, Prev, Share, WhatsApp } from './icons.jsx';
import { SearchBox } from './Search.jsx';
import { V3 } from '../lib/version.js';
import { bg, CountUp, Hd, Modal, Scaler } from './ui.jsx';

const PlayBtn = ({ on, label, onClick, className = 'pbtn2' }) => (
  <button type="button" className={className + (on ? ' on' : '')} aria-pressed={on} aria-label={(on ? 'השהיית ' : 'השמעת ') + label}
    onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); }}>{on ? <Pause /> : <Play />}</button>
);

/* ---------- search ---------- */


export function SearchSection() {
  return (
    <section className="blk bsr" id="search" aria-label="חיפוש וקטגוריות">
      <div className="in">
        <SearchBox />
        {!V3 && <nav className="cat-row" aria-label="קטגוריות">
          {C.CATEGORIES.map((c) => (
            <a key={c.label} href={c.href} className="cat-i"><i aria-hidden="true"><svg viewBox="0 0 24 24">{CAT_ICON[c.label]}</svg></i><span>{c.label}</span></a>
          ))}
        </nav>}
      </div>
    </section>
  );
}

/* ---------- everything comes out of the box ---------- */
export function BoxSection() {
  const [ref, seen] = useInView({ threshold: 0.25 });
  return (
    <section className={'blk bx' + (seen ? ' run' : '')} id="box" ref={ref} aria-label="הכל יוצא מהתיבה">
      <Scaler w={1240} h={900}>
        <div className="st">
          <h2>הכל יוצא מהתיבה</h2>
          <div className="sub">חדשות, תורה, מוזיקה, וידאו ועוד, כולם נפתחים מכאן</div>
          <div className="glow" />
          <svg className="bxs bk" viewBox="0 0 600 500" aria-hidden="true"><rect x="74" y="150" width="452" height="64" rx="10" fill="#0A1F7A" /></svg>
          <svg className="bxs lidl" viewBox="0 0 600 500" aria-hidden="true"><g className="lid"><rect x="56" y="132" width="488" height="50" rx="16" fill="#FF6130" /><rect x="56" y="168" width="488" height="14" rx="7" fill="#E04A1C" /></g></svg>
          <svg className="bxs bf" viewBox="0 0 600 500" aria-hidden="true"><rect x="56" y="184" width="488" height="262" rx="34" fill="#FF6130" /><path d="M404 440 L440 440 L418 492 Z" fill="#FF6130" /><path d="M196 268 L404 268 L372 322 L228 322 Z" fill="#fff" /></svg>
          {C.BOX_CARDS.map((f) => (
            <span key={f.label} className="fc img" style={{ ...bg(f.image), '--x': f.x + 'px', '--y': f.y + 'px', '--z': f.z + 'px', '--ry': f.ry + 'deg', '--rx': f.rx + 'deg', '--d': f.d + 's' }}><em>{f.label}</em></span>
          ))}
        </div>
      </Scaler>
    </section>
  );
}

/* ---------- "what are you looking for today?" collage ---------- */
export function CollageSection() {
  return (
    <section className="blk b1" id="explore" aria-label="מה מחפשים היום?">
      <Scaler w={1240} h={780}>
        <div className="cg">
          {C.COLLAGE.map((p, i) => (
            <a key={i} className="cp img" href={p.href} style={{ left: p.l, top: p.t, width: p.w, height: p.h, ...bg(p.image) }} aria-label={p.label}><em>{p.label}</em></a>
          ))}
          <h2 className="ct1">מה מחפשים</h2><h2 className="ct2">היום?</h2>
          <svg className="ring" style={{ left: 60, top: 300 }} viewBox="0 0 230 90" fill="none" stroke="#fff" strokeWidth="2" aria-hidden="true"><ellipse cx="115" cy="45" rx="110" ry="40" /><ellipse cx="115" cy="45" rx="60" ry="40" /><ellipse cx="115" cy="45" rx="110" ry="14" /></svg>
          <div className="sm" style={{ left: 40, top: 700 }}>התיבה מחברת אותך לכל מה שחשוב:<br />חדשות, תורה, מוזיקה ומשפחה, במקום אחד.</div>
          <div className="sm" style={{ right: 40, top: 30, fontSize: 17 }}>התיבה · עולם התוכן</div>
        </div>
      </Scaler>
    </section>
  );
}

/* ---------- news bento ---------- */
export function NewsSection() {
  const N = C.NEWS;
  const [tick, setTick] = useState(0);
  useEffect(() => { const t = setInterval(() => setTick((x) => (x + 1) % C.FLASH.length), 4000); return () => clearInterval(t); }, []);
  return (
    <section className="blk b0" id="news" aria-label="חדשות">
      <div className="in">
        <div className="bn" data-reveal>
          <div className="t1"><small>{N.live.kicker}</small><b>{N.live.title}</b><i className="live-dot" /></div>
          <a className="t2" href="#news"><small>{N.urgent.kicker}</small><h3>{N.urgent.title}</h3></a>
          <div className="t3" aria-live="polite"><small>{N.count.kicker}</small><b>{N.count.title}</b><span className="t3-tick" key={tick}>{C.FLASH[tick].time} · {C.FLASH[tick].text}</span></div>
          <a className="t4 img" href="#news" style={bg(N.lead.image)}><span className="tg">{N.lead.tag}</span><div className="cap"><h3>{N.lead.title}</h3><small>{N.lead.cat}</small></div></a>
          <a className="t5" href="#news"><small>{N.feature.cat}</small><h3>{N.feature.title}</h3><p>{N.feature.text}</p></a>
          <a className="t6 img" href="#news" style={bg(N.side1.image)}><div><small>{N.side1.cat}</small><h3>{N.side1.title}</h3></div></a>
          <a className="t7 img" href="#news" style={bg(N.side2.image)}><div><small>{N.side2.cat}</small><h3>{N.side2.title}</h3></div></a>
          <a className="t8" href="#news"><span>{N.more}</span>לכל החדשות<i><Chev /></i></a>
        </div>
      </div>
    </section>
  );
}

/* ---------- stats ---------- */
export function StatsSection() {
  const [ref, seen] = useInView({ threshold: 0.25 });
  return (
    <section className="blk bs2" id="stats" aria-label="התיבה במספרים" ref={ref}>
      <div className="in">
        <p className="sx-k" data-reveal>התיבה במספרים</p>
        <ul className="sx">
          {C.STATS.map((s, i) => (
            <li key={i} data-reveal style={{ '--d': i * 0.1 + 's' }}>
              <span className="sx-img img" style={bg(s.image)} aria-hidden="true" />
              <b className="sx-n"><bdi>{s.text || <CountUp value={s.value} decimals={s.decimals} suffix={s.suffix} run={seen} />}</bdi> {s.unit}</b>
              <span className="sx-d">{s.desc}</span>
            </li>
          ))}
        </ul>
        <div className="tr0" data-reveal><i><Check /></i>כל תוכן בתיבה עובר ועדת תוכן, ורק אחר כך עולה לאוויר</div>
      </div>
    </section>
  );
}

/* ---------- shorts + viewer ---------- */
function ShortsViewer({ start, onClose }) {
  const [i, setI] = useState(start);
  const [paused, setPaused] = useState(false);
  const s = SHORTS_LIST[i];
  const next = () => (i + 1 < SHORTS_LIST.length ? setI(i + 1) : onClose());
  useEffect(() => {
    const k = (e) => { if (e.key === 'ArrowLeft') next(); if (e.key === 'ArrowRight') setI(Math.max(0, i - 1)); if (e.key === ' ') { e.preventDefault(); setPaused((p) => !p); } };
    document.addEventListener('keydown', k);
    return () => document.removeEventListener('keydown', k);
  }, [i]);
  return (
    <Modal label="צפייה בשורטס" onClose={onClose} className="shorts-modal">
      <div className={'sv' + (paused ? ' paused' : '')}>
        <div className="sv-bars">{SHORTS_LIST.map((_, j) => <i key={j} className={j < i ? 'done' : j === i ? 'now' : ''}>{j === i && <b key={i} onAnimationEnd={next} />}</i>)}</div>
        <div className="sv-img" key={i} style={bg(s.image)} />
        <div className="sv-cap"><small>שורטס · {s.dur}</small><h3>{s.title}</h3></div>
        <button className="sv-nav sv-prev" onClick={() => setI(Math.max(0, i - 1))} aria-label="הקודם" />
        <button className="sv-nav sv-next" onClick={next} aria-label="הבא" />
        <button className="sv-pp" onClick={() => setPaused((p) => !p)} aria-label={paused ? 'המשך' : 'השהיה'}>{paused ? <Play /> : <Pause />}</button>
      </div>
    </Modal>
  );
}

// v3: compact row of 7 shorts (Hila: much narrower, show more below)
const SHORTS_V3_IMG = { 1: `${import.meta.env.BASE_URL}img/p-story.webp` };
function ShortsRow({ onOpen }) {
  return (
    <div className="in"><div className="shr">
      {C.SHORTS.slice(0, 7).map((s, i) => (
        <button key={i} className="shr-c" onClick={() => onOpen(i)} aria-label={`${s.title}, ${s.dur}`} data-reveal style={{ '--d': i * 0.05 + 's' }}>
          <span className="shr-img" style={bg(SHORTS_V3_IMG[i] || s.image)} />
          <span className="shr-play" aria-hidden="true"><Play /></span>
          <span className="shr-cap"><b>{s.title}</b><em>{s.dur}</em></span>
        </button>
      ))}
    </div></div>
  );
}

// v3: 7 shorts, smaller cards so all of them fit across (same concave motion)
const SHORTS_LIST = V3 ? C.SHORTS.slice(0, 7).map((x, i) => (SHORTS_V3_IMG[i] ? { ...x, image: SHORTS_V3_IMG[i] } : x)) : C.SHORTS;
function ShortsArc({ onOpen }) {
  const stage = useRef(null);
  const cards = useRef([]);
  const st = useRef({ pos: 0, target: 0, drag: null, moved: 0, hover: false, vis: false });
  const N = SHORTS_LIST.length;
  useEffect(() => {
    const el = stage.current; if (!el) return;
    const S = st.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf, last = performance.now(), idle = 0, geo;
    const measure = () => {
      const vw = el.clientWidth;
      const s = V3 ? Math.min(1, vw / 1240) : Math.min(1, Math.max(vw / 1500, (vw * 0.56) / 280));
      const W = (V3 ? 140 : 280) * (V3 && vw < 760 ? 1 : s), G = (V3 ? 14 : 18) * s, R = (V3 ? 900 : 1050) * s;
      geo = { W, R, step: 2 * Math.asin((W + G) / 2 / R), px: W + G };
      el.style.setProperty('--sw', W + 'px');
      el.style.perspective = 1500 * s + 'px';
    };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    const io = new IntersectionObserver(([e]) => { S.vis = e.isIntersecting; }); io.observe(el);
    const tick = (now) => {
      const dt = Math.min(64, now - last); last = now;
      if (!S.drag && !S.hover && S.vis && !reduce) { idle += dt; if (idle > 3200) { idle = 0; S.target = Math.round(S.target) + 1; } } else idle = 0;
      if (!S.drag) S.pos += (S.target - S.pos) * (reduce ? 1 : 1 - Math.pow(0.0025, dt / 1000));
      const { R, step } = geo;
      cards.current.forEach((c, i) => {
        if (!c) return;
        let rel = ((i - S.pos) % N + N) % N; if (rel >= N / 2) rel -= N;
        const th = -rel * step;
        const x = R * Math.sin(th), z = R * (1 - Math.cos(th));
        const a = Math.abs(rel);
        c.style.transform = `translate3d(calc(-50% + ${x.toFixed(1)}px),-50%,${z.toFixed(1)}px) rotateY(${(-th * 180 / Math.PI).toFixed(2)}deg)`;
        c.style.opacity = V3 ? (a > N / 2 - 0.25 ? Math.max(0, (N / 2 - a) * 4) : 1) : (a > N / 2 - 1 ? Math.max(0, N / 2 - a) : 1);
        c.style.zIndex = 100 - Math.round(a * 10);
        c.style.setProperty('--dim', Math.min(0.55, a * 0.16).toFixed(3));
        c.classList.toggle('on', a < 0.5);
        c.tabIndex = a < 0.5 ? 0 : -1;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const down = (e) => { S.drag = { x: e.clientX, p: S.pos }; S.moved = 0; };
    const move = (e) => { if (!S.drag) return; const dx = e.clientX - S.drag.x; S.moved = Math.max(S.moved, Math.abs(dx)); S.pos = S.drag.p - dx / geo.px; };
    const up = () => { if (!S.drag) return; S.drag = null; S.target = Math.round(S.pos); };
    el.addEventListener('pointerdown', down); addEventListener('pointermove', move); addEventListener('pointerup', up); addEventListener('pointercancel', up);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); el.removeEventListener('pointerdown', down); removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up); };
  }, []);
  const go = (d) => { const S = st.current; S.target = Math.round(S.target) + d; };
  const click = (i) => (e) => {
    e.preventDefault(); const S = st.current;
    if (S.moved > 6) return;
    let rel = ((i - S.pos) % N + N) % N; if (rel >= N / 2) rel -= N;
    if (Math.abs(rel) < 0.5) onOpen(i); else S.target = Math.round(S.pos + rel);
  };
  return (
    <div className="arc" onMouseEnter={() => { st.current.hover = true; }} onMouseLeave={() => { st.current.hover = false; }}
      onKeyDown={(e) => { if (e.key === 'ArrowLeft') go(1); if (e.key === 'ArrowRight') go(-1); }}>
      <div className="arc-stage" ref={stage}>
        {SHORTS_LIST.map((s, i) => (
          <a key={i} ref={(el) => { cards.current[i] = el; }} className="arc-card" href="#shorts" onClick={click(i)} aria-label={`${s.title}, ${s.dur}`} draggable="false">
            <span className="arc-img" style={bg(s.image)} />
            <span className="arc-play" aria-hidden="true"><Play /></span>
            <span className="arc-cap"><h3>{s.title}</h3><em>{s.dur}</em></span>
          </a>
        ))}
      </div>
      <div className="arc-nav">
        <button onClick={() => go(-1)} aria-label="השורט הקודם" className="r"><Chev color="#fff" /></button>
        <button onClick={() => go(1)} aria-label="השורט הבא"><Chev color="#fff" /></button>
      </div>
    </div>
  );
}

export function ShortsSection() {
  const [open, setOpen] = useState(null);
  return (
    <section className="blk Bl b2" id="shorts" aria-label="שורטס">
      <div className="in">
        <Hd title="Shorts" more="עוד שורטס" href="#shorts" />
      </div>
      <ShortsArc onOpen={setOpen} />
      {open != null && <ShortsViewer start={open} onClose={() => setOpen(null)} />}
    </section>
  );
}

/* ---------- VOD ---------- */
function VodV3() {
  const p = usePlayer();
  const [tab, setTab] = useState(0);
  const F = C.VOD_V3.featured;
  const card = (v, i, big) => {
    const key = 'vod3-' + i; const on = p.isOn(key);
    const go = (e) => { e.preventDefault(); p.toggle({ key, title: v.title, sub: v.kind, len: v.sec }); };
    return (
      <a key={i} href="#vod" className={'v3c' + (big ? ' big' : '') + (on ? ' on' : '')} onClick={go} data-reveal style={{ '--d': i * 0.07 + 's' }} aria-label={`${on ? 'השהיית' : 'צפייה ב'}${v.title}, ${v.len}`}>
        <span className="v3c-img" style={{ backgroundImage: `url(${v.image})` }} />
        <span className="v3c-top"><span className="v3c-kind">{v.kind}</span><span className="v3c-len" dir="ltr">{v.len}</span></span>
        <span className="v3c-tx">
          <small>{v.sub}</small>
          <b>{v.title}</b>
          {big && <span className="v3c-p">{v.text}</span>}
          {big && <span className="v3c-eps" aria-hidden="true">{Array.from({ length: v.eps }, (_, k) => <i key={k} className={k < v.ep - 1 ? 'done' : k === v.ep - 1 ? 'now' : ''} />)}<em>פרק {v.ep} מתוך {v.eps}</em></span>}
        </span>
        <span className="vx-notch" aria-hidden="true"><i className="c1" /><i className="c2" />
          <span className="vx-btn"><i>{on ? <Pause /> : <svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>}</i></span>
        </span>
      </a>
    );
  };
  return (
    <section className="blk vx v3x" id="vod" aria-label="VOD">
      <div className="in">
        <div className="v3x-hd" data-reveal>
          <span className="vx-badge" aria-hidden="true"><i /><b>VOD</b></span>
          <h2 className="v3x-t">צפייה <em>מתי שנוח לכם</em></h2>
          <a className="lk" href="#vod">לכל התכנים<i><Chev /></i></a>
        </div>
        <div className="v3x-tabs" role="tablist" aria-label="תכנים נבחרים" data-reveal>
          {C.VOD_V3_TABS.map((t, i) => (
            <button key={t.label} role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>
              {i === 0 && <span className="v3x-star" aria-hidden="true">★</span>}{t.label}<small>{t.n}</small>
            </button>
          ))}
        </div>
        <div className="v3x-g" key={tab}>
          {card(F, 0, true)}
          <div className="v3x-side">{C.VOD_V3.list.map((v, i) => card(v, i + 1, false))}</div>
        </div>
      </div>
    </section>
  );
}

export function VodSection() {
  const p = usePlayer();
  if (V3) return <VodV3 />;
  return (
    <section className="blk vx" id="vod" aria-label="VOD">
      <div className="in">
        <div className="hd vx-hd" data-reveal>
          <div className="vx-hl">
            <span className="vx-badge" aria-hidden="true"><i /><b>VOD</b></span>
            <h2 className="vx-t">צפייה <em>מתי שנוח לכם</em></h2>
            <p className="vx-s">תוכניות, סדרות ושיעורים בווידאו. בוחרים, לוחצים, צופים.</p>
          </div>
          <a className="lk" href="#vod">לכל התכנים<i><Chev /></i></a>
        </div>
        <div className="vx-g">
          {C.VOD.list.map((v, i) => {
            const key = 'vod' + i; const on = p.isOn(key);
            const go = (e) => { e.preventDefault(); p.toggle({ key, title: v.title, sub: v.sub, len: v.sec }); };
            return (
              <a key={i} href="#vod" className={'vx-c' + (on ? ' on' : '')} onClick={go} data-reveal style={{ '--d': i * 0.08 + 's' }} aria-label={`${on ? 'השהיית' : 'צפייה ב'}${v.title}, ${v.len}`}>
                <span className="vx-img img" style={bg(v.image)} />
                <span className="vx-tx"><small>{v.sub} · {v.len}</small><b>{v.title}</b></span>
                <span className="vx-notch" aria-hidden="true"><i className="c1" /><i className="c2" />
                  <span className="vx-btn"><i>{on ? <Pause /> : <svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>}</i></span>
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- podcasts ---------- */
const Headphones = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 15v-3a8 8 0 0 1 16 0v3" /><rect x="3" y="14" width="4.5" height="7" rx="1.6" /><rect x="16.5" y="14" width="4.5" height="7" rx="1.6" /></svg>
);
// v3 home: ribbon + 5 cards with arrows; the full library with categories stays for the inner page
function PodcastsV3() {
  const p = usePlayer();
  const [likes, setLikes] = useLocalStorage('hateiva-pod-likes', []);
  const [page, setPage] = useState(0);
  const N = C.PODCASTS.length, per = 5;
  const show = Array.from({ length: Math.min(per, N) }, (_, k) => ({ ...C.PODCASTS[(page + k) % N], i: (page + k) % N }));
  const ribbon = [...C.PODCASTS, ...C.PODCASTS];
  return (
    <section className="blk pz pz3" id="podcasts" aria-label="פודקאסטים">
      <div className="in pz3-hd" data-reveal>
        <div><h2 className="pz3-t">ספריית הפודקאסטים <em>של הציבור החרדי</em></h2>
        <p className="pz3-s">שיחות, סיפורים ושיעורים להאזנה בדרך, בבית ובמטבח.</p></div>
        <div className="pz3-nav">
          <button onClick={() => setPage((x) => (x - 1 + N) % N)} aria-label="הקודם" className="r"><Chev color="#fff" /></button>
          <button onClick={() => setPage((x) => (x + 1) % N)} aria-label="הבא"><Chev color="#fff" /></button>
          <a className="lk" href="#podcasts">לכל הפודקאסטים<i><Chev /></i></a>
        </div>
      </div>
      <div className="pz-rb">
        <b className="pz-rb-h">יוצרים<br />נבחרים <span aria-hidden="true">←</span></b>
        <div className="pz-rb-m"><div className="pz-rb-tr">
          {ribbon.map((x, j) => (
            <button key={j} tabIndex={j < N ? 0 : -1} aria-hidden={j >= N} onClick={() => setPage(j % N)}>
              <i className="img" style={bg(x.image)} /><span>#{x.show}</span>
            </button>
          ))}
        </div></div>
      </div>
      <div className="in">
        <div className="pz-g pz3-g" key={page}>
          {show.map((x) => {
            const key = 'pod' + x.i; const on = p.isOn(key); const liked = likes.includes(x.i);
            const item = { key, title: `${x.show} | ${x.ep}`, sub: x.cat, len: parseInt(x.len) * 60 };
            return (
              <article key={x.i} className={'pz-c' + (on ? ' on' : '')} style={{ '--c': C.POD_CATS[x.cat] }}>
                <div className="pz-top">
                <a href="#podcasts" className="pz-cv" onClick={(e) => { e.preventDefault(); p.toggle(item); }} aria-label={`${on ? 'השהיית' : 'האזנה ל'}${x.show}, ${x.ep}`}>
                  <span className="pz-img img" style={bg(x.image)} />
                  <span className="pz-brand pz3-cat">{x.cat}</span>
                  <span className="pz-name">{x.show}</span>
                  <span className="pz-pl pz3-hp" aria-hidden="true">{on ? <Pause /> : <Headphones />}</span>
                  {p.isCurrent(key) && <span className="pz-prog"><i style={{ width: `${(p.pos / item.len) * 100}%` }} /></span>}
                </a>
                <button className={'pz-like' + (liked ? ' on' : '')} aria-pressed={liked} aria-label={liked ? 'הסרה מהאהובים' : 'הוספה לאהובים'}
                  onClick={() => setLikes((l) => (l.includes(x.i) ? l.filter((k) => k !== x.i) : [...l, x.i]))}>
                  <svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" /></svg>
                </button>
                </div>
                <div className="pz-tx">
                  <h4>{x.show} | {x.ep}</h4>
                  <div className="pz-ft"><span>{x.len}</span></div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PodcastsSection() {
  if (V3) return <PodcastsV3 />;
  return <PodcastsFull />;
}
function PodcastsFull() {
  const p = usePlayer();
  const [cat, setCat] = useState('הכל');
  const [likes, setLikes] = useLocalStorage('hateiva-pod-likes', []);
  const cats = ['הכל', ...Object.keys(C.POD_CATS).filter((c) => C.PODCASTS.some((x) => x.cat === c))];
  const list = C.PODCASTS.map((x, i) => ({ ...x, i })).filter((x) => cat === 'הכל' || x.cat === cat);
  const ribbon = [...C.PODCASTS, ...C.PODCASTS];
  return (
    <section className="blk pz" id="podcasts" aria-label="פודקאסטים">
      <div className="in">
        <h2 className="pz-t" data-reveal>ספריית הפודקאסטים<br />של הציבור החרדי</h2>
        <p className="pz-s" data-reveal>שיחות, סיפורים ושיעורים להאזנה בדרך, בבית ובמטבח. הכל בתיבה.</p>
      </div>
      <div className="pz-rb">
        <b className="pz-rb-h">יוצרים<br />נבחרים <span aria-hidden="true">←</span></b>
        <div className="pz-rb-m"><div className="pz-rb-tr">
          {ribbon.map((x, j) => (
            <button key={j} tabIndex={j < C.PODCASTS.length ? 0 : -1} aria-hidden={j >= C.PODCASTS.length} onClick={() => setCat(x.cat)}>
              <i className="img" style={bg(x.image)} /><span>#{x.show}</span>
            </button>
          ))}
        </div></div>
      </div>
      <div className="in">
        <div className="pz-hd">
          <h3>פרקים אהובים</h3>
          <span className="pz-n">{list.length} פרקים</span>
        </div>
        <div className="pz-lay">
        <aside className="pz-side">
          <small>קטגוריות</small>
          <div className="pz-cats" role="tablist" aria-label="סינון לפי קטגוריה" aria-orientation="vertical">
            {cats.map((c) => {
              const n = c === 'הכל' ? C.PODCASTS.length : C.PODCASTS.filter((x) => x.cat === c).length;
              return <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} style={{ '--c': C.POD_CATS[c] || '#fff' }} onClick={() => setCat(c)}><i aria-hidden="true" /><span>{c}</span><em>{n}</em></button>;
            })}
          </div>
        </aside>
        <div className="pz-g">
          {list.map((x) => {
            const key = 'pod' + x.i; const on = p.isOn(key); const liked = likes.includes(x.i);
            const item = { key, title: `${x.show} | ${x.ep}`, sub: x.cat, len: parseInt(x.len) * 60 };
            return (
              <article key={x.i} className={'pz-c' + (on ? ' on' : '')} style={{ '--c': C.POD_CATS[x.cat] }}>
                <div className="pz-top">
                <a href="#podcasts" className="pz-cv" onClick={(e) => { e.preventDefault(); p.toggle(item); }} aria-label={`${on ? 'השהיית' : 'האזנה ל'}${x.show}, ${x.ep}`}>
                  <span className="pz-img img" style={bg(x.image)} />
                  <span className="pz-tag">{x.cat}</span>
                  <span className="pz-brand">התיבה</span>
                  <span className="pz-name">{x.show}</span>
                  <span className="pz-pl" aria-hidden="true">{on ? <Pause /> : <Play />}</span>
                  {p.isCurrent(key) && <span className="pz-prog"><i style={{ width: `${(p.pos / item.len) * 100}%` }} /></span>}
                </a>
                <button className={'pz-like' + (liked ? ' on' : '')} aria-pressed={liked} aria-label={liked ? 'הסרה מהאהובים' : 'הוספה לאהובים'}
                  onClick={() => setLikes((l) => (l.includes(x.i) ? l.filter((k) => k !== x.i) : [...l, x.i]))}>
                  <svg viewBox="0 0 24 24"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8-1.8 4.6-9.3 9.2-9.3 9.2z" /></svg>
                </button>
                </div>
                <div className="pz-tx">
                  <h4>{x.show} | {x.ep}</h4>
                  <p>{x.text}</p>
                  <div className="pz-ft"><button onClick={() => setCat(x.cat)}>{x.cat}</button><span>{x.len}</span></div>
                </div>
              </article>
            );
          })}
        </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- torah ---------- */
function TorahV3({ day }) {
  const T = C.TORAH_V3;
  const quick = [
    { k: 'דף יומי', t: day.daf ? `מסכת ${day.daf}` : 'הדף היומי', s: 'שיעור של 12 דק׳' },
    { k: 'פרשת השבוע', t: day.parasha ? `פרשת ${day.parasha}` : 'פרשת השבוע', s: 'דבר תורה לשולחן שבת' },
    { k: 'הלכה יומית', t: 'הלכות ברכות', s: '2 דק׳ קריאה' },
    { k: 'שאל את הרב', t: '12 שאלות חדשות', s: 'לבית ההוראה', href: '#rav' },
  ];
  return (
    <section className="blk bt tv3" id="torah" aria-label="תורה ויהדות">
      <div className="in">
        <div className="tv3-hd" data-reveal>
          <h2 className="tv3-t">תורה <em>ויהדות</em></h2>
          <p className="tv3-s">כתבות, אירועים ומעמדות מעולם התורה</p>
          <a className="lk" href="#torah">לכל הכתבות<i><Chev /></i></a>
        </div>
        <div className="tv3-g">
          <a className="tv3-lead" href="#torah" data-reveal>
            <span className="tv3-img" style={{ backgroundImage: `url(${T.lead.image})` }} />
            <span className="tv3-lt">
              <em>{T.lead.kicker}</em>
              <b>{T.lead.title}</b>
              <span>{T.lead.text}</span>
              <small>{T.lead.time} · {T.lead.read}</small>
            </span>
          </a>
          <div className="tv3-list">
            {T.list.map((x, i) => (
              <a key={i} className="tv3-row" href="#torah" data-reveal style={{ '--d': i * 0.06 + 's' }}>
                <span className="tv3-th" style={{ backgroundImage: `url(${x.image})` }} />
                <span className="tv3-rt"><em>{x.kicker}</em><b>{x.title}</b><small>{x.time}</small></span>
              </a>
            ))}
          </div>
          <a className="tv3-feat" href="#torah" data-reveal>
            <span className="tv3-img" style={{ backgroundImage: `url(${T.feature.image})` }} />
            <span className="tv3-ft"><em>{T.feature.kicker}</em><b>{T.feature.title}</b><span>{T.feature.text}</span></span>
          </a>
        </div>
        <div className="tv3-q" id="torah-q">
          {quick.map((q) => (
            <a key={q.k} href={q.href || '#torah'} data-reveal><small>{q.k}</small><b>{q.t}</b><span>{q.s}</span><i aria-hidden="true">‹</i></a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TorahSection({ day }) {
  if (V3) return <TorahV3 day={day} />;
  const p = usePlayer(); const f = C.TORAH.featured; const key = 'torah-f';
  const item = { key, title: f.title.join(' '), sub: f.rav, len: 38 * 60 };
  const quick = [
    { kicker: 'דף יומי', title: day.daf ? `מסכת ${day.daf}` : 'הדף היומי', text: 'שיעור קצר של 12 דקות' },
    { kicker: 'פרשת השבוע', title: day.parasha ? `פרשת ${day.parasha}` : 'פרשת השבוע', text: 'סיכום, שיחה ושאלות לשולחן שבת' },
    C.TORAH.extra,
  ];
  return (
    <section className="blk bt" id="torah" aria-label="תורה">
      <div className="in">
        <Hd title="תורה" more="לכל התורה" href="#torah" />
        <div className="tg2">
          <a className="tf img" href="#torah" style={bg(f.image)} data-reveal onClick={(e) => { e.preventDefault(); p.toggle(item); }}>
            <PlayBtn on={p.isOn(key)} label={item.title} onClick={() => p.toggle(item)} />
            <div><small>{f.meta}</small><h3>{f.title[0]}<br />{f.title[1]}</h3><p>{f.rav}</p></div>
          </a>
          <div className="tq">
            {quick.map((q, i) => <a key={i} href="#torah" data-reveal style={{ '--d': i * 0.08 + 's' }}><small>{q.kicker}</small><h4>{q.title}</h4><p>{q.text}</p></a>)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- v3: Ask the Rav (Q&A by topic) ---------- */
function RavDone({ items }) {
  return (
    <div className="rv3-done">
      {items.map((x) => (
        <a key={x.q} href="#rav" className="rv3-dc">
          <span className="rv3-dh"><em>✓ נענתה</em><span className="rv-tag">{x.topic}</span></span>
          <b>{x.q}</b>
          <p>{x.a}</p>
          <small>{x.rav} · {x.views} צפיות</small>
        </a>
      ))}
    </div>
  );
}

export function RavSection({ onAsk, aside }) {
  const [topic, setTopic] = useState('הכל');
  const [q, setQ] = useState('');
  const [openI, setOpenI] = useState(V3 ? -1 : 0);
  const tile = V3 && C.RAV_TILES.find((t) => t.t === topic);
  const list = C.RAV_QA.filter((x) => (topic === 'הכל' || x.topic === topic || (tile && tile.match.includes(x.topic))) && (!q || (x.q + x.a).includes(q.trim()))).slice(0, V3 ? 6 : 99);
  const tcount = (t) => C.RAV_QA.filter((x) => t.match.includes(x.topic)).length;
  const side = C.RAV_QA.filter((x) => !list.includes(x)).slice(0, 4);
  if (V3) return (
    <section className="blk rv rv3" id="rav" aria-label="שאל את הרב">
      <div className="in">
        <div className="rv3-top">
          <h2 className="hb">שאל את הרב</h2>
          <p>שאלות ותשובות מבית ההוראה של התיבה, לפי נושאים</p>
          <label className="rv-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpenI(0); }} placeholder="חיפוש שאלה" aria-label="חיפוש בשאלות ותשובות" /></label>
          <button className="rv-ask" onClick={onAsk}>שליחת שאלה לרב<i><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></i></button>
        </div>
        <div className="rv3-tiles" role="tablist" aria-label="נושאים">
          {C.RAV_TILES.map((t) => (
            <button key={t.t} role="tab" aria-selected={topic === t.t} className={'rv3-tile' + (topic === t.t ? ' on' : '')} onClick={() => { setTopic(topic === t.t ? 'הכל' : t.t); setOpenI(0); }}>
              <span className="rv3-img" style={{ backgroundImage: `url('${t.image}')` }} />
              <span className="rv3-tx"><b>{t.t}</b><small>{t.sub}</small></span>
              <em>{tcount(t)}</em>
            </button>
          ))}
        </div>
        <div className="rv3-body">
          <div className="rv3-lh"><b>{topic === 'הכל' ? 'שאלות אחרונות' : topic}</b>{topic !== 'הכל' && <button onClick={() => setTopic('הכל')}>כל הנושאים ✕</button>}<a href="#rav">לכל השאלות ‹</a></div>
          <RavDone items={side.slice(0, 2)} />
          <div className="rv-list rv3-list">
            {list.length === 0 && <p className="rv-none">לא נמצאו שאלות. <button onClick={onAsk}>שלחו את השאלה לרב</button></p>}
            {list.map((x, i) => (
              <div key={x.q} className={'rv-item' + (openI === i ? ' on' : '')}>
                <button className="rv-q" onClick={() => setOpenI(openI === i ? -1 : i)} aria-expanded={openI === i}>
                  <span className="rv-tag">{x.topic}</span><b>{x.q}</b><i aria-hidden="true" />
                </button>
                <div className="rv-a"><div><p>{x.a}</p><small>{x.rav} · {x.ago} · {x.views} צפיות</small></div></div>
              </div>
            ))}
          </div>
          <RavDone items={side.slice(2, 4)} />
        </div>
        <p className="rv-note">התשובות כאן הן כלליות. לשאלה מעשית יש לפנות לרב.</p>
      </div>
    </section>
  );
  const count = (t) => (t === 'הכל' ? C.RAV_QA.length : C.RAV_QA.filter((x) => x.topic === t).length);
  return (
    <section className="blk rv" id="rav" aria-label="שאל את הרב">
      <div className="in">
        <div className="rv-top" data-reveal>
          <div>
            <h2 className="hb">שאל את הרב</h2>
            <p className="rv-sub">מאות שאלות ותשובות מבית ההוראה של התיבה, מסודרות לפי נושאים. לא מצאתם? שלחו שאלה ותקבלו תשובה.</p>
          </div>
          <button className="rv-ask" onClick={onAsk}>שליחת שאלה לרב<i><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" /></svg></i></button>
        </div>
        <div className="rv-bar" data-reveal>
          <label className="rv-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
            <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setOpenI(0); }} placeholder="חיפוש בשאלות ותשובות" aria-label="חיפוש בשאלות ותשובות" /></label>
          <div className="rv-topics" role="tablist" aria-label="נושאים">
            {['הכל', ...C.RAV_TOPICS].map((t) => (
              <button key={t} role="tab" aria-selected={topic === t} className={topic === t ? 'on' : ''} onClick={() => { setTopic(t); setOpenI(0); }}>{t}<small>{count(t)}</small></button>
            ))}
          </div>
        </div>
        <div className={'rv-body' + (aside ? ' has-aside' : '')}>
        <div className="rv-list">
          {list.length === 0 && <p className="rv-none">לא נמצאו שאלות. <button onClick={onAsk}>שלחו את השאלה לרב</button></p>}
          {list.map((x, i) => (
            <div key={x.q} className={'rv-item' + (openI === i ? ' on' : '')} style={{ '--d': i * 0.04 + 's' }}>
              <button className="rv-q" onClick={() => setOpenI(openI === i ? -1 : i)} aria-expanded={openI === i}>
                <span className="rv-tag">{x.topic}</span><b>{x.q}</b><i aria-hidden="true" />
              </button>
              <div className="rv-a"><div><p>{x.a}</p><small>{x.rav} · {x.ago} · {x.views} צפיות</small></div></div>
            </div>
          ))}
        </div>
        {aside && <div className="rv-aside">{aside}</div>}
        </div>
        <p className="rv-note">התשובות כאן הן כלליות. לשאלה מעשית יש לפנות לרב.</p>
      </div>
    </section>
  );
}

/* ---------- classifieds + public space ---------- */
const PINS = ['#FF6130', '#254DED', '#18C45A', '#FF6130', '#E83FB8'];
export function BoardSection({ onPost }) {
  const [cat, setCat] = useState('הכל');
  const count = (c) => (c === 'הכל' ? C.CLASSIFIEDS.length : C.CLASSIFIEDS.filter((n) => n.cat === c).length);
  let list = C.CLASSIFIEDS.map((n, i) => ({ ...n, i })).filter((n) => cat === 'הכל' || n.cat === cat);
  if (V3) list = [...list.filter((n) => n.badge), ...list.filter((n) => !n.badge)].slice(0, 5).map((n) => (n.cat === 'דרושים' ? { ...n, image: `${import.meta.env.BASE_URL}img/g7.webp` } : n)).map((n) => (/img\/g[13]\.webp/.test(n.image) ? { ...n, image: `${import.meta.env.BASE_URL}img/${/g1/.test(n.image) ? 'p-shabbat' : 'g8'}.webp` } : n));
  else list = list.slice(0, 7);
  return (
    <>
      <section className={'blk b5 cork' + (V3 ? ' ck3' : '')} id="board" aria-label="פרסמתי ומכרתי">
        <div className="in">
          <Hd title="פרסמתי ומכרתי" more="לכל המודעות" href="#board" />
          <div className="ck-tabs" role="tablist" aria-label="סינון מודעות">
            {['הכל', ...C.BOARD_CATS].map((c, j) => (
              <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? 'on' : ''} style={{ '--r': `${(j % 3 - 1) * 2}deg` }} onClick={() => setCat(c)}>{c}<em>{count(c)}</em></button>
            ))}
          </div>
          <div className="ck-g">
            <div className="ck-n ck-cta" style={{ '--r': '-2deg', '--pin': '#FF6130' }}>
              <i className="pin" aria-hidden="true" />
              <h3>יש לכם מה למכור?</h3><p>{V3 ? 'מודעה בחינם, בדקה אחת.' : 'מודעה בחינם, ובדקה אחת היא על הלוח.'}</p>
              <button className="btnW" onClick={onPost}>פרסמו מודעה</button>
            </div>
            {list.map((n, k) => (
              <a key={n.i} className="ck-n" href="#board" style={{ '--r': `${[1.6, -1.2, 2.2, -2, 1, -1.6, 2.4][k % 7]}deg`, '--pin': PINS[n.i % 5], '--d': k * 0.05 + 's' }}>
                <i className="pin" aria-hidden="true" />
                {n.badge && <span className={'ck-b' + (n.badge === 'חדש' ? '' : ' dn')}>{n.badge}</span>}
                <div className="im img" style={bg(n.image)} />
                <small className="ck-cat">{n.cat}</small>
                <h3>{n.title}</h3><p>{n.text}</p>
                <div className="ft"><span className="pr">{n.price}</span><span className="lc">{n.city}</span></div>
                <span className="ck-wa" role="button" aria-label={`וואטסאפ למפרסם: ${n.title}`} onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}><WhatsApp /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
      {V3 && <PublicMail />}
      {!V3 && <section className="blk Bl b5b" id="public" aria-label="שטח ציבורי">
        <div className="in">
          <Hd title="שטח ציבורי" more="לכל הכתבות" href="#public" />
          <div className="pub-top" data-reveal>
            <p className="pub-tag">אתם כותבים, <b>אנחנו מפרסמים</b></p>
            <PubTicker />
            <a className="pub-cta" href="#public" onClick={(e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('teiva-write')); }}>שלחו כתבה</a>
          </div>
        </div>
        <div className="ps">
          <div className="pf">
            {[0, 1, 2, 3, 4, 5, 6].map((k) => {
              const items = [...C.PUBLIC_ARTICLES.slice((k * 2) % 8), ...C.PUBLIC_ARTICLES.slice(0, (k * 2) % 8)];
              const row = items.map((a, j) => (
                <a key={j} className="pc pc2" href="#public" tabIndex={-1}>
                  <i className="pc-img img" style={bg(a.image, false)} />
                  <span className="pc-body">
                    <small>{a.cat}</small><b>{a.title}</b><p>{a.excerpt}</p>
                    <span className="pc-by"><i>{a.author.split(' ').map((w) => w[0]).join('')}</i><em>{a.author}</em><time>{a.read} דק׳ קריאה</time></span>
                  </span>
                </a>
              ));
              return <div key={k} className={'pr' + (k % 2)}>{row}{row.map((r, j) => ({ ...r, key: 'd' + j }))}</div>;
            })}
          </div>
        </div>
        <ul className="sr-only">{C.PUBLIC_ARTICLES.map((a, i) => <li key={i}><a href="#public">{a.cat}: {a.title}, מאת {a.author}</a></li>)}</ul>
      </section>}
    </>
  );
}

function PubTicker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setI((x) => (x + 1) % C.PUBLIC_ARTICLES.length), 3600); return () => clearInterval(t);
  }, []);
  const a = C.PUBLIC_ARTICLES[i];
  return (
    <a className="pub-tick" href="#public" aria-live="polite">
      <small>עכשיו בשטח</small>
      <span key={i}><b>{a.title}</b><em>{a.author}</em></span>
    </a>
  );
}

/* ---------- music device ---------- */
function Knob({ label, initial = 0 }) {
  const [rot, setRot] = useState(initial);
  const start = useRef(null);
  const set = (v) => setRot(Math.max(-135, Math.min(135, v)));
  return (
    <span className="kn">
      <em>{label}</em>
      <i role="slider" tabIndex={0} aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(((rot + 135) / 270) * 100)}
        style={{ transform: `rotate(${rot}deg)` }}
        onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); start.current = { y: e.clientY, r: rot }; }}
        onPointerMove={(e) => start.current && set(start.current.r + (start.current.y - e.clientY) * 1.6)}
        onPointerUp={() => (start.current = null)}
        onWheel={(e) => set(rot - Math.sign(e.deltaY) * 12)}
        onKeyDown={(e) => { if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') set(rot + 13.5); if (e.key === 'ArrowDown' || e.key === 'ArrowRight') set(rot - 13.5); }} />
    </span>
  );
}

export function MusicSection() {
  const p = usePlayer();
  const [t, setT] = useState(0);
  const [mt, setMt] = useState(0);
  const tr = C.TRACKS[t] || C.TRACKS[0];
  const key = 'trk' + t;
  const item = (j) => ({ key: 'trk' + j, title: C.TRACKS[j].title, sub: C.TRACKS[j].artist, len: C.TRACKS[j].len, start: j === 0 ? 84 : 0 });
  const on = p.isOn(key);
  const pos = p.isCurrent(key) ? p.pos : (t === 0 ? 84 : 0);
  const pick = (j) => { setT(j); p.toggle(item(j)); };
  if (V3) {
    const tab = C.MUSIC_TABS[mt];
    const TR = tab.tracks || C.TRACKS;
    const r = TR[t] || TR[0];
    const k3 = (j) => 'm3' + tab.id + j;
    const it3 = (j) => ({ key: k3(j), title: TR[j].title, sub: TR[j].artist, len: TR[j].len, start: 0 });
    const on3 = p.isOn(k3(t));
    const pos3 = p.isCurrent(k3(t)) ? p.pos : (mt === 0 && t === 0 ? 84 : 0);
    const pick3 = (j) => { setT(j); p.toggle(it3(j)); };
    const cover = `${import.meta.env.BASE_URL}img/${tab.cover}.webp`;
    return (
      <section className="blk b6 mu3 mu3d" id="music" aria-label="תיבת הנגינה">
        <div className="in mu3-in">
          <div className="mu3-hd">
            <h2>תיבת הנגינה</h2>
            <p>מוזיקה, קליפים וניגונים לשבת, בנגן אחד.</p>
            <a className="lk lk2" href="#music">לכל הנגינה<i><Chev /></i></a>
          </div>
          <div className={'dev' + (on3 ? ' on' : '')}>
            <div className="scr">
              <div className="mu3-tabs" role="tablist" aria-label="סוג תוכן">
                {C.MUSIC_TABS.map((x, i) => <button key={x.id} role="tab" aria-selected={mt === i} className={mt === i ? 'on' : ''} onClick={() => { setMt(i); setT(0); }}>{x.label}</button>)}
              </div>
              <div className="sc1">
                <div className="cv img" style={bg(cover)}>{on3 && <span className="cv-eq" aria-hidden="true"><i /><i /><i /><i /><i /></span>}</div>
                <div className="si">
                  <small>{on3 ? 'עכשיו מתנגן' : 'מוכן לניגון'} · {tab.label}</small>
                  <h3>{r.title}</h3><p>{r.artist} · {fmt(r.len)}</p>
                  <div className="bar" role="progressbar" aria-label="התקדמות" aria-valuenow={pos3} aria-valuemin={0} aria-valuemax={r.len}><i style={{ width: `${(pos3 / r.len) * 100}%` }} /></div>
                  <div className="tm"><span>{fmt(pos3)}</span><span>{fmt(r.len)}</span></div>
                </div>
              </div>
              <div className="tl" role="list">
                {TR.map((x, j) => (
                  <button key={j} role="listitem" className={j === t ? 'on' : ''} onClick={() => pick3(j)} aria-label={`השמעת ${x.title}`}>
                    <b>{x.n}</b><span>{x.title}</span><em>{fmt(x.len)}</em>
                  </button>
                ))}
              </div>
            </div>
            <div className="ctl">
              <Knob label="בס" />
              <Knob label="עוצמה" initial={40} />
              <Knob label="גבוהים" initial={-30} />
              <div className="dp-row">
                <button className="dp-s" onClick={() => pick3((t + 1) % TR.length)} aria-label="הבא"><Prev /></button>
                <button className="dp" onClick={() => p.toggle(it3(t))} aria-label={on3 ? 'השהיה' : 'נגן'}>{on3 ? <Pause /> : <Play />}</button>
                <button className="dp-s" onClick={() => pick3((t + TR.length - 1) % TR.length)} aria-label="הקודם"><Next /></button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }
  return (
    <section className="blk b6" id="music" aria-label="תיבת הנגינה">
      <div className="in">
        <div className="mg2">
          <div data-reveal>
            <h2>תיבת<br />הנגינה</h2>
            <p>קטעי אולפן וניגונים לשבת, במקום אחד.</p>
            <a className="lk lk2" href="#music">לכל הנגינה<i><Chev /></i></a>
          </div>
          <div className={'dev' + (on ? ' on' : '')} data-reveal>
            <div className="scr">
              <div className="sc1">
                <div className="cv img" style={bg(C.IMG.music)}>{on && <span className="cv-eq" aria-hidden="true"><i /><i /><i /><i /><i /></span>}</div>
                <div className="si">
                  <small>{on ? 'עכשיו מתנגן' : 'מוכן לניגון'} · תוכנית הנגינה</small>
                  <h3>{tr.title}</h3><p>{tr.artist} · {fmt(tr.len)}</p>
                  <div className="bar" role="progressbar" aria-label="התקדמות" aria-valuenow={pos} aria-valuemin={0} aria-valuemax={tr.len}><i style={{ width: `${(pos / tr.len) * 100}%` }} /></div>
                  <div className="tm"><span>{fmt(pos)}</span><span>{fmt(tr.len)}</span></div>
                </div>
              </div>
              <div className="tl" role="list">
                {C.TRACKS.map((x, j) => (
                  <button key={j} role="listitem" className={j === t ? 'on' : ''} onClick={() => pick(j)} aria-label={`השמעת ${x.title}`}>
                    <b>{x.n}</b><span>{x.title}</span><em>{fmt(x.len)}</em>
                  </button>
                ))}
              </div>
            </div>
            <div className="ctl">
              <Knob label="בס" />
              <Knob label="עוצמה" initial={40} />
              <Knob label="גבוהים" initial={-30} />
              <div className="dp-row">
                <button className="dp-s" onClick={() => pick((t + 1) % C.TRACKS.length)} aria-label="הניגון הבא"><Prev /></button>
                <button className="dp" onClick={() => p.toggle(item(t))} aria-label={on ? 'השהיה' : 'נגן'}>{on ? <Pause /> : <Play />}</button>
                <button className="dp-s" onClick={() => pick((t + C.TRACKS.length - 1) % C.TRACKS.length)} aria-label="הניגון הקודם"><Next /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- galleries + lightbox ---------- */
export function GallerySection() {
  const [lb, setLb] = useState(null); // {g, i}
  const G = V3 ? C.GAL_V3 : C.GALLERIES;
  const pics = (g) => (V3 ? C.GAL_V3[g].pics : [C.GALLERIES[g].image, ...Object.values(C.IMG).filter((x) => x !== C.GALLERIES[g].image)]);
  const open = (i, j = 0) => (e) => { e.preventDefault(); setLb({ g: i, i: j }); };
  const Cam = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx="12" cy="13" r="3.5" /></svg>;
  useEffect(() => {
    if (!lb) return;
    const k = (e) => { if (e.key === 'ArrowLeft') setLb((l) => ({ ...l, i: (l.i + 1) % 8 })); if (e.key === 'ArrowRight') setLb((l) => ({ ...l, i: (l.i + 7) % 8 })); };
    document.addEventListener('keydown', k); return () => document.removeEventListener('keydown', k);
  }, [lb]);
  return (
    <section className="blk W b7" id="galleries" aria-label="גלריות">
      <div className="in">
        <Hd title="גלריות" more="לכל הגלריות" href="#galleries" />
        {V3 ? (
          <div className="ga3w">
          <div className="ga3">
            <a className="ga3-lead" href="#galleries" onClick={open(0)}>
              <span className="ga3-img" style={bg(G[0].pics[0], false)} />
              <span className="ga3-tx">
                <em><Cam />{G[0].kicker} · {G[0].count} תמונות</em>
                <b>{G[0].title}</b>
                <p>{G[0].text}</p>
              </span>
              <span className="ga3-strip">{G[0].pics.slice(1, 5).map((u, j) => <i key={j} style={bg(u, false)} onClick={(e) => { e.stopPropagation(); open(0, j + 1)(e); }} />)}<i className="more">+{G[0].count - 4}</i></span>
            </a>
            {G.slice(1, 3).map((g, k) => (
              <a key={k} className="ga3-mid" href="#galleries" onClick={open(k + 1)}>
                <span className="ga3-img" style={bg(g.pics[0], false)}><em><Cam />{g.count}</em></span>
                <span className="ga3-mt"><small>{g.kicker}</small><b>{g.title}</b><time>{g.time}</time></span>
              </a>
            ))}
            <div className="ga3-list">
              {G.slice(3).map((g, k) => (
                <a key={k} className="ga3-row" href="#galleries" onClick={open(k + 3)}>
                  <span className="ga3-th" style={bg(g.pics[0], false)}><em><Cam />{g.count}</em></span>
                  <span><small>{g.kicker}</small><b>{g.title}</b><time>{g.time}</time></span>
                </a>
              ))}
            </div>
          </div>
          <aside className="ga3-rc" aria-label="סודות מהמטבח">
            <div className="rc-hd"><b>סודות מהמטבח</b><small>מתכונים חדשים השבוע</small></div>
            <RecipeRail />
            <a className="rc-all" href="#recipes">לכל המתכונים<i><Chev /></i></a>
          </aside>
          </div>
        ) : (
        <div className="gg2">
          {C.GALLERIES.map((g, i) => (
            <a key={i} className="gt2 img" style={bg(g.image)} href="#galleries" data-reveal onClick={(e) => { e.preventDefault(); setLb({ g: i, i: 0 }); }}>
              <span>{g.title}</span><em>{g.count} תמונות</em>
            </a>
          ))}
        </div>
        )}
      </div>
      {lb && (
        <Modal label={`גלריה: ${G[lb.g].title}`} onClose={() => setLb(null)} className="lb-modal">
          <div className="lb">
            <img key={lb.i} src={pics(lb.g)[lb.i]} alt={`${G[lb.g].title}, תמונה ${lb.i + 1}`} />
            <div className="lb-bar">
              <button onClick={() => setLb({ ...lb, i: (lb.i + 7) % 8 })} aria-label="התמונה הקודמת"><Chev color="#fff" /></button>
              <span>{G[lb.g].title} · {lb.i + 1} / 8</span>
              <button onClick={() => setLb({ ...lb, i: (lb.i + 1) % 8 })} aria-label="התמונה הבאה" className="flip"><Chev color="#fff" /></button>
            </div>
            <div className="lb-thumbs">{pics(lb.g).map((u, j) => <button key={j} className={j === lb.i ? 'on' : ''} style={{ backgroundImage: `url(${u})` }} onClick={() => setLb({ ...lb, i: j })} aria-label={`תמונה ${j + 1}`} />)}</div>
          </div>
        </Modal>
      )}
    </section>
  );
}

/* ---------- kids ---------- */
export function KidsSection() {
  const p = usePlayer();
  return (
    <section className="blk kw" id="kids" aria-label="עולם הילדים">
      <div className="kw-hero img" style={bg(C.KIDS_BANNER)}>
        <div className="in"><h2 className="kw-t" data-reveal>עולם הילדים</h2><p className="kw-s" data-reveal>סיפורים, ניגונים וסרטונים מתוקים, באישור ועדת התוכן</p></div>
        <i className="kw-stars" aria-hidden="true" />
      </div>
      <div className="in">
        <div className="kw-g">
          {C.KIDS.map((k, i) => {
            const key = 'kid-' + i; const on = p.isOn(key);
            const play = (e) => { e.preventDefault(); p.toggle({ key, title: k.video, sub: k.title, len: k.sec }); };
            return (
              <article key={i} className="kw-c" style={{ '--c': k.color, '--d': i * 0.1 + 's' }} data-reveal>
                <h3>{k.title}</h3>
                <a href="#kids" className={'kw-v' + (on ? ' on' : '')} onClick={play} aria-label={`${on ? 'השהיית' : 'צפייה ב'}${k.video}`}>
                  <span className="kw-img img" style={bg(k.image)} />
                  <span className="kw-vt">{k.video}</span>
                  <span className="kw-pl" aria-hidden="true">{on ? <Pause /> : <Play />}</span>
                  <span className="kw-len">{k.len}</span>
                </a>
                <a href="#kids" className="kw-more">{k.count} <Chev color="currentColor" /></a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- recipes ---------- */
const LEVELS = ['קל', 'בינוני', 'מאתגר'];
export function RecipesSection() {
  const track = useRef(null);
  const go = (d) => { const t = track.current; if (!t) return; const c = t.querySelector('.rx-c'); t.scrollBy({ left: -d * ((c?.offsetWidth || 400) + 24), behavior: 'smooth' }); };
  return (
    <section className="blk rx" id="recipes" aria-label="סודות מהמטבח">
      <div className="in">
        <div className="rx-hd" data-reveal>
          <h2>סודות מהמטבח</h2>
          <p>כל מה שעלה השבוע למטבח</p>
        </div>
        <div className="rx-wrap">
          <button className="rx-ar r" onClick={() => go(-1)} aria-label="המתכון הקודם"><svg viewBox="0 0 40 24"><path d="M2 12h34M26 3l10 9-10 9" /></svg></button>
          <div className="rx-tr" ref={track} tabIndex={0} aria-label="מתכונים חדשים, אפשר לגלול">
            {C.RECIPES.map((r, i) => (
              <a key={i} className="rx-c" href="#recipes" style={{ '--d': i * 0.08 + 's' }}>
                <div className="rx-ph"><span className="img" style={bg(r.image)} /><em>{r.tag}</em></div>
                <h3>{r.title}</h3>
                <span className="rx-v"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1.5 12S5.5 4.5 12 4.5 22.5 12 22.5 12 18.5 19.5 12 19.5 1.5 12 1.5 12z" /><circle cx="12" cy="12" r="3.4" /></svg>{r.views} צפיות</span>
                <div className="rx-ft">
                  <span className="rx-s"><b>הכנה</b><small>{r.prep}</small></span>
                  <span className="rx-s"><b>כולל</b><small>{r.total}</small></span>
                  <span className="rx-lv" aria-label={`רמת קושי: ${LEVELS[r.level - 1]}`}><i>{[0, 1, 2, 3].map((k) => <s key={k} className={k < r.level + (r.level > 1 ? 1 : 0) ? 'on' : ''} />)}</i><small>{LEVELS[r.level - 1]}</small></span>
                  <span className="rx-go"><i><Chev color="currentColor" /></i><small>למתכון</small></span>
                </div>
              </a>
            ))}
          </div>
          <button className="rx-ar l" onClick={() => go(1)} aria-label="המתכון הבא"><svg viewBox="0 0 40 24"><path d="M38 12H4M14 3 4 12l10 9" /></svg></button>
        </div>
        <div className="rx-more"><a className="lk" href="#recipes">לכל המתכונים</a></div>
      </div>
    </section>
  );
}

/* ---------- events & jobs ---------- */
export function EventsSection() {
  const track = useRef(null);
  const nudge = (dir) => track.current?.scrollBy({ left: dir * 340, behavior: 'smooth' });
  return (
    <section className="blk ev2" id="events" aria-label="אירועים ושמחות">
      <div className="in">
        <div className="ev2-hd">
          <Hd title="אירועים ושמחות" more="פרסמו אירוע" href="#board" />
          <div className="ev2-nav"><button onClick={() => nudge(1)} aria-label="אירועים קודמים"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" /></svg></button><button onClick={() => nudge(-1)} aria-label="אירועים הבאים"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></button></div>
        </div>
      </div>
      <div className="ev2-t" ref={track}>
        {(V3 ? C.EVENTS_V3 : C.EVENTS).map((e, i) => (
          <a key={i} className="ev2-c" href="#events" data-reveal style={{ '--c': e.color, '--d': i * 0.06 + 's' }}>
            <span className="ev2-box">
              <span className="ev2-img img" style={bg(e.image)} />
              <span className="ev2-tag">{e.tag}</span>
              <span className="ev2-go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" /></svg></span>
              <span className="ev2-tx"><b>{e.title}</b><span>{e.place} · {e.time} · {e.city} <i>›</i></span></span>
            </span>
            {V3 ? (
              <span className="ev2-cal ev3-cal" aria-hidden="true"><i className="r1" /><i className="r2" /><small>{e.dow}</small><b>{e.heb}</b><em>{e.civ}</em></span>
            ) : (
              <span className="ev2-cal" aria-hidden="true"><i className="r1" /><i className="r2" /><small>{e.m}</small><b>{e.d}</b></span>
            )}
            <span className="ev2-tail" aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- closing row: poll, newsletter, advertise ---------- */
export function ClosingRow({ onContact }) {
  const [vote, setVote] = useLocalStorage(C.POLL.id, -1);
  const opts = C.POLL.options.map(([l, v], i) => [l, v + (vote === i ? 1 : 0)]);
  const tot = opts.reduce((a, o) => a + o[1], 0);
  const voted = vote >= 0;
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle');
  const submit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setState('error'); return; }
    setState('done'); // TODO: connect to the mailing-list provider
  };
  return (
    <section className="blk fin" id="poll" aria-label="סקר, ניוזלטר ופרסום">
      <div className="in fin-g">
        <div className="fin-c fin-poll" data-reveal>
          <small className="fin-k">גולשי התיבה קובעים</small>
          <h3>{C.POLL.question}</h3>
          <div role="radiogroup" aria-label={C.POLL.question} className="fin-opts">
            {opts.map(([label, v], i) => {
              const pct = Math.round((v / tot) * 100);
              return (
                <button key={i} role="radio" aria-checked={vote === i} className={'fo' + (vote === i ? ' mine' : '')} onClick={() => setVote(i)}>
                  <i style={{ width: voted ? pct + '%' : 0 }} /><span>{label}</span>{voted && <em>{pct}%</em>}
                </button>
              );
            })}
          </div>
          <p className="fin-note">{voted ? <>הצבעתם יחד עם {tot.toLocaleString('he-IL')} גולשים · <button onClick={() => setVote(-1)}>שינוי</button></> : C.POLL.sub}</p>
        </div>

        <div className="fin-c fin-nl" id="newsletter" data-reveal style={{ '--d': '.08s' }}>
          <small className="fin-k">ניוזלטר</small>
          <h3>הטוב ביותר שלנו,<br />כל בוקר אצלכם</h3>
          <p>תקציר קצר של החדשות, השיעורים והניגונים. בלי ספאם.</p>
          {state === 'done' ? (
            <div className="fin-done" role="status"><i><Check /></i>נרשמתם! המייל הראשון יגיע מחר בבוקר.</div>
          ) : (
            <form className="fin-f" onSubmit={submit} noValidate>
              <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState('idle'); }} placeholder="כתובת המייל שלכם" aria-label="כתובת מייל" aria-invalid={state === 'error'} autoComplete="email" dir="auto" />
              <button type="submit">הרשמה</button>
            </form>
          )}
          {state === 'error' && <small className="fin-err" role="alert">כתובת המייל לא תקינה. בדקו ונסו שוב.</small>}
          <a className="fin-wa" href="#newsletter"><i><WhatsApp /></i>או הצטרפו לערוץ הוואטסאפ</a>
        </div>

        <div className="fin-c fin-ad" id="advertise" data-reveal style={{ '--d': '.16s' }}>
          <small className="fin-k">פרסמו אצלנו</small>
          <h3>הקהל שלכם<br />נמצא כאן</h3>
          <p>הגיעו לציבור החרדי בסביבה נקייה, שבה כל פרסומת עוברת סינון תוכן.</p>
          <ul>{C.ADS.slice(0, 3).map((a, i) => <li key={i}>{a.title}</li>)}</ul>
          <span className="fin-notch" aria-hidden="true"><i className="c1" /><i className="c2" /></span>
          <button className="fin-btn" onClick={onContact}><span>קבלו הצעה</span><i><svg viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6" /></svg></i></button>
        </div>
      </div>
    </section>
  );
}

/* ---------- poll ---------- */
export function PollSection() {
  const [vote, setVote] = useLocalStorage(C.POLL.id, -1);
  const opts = C.POLL.options.map(([l, v], i) => [l, v + (vote === i ? 1 : 0)]);
  const tot = opts.reduce((a, o) => a + o[1], 0);
  const voted = vote >= 0;
  return (
    <section className="blk W b9" id="poll" aria-label="סקר השבוע">
      <div className="in">
        <Hd title="סקר השבוע" more="לכל הסקרים" href="#poll" />
        <div className="pg2">
          <div className="gc pb" data-reveal><h3>{C.POLL.question}</h3><p>{voted ? `תודה! הצבעתם יחד עם ${tot.toLocaleString('he-IL')} גולשים.` : C.POLL.sub}</p></div>
          <div role="radiogroup" aria-label={C.POLL.question}>
            {opts.map(([label, v], i) => {
              const pct = Math.round((v / tot) * 100);
              return (
                <button key={i} role="radio" aria-checked={vote === i} className={'opt' + (vote === i ? ' mine' : '')} onClick={() => setVote(i)} data-reveal style={{ '--d': i * 0.06 + 's' }}>
                  <i style={{ width: voted ? pct + '%' : 0 }} />
                  <span><b>{label}{vote === i && <small> · הבחירה שלך</small>}</b><em>{voted ? pct + '%' : ''}</em></span>
                </button>
              );
            })}
            {voted && <button className="poll-reset" onClick={() => setVote(-1)}>שינוי הצבעה</button>}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- newsletter ---------- */
export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle'); // idle | error | done
  const submit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setState('error'); return; }
    // TODO: connect to the mailing-list provider
    setState('done');
  };
  return (
    <section className="blk bn2" id="newsletter" aria-label="ניוזלטר">
      <div className="in">
        <div className="ng">
          <div data-reveal><h2>הטוב ביותר שלנו, כל בוקר אצלכם</h2><p>תקציר קצר של החדשות, השיעורים והניגונים. בלי רעש ובלי ספאם.</p></div>
          <div className="nf" data-reveal>
            {state === 'done' ? (
              <div className="em done" role="status"><i><Check /></i>נרשמתם! המייל הראשון יגיע מחר בבוקר.</div>
            ) : (
              <form className="em" onSubmit={submit} noValidate>
                <input type="email" value={email} onChange={(e) => { setEmail(e.target.value); setState('idle'); }} placeholder="כתובת המייל שלכם" aria-label="כתובת מייל" aria-invalid={state === 'error'} aria-describedby="nl-msg" autoComplete="email" dir="auto" />
                <button type="submit">הרשמה</button>
              </form>
            )}
            <small id="nl-msg" className={state === 'error' ? 'err' : ''}>{state === 'error' ? 'נראה שכתובת המייל לא תקינה. בדקו ונסו שוב.' : 'אפשר לבטל בכל רגע. מייל אחד ביום.'}</small>
            <a className="wa" href="#newsletter"><i><WhatsApp /></i>הצטרפו לערוץ הוואטסאפ</a>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- advertise ---------- */
export function AdvertiseSection({ onContact }) {
  return (
    <section className="blk bd" id="advertise" aria-label="פרסמו אצלנו">
      <div className="in">
        <div className="dg">
          <div data-reveal><h2>הקהל שלכם<br />נמצא כאן</h2><p>פרסמו בתיבה והגיעו לציבור החרדי בסביבה נקייה ובטוחה, שבה כל פרסומת עוברת סינון תוכן.</p><button className="btnO" onClick={onContact}>קבלו הצעה</button></div>
          <div className="dc">
            {C.ADS.map((a, i) => (
              <div key={i} data-reveal style={{ '--d': i * 0.08 + 's' }}>
                <div className="dc-t"><b>{a.title}</b><span>{a.text}</span></div>{a.badge && <em>{a.badge}</em>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- lead form (advertise / classifieds) ---------- */
export function LeadForm({ title, sub, fields, onClose }) {
  const [done, setDone] = useState(false);
  return (
    <Modal label={title} onClose={onClose} className="lead-modal">
      {done ? (
        <div className="lead-done" role="status"><i><Check /></i><h2>תודה, קיבלנו!</h2><p>נחזור אליכם בהקדם.</p><button className="btnO" onClick={onClose}>סגירה</button></div>
      ) : (
        <form className="lead" onSubmit={(e) => { e.preventDefault(); if (e.currentTarget.checkValidity()) setDone(true); else e.currentTarget.reportValidity(); }}>
          <h2>{title}</h2><p>{sub}</p>
          {fields.map(([name, label, type = 'text', req = true]) => (
            <label key={name}><span>{label}{req && ' *'}</span>
              {type === 'textarea' ? <textarea name={name} required={req} rows={3} /> : <input name={name} type={type} required={req} dir={type === 'tel' || type === 'email' ? 'ltr' : 'rtl'} />}
            </label>
          ))}
          <button className="btnO" type="submit">שליחה</button>
        </form>
      )}
    </Modal>
  );
}

/* v3: public space as a readers' inbox, two moving rows of letters (no images) */
const MailIcon = () => (<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>);
function PublicMail() {
  const write = (e) => { e.preventDefault(); window.dispatchEvent(new CustomEvent('teiva-write')); };
  const M = C.PUBLIC_MAIL;
  const rows = [M.filter((_, i) => i % 2 === 0), M.filter((_, i) => i % 2 === 1)];
  const ic = (d) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;
  const card = (m, j) => (
    <a key={j} className={'pm-m pm-x' + (m.unread ? ' un' : '')} href="#public" tabIndex={-1}>
      <span className="px-bar">
        <span className="px-tools">{ic('M10 6l6 6-6 6')}{ic('M4 7h16M6 7v12h12V7M9 4h6')}{ic('M5 7h14l-1 12H6zM9 7V4h6v3')}{ic('M4 6h16v12H4zM4 7l8 6 8-6')}</span>
        <span className="px-n">{(String(j).replace('d', '') % 5) + 1} מתוך 248</span>
      </span>
      <span className="px-subj"><strong>{m.subject}</strong><em>דואר נכנס ✕</em><i className="px-lab">{m.cat}</i></span>
      <span className="px-from">
        <i>{m.from.split(' ').map((w) => w[0]).join('')}</i>
        <span className="px-who"><b>{m.from}</b><small>אל: מערכת התיבה ▾</small></span>
        <span className="px-meta"><time>{m.time}</time><span className="px-star">{m.unread ? '★' : '☆'}</span>{ic('M10 8L5 12l5 4M5 12h9a5 5 0 015 5')}</span>
      </span>
      <p>{m.text}</p>
      <span className="px-act"><span>{ic('M10 8L5 12l5 4M5 12h9a5 5 0 015 5')}השבה</span><span>{ic('M14 8l5 4-5 4M19 12h-9a5 5 0 00-5 5')}העברה</span></span>
    </a>
  );
  return (
    <section className="blk pm3" id="public" aria-label="שטח ציבורי">
      <div className="in">
        <div className="pm-top">
          <h2 className="hb">שטח ציבורי</h2>
          <p className="pm-tag"><MailIcon /> אתם כותבים, <b>אנחנו מפרסמים</b><em>{M.filter((m) => m.unread).length} מכתבים חדשים</em></p>
          <a className="pm-cta" href="#public" onClick={write}><MailIcon /> כתבו למערכת</a>
        </div>
      </div>
      <div className="pm-rows">
        {rows.map((r, k) => <div key={k} className={'pm-r pm-r' + k}>{r.map(card)}{r.map((m, j) => card(m, 'd' + j))}</div>)}
      </div>
      <ul className="sr-only">{M.map((m, i) => <li key={i}><a href="#public">{m.subject}, מאת {m.from}</a></li>)}</ul>
    </section>
  );
}

/* v3: recipes teaser rail inside the galleries block (slow vertical scroll) */
const RC_LEVELS = ['', 'קל', 'בינוני', 'מאתגר'];
function RecipeRail() {
  const [liked, setLiked] = useLocalStorage('teiva-rc-likes', {});
  const R = C.RECIPES.filter((r) => r.tag !== 'חנוכה');
  const row = (r, k, dup) => {
    const id = r.title;
    const on = !!liked[id];
    return (
      <a key={(dup ? 'd' : '') + k} className="rc-row" href="#recipes" tabIndex={dup ? -1 : undefined} aria-hidden={dup || undefined}>
        <span className="rc-th" style={bg(r.image, false)}>
          <button className={'rc-like' + (on ? ' on' : '')} aria-label={on ? 'הסרה מהמועדפים' : 'אהבתי'} aria-pressed={on} tabIndex={dup ? -1 : undefined}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setLiked({ ...liked, [id]: !on }); }}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z" /></svg>
          </button>
        </span>
        <span className="rc-tx">
          <small>{r.tag}</small><b>{r.title}</b>
          <span className="rc-meta">
            <em className="rc-time"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8" /><path d="M12 8v4l3 2" /></svg>הכנה {r.prep}</em>
            <em className="rc-lvl" title={`רמת קושי: ${RC_LEVELS[r.level]}`}><i className={r.level >= 1 ? 'f' : ''} /><i className={r.level >= 2 ? 'f' : ''} /><i className={r.level >= 3 ? 'f' : ''} />{RC_LEVELS[r.level]}</em>
          </span>
        </span>
      </a>
    );
  };
  return (
    <div className="rc-view">
      <div className="rc-track">{R.map((r, k) => row(r, k))}{R.map((r, k) => row(r, k, true))}</div>
    </div>
  );
}
