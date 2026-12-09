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
const PICS = [IMG.books, IMG.chanukah, IMG.music, `${B}img/kids-tzadik.webp`, IMG.shabbat, `${B}img/r-challah.webp`];
const SCENES = ['סימן אחד', 'חלון לעולם', 'שפה אחת', 'כל התוכן', 'בכל מסך', 'התיבה'];

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (p, a, b) => ease(clamp((p - a) / (b - a)));
// opacity of a scene living between a and b, with short cross-fades at both ends
const live = (p, a, b, f = 0.025) => clamp(Math.min((p - a) / f + 1, (b - p) / f + 1));

function Mark({ fill = '#FF6A2B', style, className }) {
  return (
    <svg className={className} viewBox="0 0 100 100" style={style} aria-hidden="true">
      <path d={MARK} fill={fill} fillRule="evenodd" />
    </svg>
  );
}

function MarkPhoto({ src, id, style, frame = 'none' }) {
  return (
    <svg viewBox="0 0 100 100" style={style} aria-hidden="true">
      <defs><clipPath id={id} clipPathUnits="objectBoundingBox"><path d={MARK_BOX} clipRule="evenodd" /></clipPath></defs>
      <g clipPath={`url(#${id})`}>
        <rect width="100" height="100" fill="#FF6A2B" />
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
  const S = [[0, 0.14], [0.14, 0.32], [0.32, 0.48], [0.48, 0.66], [0.66, 0.83], [0.83, 1.01]];
  const scene = S.findIndex(([a, b]) => p >= a && p < b);
  const o = S.map(([a, b]) => live(p, a, b));

  // 1 + 2: the mark appears, then grows into a window with pictures
  const appear = seg(p, 0.01, 0.09);
  const grow = seg(p, 0.14, 0.3);
  const markSize = lerp(24, 96, grow) * lerp(0.2, 1, appear); // vmin
  const photoIn = seg(p, 0.15, 0.2);
  const picA = Math.min(PICS.length - 1, Math.floor(clamp((p - 0.17) / 0.15) * 3));

  // 3: three tiles; the last one floods white
  const tiles = [0, 1, 2].map((i) => seg(p, 0.33 + i * 0.03, 0.39 + i * 0.03));
  const flood = seg(p, 0.42, 0.47);

  // 4: wall of tiles, zooming out, with one live picture
  const wallZoom = lerp(1.9, 1, seg(p, 0.48, 0.58));
  const wallFade = seg(p, 0.6, 0.65);
  const picW = Math.min(PICS.length - 1, Math.floor(clamp((p - 0.5) / 0.15) * PICS.length));

  // 5: phones
  const phones = [0, 1, 2].map((i) => seg(p, 0.67 + i * 0.025, 0.72 + i * 0.025));
  const slide = seg(p, 0.73, 0.81);

  // 6: the logo on blue
  const end = seg(p, 0.84, 0.92);
  const tag = seg(p, 0.9, 0.96);

  return (
    <section className="br" id="brand" ref={sec} aria-label="כל העולם שלך, בתיבה אחת">
      <div className="br-s">
        {/* 1 + 2 */}
        <div className="br-l br-white" style={{ opacity: Math.max(o[0], o[1]) }}>
          <div className="br-c" style={{ width: `${markSize}vmin`, height: `${markSize}vmin` }}>
            <Mark style={{ opacity: 1 - photoIn }} />
            {photoIn > 0 && PICS.slice(0, 3).map((src, i) => (
              <MarkPhoto key={i} id={`brp${i}`} src={src} style={{ opacity: photoIn * (i === picA ? 1 : 0), transition: 'opacity .5s' }} />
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
                <div key={i} className={'br-wt' + (center ? ' on' : '')}>
                  {center
                    ? PICS.map((src, k) => <span key={k} className="br-wp" style={{ backgroundImage: `url(${src})`, opacity: k === picW ? 1 : 0 }} />)
                    : <Mark fill="#E2501C" style={{ opacity: 1 - wallFade * ((i * 7) % 3 === 0 ? 1 : 0.6) }} />}
                </div>
              );
            })}
          </div>
        </div>

        {/* 5 */}
        <div className="br-l br-navy" style={{ opacity: o[4] }}>
          <div className="br-phones">
            {phones.map((t, i) => (
              <div key={i} className="br-ph" style={{ opacity: t, transform: `translateY(${(1 - t) * 80}px)` }}>
                <i className="br-notch" />
                <div className="br-scr">
                  <Mark fill="#254DED" className="br-phm" style={{ transform: `translateX(${lerp(-38 + i * 38, 0, slide)}%) scale(${lerp(2.4, 0.9, slide)})` }} />
                  <span className="br-pht" style={{ opacity: slide }}>{['חדשות', 'תורה', 'מוזיקה'][i]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6 */}
        <div className="br-l br-blue" style={{ opacity: o[5] }}>
          <div className="br-end" style={{ transform: `translateY(${lerp(0, -6, tag)}vh)` }}>
            <Mark fill="#fff" style={{ width: `${lerp(60, 22, end)}vmin`, height: `${lerp(60, 22, end)}vmin` }} />
            <h2 style={{ opacity: tag, transform: `translateY(${(1 - tag) * 30}px)` }}>כל העולם שלך,<br /><span>בתיבה אחת</span></h2>
          </div>
        </div>

        <div className="br-hud" aria-hidden="true">
          <b>{String(Math.max(0, scene) + 1).padStart(2, '0')}</b><i style={{ '--w': `${p * 100}%` }} /><span>{SCENES[Math.max(0, scene)]}</span>
        </div>
      </div>
    </section>
  );
}
