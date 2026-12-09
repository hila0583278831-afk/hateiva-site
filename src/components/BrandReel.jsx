import { useEffect, useRef, useState } from 'react';
import { IMG } from '../data/content.js';

/*
  Brand reel: one shape from the logo, the orange speech bubble with the box's slot in it,
  becomes the whole visual language. Driven by scroll:
  1 the mark appears  2 it becomes a window onto our content  3 three tiles
  4 a wall of tiles with one live picture  5 phones framed by the mark  6 the logo on blue.
*/
const B = import.meta.env.BASE_URL;
const MARK = 'M6,0 H94 Q100,0 100,6 V74 Q100,80 94,80 H80 L71,98 L63,80 H6 Q0,80 0,74 V6 Q0,0 6,0 Z M23,33 H77 L69,48 H31 Z';
const MARK_BOX = MARK.replace(/-?\d+(\.\d+)?/g, (n) => String(+n / 100));
// the mark with its slot scaled by k around the slot's centre (k = 0 closes the slot)
const BODY = 'M6,0 H94 Q100,0 100,6 V74 Q100,80 94,80 H80 L71,98 L63,80 H6 Q0,80 0,74 V6 Q0,0 6,0 Z';
const markK = (k) => {
  if (k <= 0.05) return BODY;
  const f = (x, y) => `${(50 + (x - 50) * k).toFixed(2)},${(40.5 + (y - 40.5) * k).toFixed(2)}`;
  return `${BODY} M${f(23, 33)} L${f(77, 33)} L${f(69, 48)} L${f(31, 48)} Z`;
};
const toBox = (d) => d.replace(/-?\d+(\.\d+)?/g, (n) => String(+n / 100));
const PICS = [IMG.books, IMG.chanukah, IMG.music, `${B}img/kids-tzadik.webp`, IMG.shabbat, `${B}img/r-challah.webp`];
const SCENES = ['סימן אחד', 'חלון לעולם', 'שפה אחת', 'כל התוכן', '', 'מה חדש?', 'בכל מסך', 'התיבה'];
const POSTS = [
  { src: IMG.music, c: '#18A957', k: 'תיבת הניגינה', t: 'הסינגל החדש שכולם מזמזמים' },
  { src: IMG.chanukah, c: '#FF6130', k: 'הכתבה הראשית', t: 'אלפים הדליקו יחד בבית הכנסת הגדול' },
  { src: `${B}img/kids-animals.webp`, c: '#254DED', k: 'עולם הילדים', t: 'סיפור חדש לפני השינה' },
]
const APPS = [
  { src: IMG.jerusalem, k: 'חדשות', t: 'המשא ומתן נמשך: מה יוחלט הערב' },
  { src: IMG.books, k: 'תורה', t: 'הדף היומי: הסיום הגדול מתקרב' },
  { src: IMG.music, k: 'מוזיקה', t: 'מאחורי הקלעים של ההקלטה' },
];
const BIG = [IMG.books, `${B}img/kids-tanach.webp`];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (p, a, b) => ease(clamp((p - a) / (b - a)));
// opacity of a scene living between a and b, with short cross-fades at both ends
const live = (p, a, b, f = 0.012) => clamp(Math.min((p - a) / f + 1, (b - p) / f + 1));

function Mark({ fill = '#FF6130', style, className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" style={style} aria-hidden="true">
      <path d={MARK} fill={fill} fillRule="evenodd" />
    </svg>
  );
}

function MarkPhoto({ src, id, style, frame = 'none', slot = 1 }) {
  return (
    <svg viewBox="0 0 100 100" style={style} aria-hidden="true">
      <defs><clipPath id={id} clipPathUnits="objectBoundingBox"><path d={slot === 1 ? MARK_BOX : toBox(markK(slot))} clipRule="evenodd" /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect width="100" height="100" fill="#FF6130" />
        <image href={src} x="-10" y="-10" width="120" height="120" preserveAspectRatio="xMidYMid slice" />
      </g>
      {frame !== 'none' && <path d={MARK} fill="none" stroke={frame} strokeWidth="1.2" fillRule="evenodd" />}
    </svg>
  );
}

export default function BrandReel() {
  const sec = useRef(null);
  const [p, setP] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const read = () => {
      const s = sec.current; if (!s) return;
      const r = s.getBoundingClientRect();
      setP(reduce ? 0.9 : clamp(-r.top / Math.max(1, r.height - innerHeight)));
    };
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(read); };
    read();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);

  // scene windows
  const S = [[0, 0.1], [0.1, 0.24], [0.24, 0.35], [0.35, 0.49], [-1, -1], [0.49, 0.65], [0.65, 0.84], [0.84, 1.01]];
  const scene = S.findIndex(([a, b]) => p >= a && p < b);
  const o = S.map(([a, b]) => live(p, a, b));

  // 1 + 2: the mark appears, then grows into a window with pictures
  const appear = seg(p, 0.01, 0.07);
  const grow = seg(p, 0.1, 0.165);
  const cover = seg(p, 0.165, 0.225); // then it keeps growing until the picture fills the screen
  const vmin = typeof window !== 'undefined' ? Math.min(innerWidth, innerHeight) / 100 : 9;
  const full = typeof window !== 'undefined' ? Math.max(innerWidth * 1.12, innerHeight * 1.25 * 1.12) : 1800;
  const markPx = lerp(lerp(24, 96, grow) * vmin, full, cover) * lerp(0.2, 1, appear);
  const photoIn = seg(p, 0.11, 0.15);
  const picA = Math.min(2, Math.floor(clamp((p - 0.13) / 0.1) * 3));

  // 3: three tiles; the last one floods white
  const tiles = [0, 1, 2].map((i) => seg(p, 0.25 + i * 0.02, 0.29 + i * 0.02));
  const flood = seg(p, 0.31, 0.345);

  // 4: wall of tiles, zooming out, with one live picture
  const wallZoom = lerp(1.9, 1, seg(p, 0.35, 0.43));
  const wallFade = seg(p, 0.44, 0.48);
  const picW = Math.min(PICS.length - 1, Math.floor(clamp((p - 0.36) / 0.09) * PICS.length));
  const wallOut = seg(p, 0.455, 0.488); // the live picture grows to fill the screen
  const tilePx = 22 * vmin;
  const wallCover = typeof window !== 'undefined' ? (Math.max(innerWidth, innerHeight) / tilePx) * 1.08 : 6;

  // 5: one big picture cut in the mark's shape, tilted, sliding
  const bigT = seg(p, 0.49, 0.61);
  const bigPic = p < 0.555 ? 0 : 1;

  // 6: social posts
  const posts = [0, 1, 2].map((i) => seg(p, 0.486 + i * 0.022, 0.53 + i * 0.022));

  // 7: phones: a big blue mark covers each screen, then slides away and reveals the app
  const phones = [0, 1, 2].map((i) => seg(p, 0.66 + i * 0.02, 0.7 + i * 0.02));

  // 8: the logo on blue
  const end = seg(p, 0.85, 0.92);
  const tag = seg(p, 0.9, 0.96);

  return (
    <section className="br" id="brand" ref={sec} aria-label="כל העולם שלך, בתיבה אחת">
      <div className="br-s">
        {/* 1 + 2 */}
        <div className="br-l br-white" style={{ opacity: Math.max(o[0], o[1]) }}>
          <div className="br-c" style={{ width: markPx, height: markPx, transform: `translateY(${cover * markPx * 0.1}px)` }}>
            <Mark style={{ opacity: 1 - photoIn }} />
            {photoIn > 0 && PICS.slice(0, 3).map((src, i) => (
              <MarkPhoto key={i} id={`brp${i}`} src={src} slot={1 - cover} style={{ opacity: photoIn * (i === picA ? 1 : 0), transition: 'opacity .5s' }} />
            ))}
          </div>
          <p className="br-cap" style={{ opacity: 1 - grow * 1.6 }}>בועה אחת. עולם שלם.</p>
        </div>

        {/* 3 */}
        <div className="br-l br-navy" style={{ opacity: o[2] }}>
          <div className="br-tiles">
            {tiles.map((t, i) => (
              <div key={i} className="br-tile" style={{ opacity: t, transform: `translateY(${(1 - t) * 40}px) scale(${lerp(0.8, 1, t)})`, background: i === 2 ? `color-mix(in srgb,#fff ${flood * 100}%,#254DED)` : undefined }}>
                <Mark fill="#fff" style={{ transform: `scale(${i === 2 ? lerp(0.62, 1.5, flood) : 0.62}) rotate(${(i - 1) * -4}deg)` }} />
              </div>
            ))}
          </div>
        </div>

        {/* 4 */}
        <div className="br-l br-orange" style={{ opacity: o[3] }}>
          <div className="br-wall" style={{ transform: `scale(${wallZoom})` }}>
            {Array.from({ length: 35 }, (_, i) => {
              const center = i === 17;
              return (
                <div key={i} className={'br-wt' + (center ? ' on' : '')} style={center ? { transform: `scale(${lerp(1, wallCover, wallOut)})`, borderRadius: `${lerp(3, 0, wallOut)}vmin`, zIndex: 5 } : undefined}>
                  {center
                    ? PICS.map((src, k) => <span key={k} className="br-wp" style={{ backgroundImage: `url(${src})`, opacity: k === picW ? 1 : 0 }} />)
                    : <Mark fill="#E2501C" style={{ opacity: 1 - wallFade * ((i * 7) % 3 === 0 ? 1 : 0.6) }} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* 5 */}
        <div className="br-l br-white" style={{ opacity: o[4] }}>
          <div className="br-big" style={{ transform: `translateX(${lerp(-8, 8, bigT)}vw) rotate(${lerp(-6, 4, bigT)}deg) scale(${lerp(1.15, 0.95, bigT)})` }}>
            {BIG.map((src, k) => <MarkPhoto key={k} id={`brb${k}`} src={src} style={{ opacity: k === bigPic ? 1 : 0, transition: 'opacity .5s' }} />)}
          </div>
          <p className="br-bigcap" style={{ opacity: seg(p, 0.5, 0.53) }}>{bigPic ? 'עולם הילדים' : 'שיעורי תורה'}</p>
        </div>

        {/* 6 */}
        <div className="br-l br-navy" style={{ opacity: o[5] }}>
          <div className="br-posts">
            {POSTS.map((po, i) => (
              <div key={i} className="br-post" style={{ opacity: posts[i], transform: `translateY(${(1 - posts[i]) * 60}px) rotate(${(i - 1) * 2 * (1 - posts[i])}deg)` }}>
                <div className="br-post-h"><Mark fill="#254DED" className="br-av" /><b>התיבה</b><i>···</i></div>
                <div className="br-post-b">
                  <span className="br-post-img" style={{ backgroundImage: `url(${po.src})` }} />
                  <Mark fill={po.c} className="br-post-badge" />
                  <span className="br-post-cap"><small style={{ background: po.c }}>{po.k}</small><b>{po.t}</b></span>
                </div>
                <div className="br-post-f"><span>♡</span><span>◯</span><span>➤</span><span className="br-sv">▢</span></div>
              </div>
            ))}
          </div>
        </div>

        {/* 7 */}
        <div className="br-l br-navy" style={{ opacity: o[6] }}>
          <div className="br-phones">
            {phones.map((t, i) => (
              <div key={i} className="br-ph" style={{ opacity: t, transform: `translateY(${(1 - t) * 80}px)` }}>
                <i className="br-notch" />
                <div className="br-scr">
                  <div className="br-app">
                    <div className="br-app-h"><Mark fill="#FF6130" className="br-av" /><b>התיבה</b></div>
                    <span className="br-app-img" style={{ backgroundImage: `url(${APPS[i].src})` }} />
                    <span className="br-app-tx"><small>{APPS[i].k}</small><b>{APPS[i].t}</b></span>
                    <span className="br-app-l"><i /><i /><i /></span>
                  </div>
                  <span className="br-cover" style={{ clipPath: `inset(0 0 ${seg(p, 0.73 + i * 0.022, 0.79 + i * 0.022) * 100}% 0)` }}><Mark fill="#fff" className="br-cmk" /></span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 8 */}
        <div className="br-l br-blue" style={{ opacity: o[7] }}>
          <div className="br-end" style={{ transform: `translateY(${lerp(0, -6, tag)}vh)` }}>
            <Mark fill="#fff" style={{ width: `${lerp(60, 22, end)}vmin`, height: `${lerp(60, 22, end)}vmin` }} />
            <h2 style={{ opacity: tag, transform: `translateY(${(1 - tag) * 30}px)` }}>כל העולם שלך,<br /><span>בתיבה אחת</span></h2>
          </div>
        </div>

        <div className="br-hud" aria-hidden="true">
          <b>{String(Math.max(0, scene) + (scene > 4 ? 0 : 1)).padStart(2, '0')}</b><i style={{ '--w': `${p * 100}%` }} /><span>{SCENES[Math.max(0, scene)]}</span>
        </div>
      </div>
    </section>
  );
}
