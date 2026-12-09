import { useEffect, useRef, useState } from 'react';
import { BOX_CARDS } from '../data/content.js';
import { bg } from './ui.jsx';

/*
  "Everything in one box" – a closed vector box (SVG) with the logo's trapezoid slot cut
  into its lid. Driven by scroll: the topics, lined up in two even columns, fly over and
  drop through the slot one by one; light glows out of the slot. Art-board 1100×760.
*/
const CW = 220, CH = 140;                             // topic card size
const D = { x: 140, y: -84 };                         // depth offset
const P = (x, y) => `${x},${y}`;
const ROWS = [120, 290, 460, 630];

// desktop: box in the middle, topics in two even columns at the sides.
// phone: a taller board, topics in two columns above the box.
function geometry(mobile) {
  const AW = mobile ? 720 : 1560, AH = mobile ? 1060 : 770;
  const F = mobile ? { x1: 160, x2: 520, y1: 800, y2: 1040 } : { x1: 560, x2: 960, y1: 400, y2: 670 };
  // the lid: a slab that overhangs the body a little on the front and the side
  const LD = { x1: F.x1 - 12, x2: F.x2 + 12, y1: F.y1 - 26, y2: F.y1 + 10 };
  const L = (u, v) => [LD.x1 + u * (LD.x2 - LD.x1) + v * D.x, LD.y1 + v * D.y];
  // the slot: the logo's trapezoid, wide at the back, narrow at the front
  const S = { bl: L(0.22, 0.68), br: L(0.78, 0.68), fr: L(0.69, 0.32), fl: L(0.31, 0.32) };
  const SLOT = { x: (S.fl[0] + S.fr[0]) / 2, y: S.fl[1] };
  // right column first (Hebrew reading order), mirrored tilt
  const STARTS = BOX_CARDS.map((_, i) => {
    const right = i % 2 === 0, row = Math.floor(i / 2);
    return mobile
      ? [right ? AW - 190 : 190, 90 + row * 165, right ? 3 : -3]
      : [right ? AW - 170 : 170, ROWS[row], right ? 3 : -3];
  });
  // desktop: the topics float on a tilted ring around the box
  const ORB = mobile ? null : { cx: (F.x1 + F.x2 + D.x) / 2, cy: 400, rx: 660, ry: 270 };
  return { AW, AH, F, LD, S, SLOT, STARTS, ORB };
}

// a closed polygon with every corner rounded by the same radius
function rpath(pts, r) {
  const n = pts.length; let d = '';
  for (let i = 0; i < n; i++) {
    const [px, py] = pts[(i - 1 + n) % n], [x, y] = pts[i], [nx, ny] = pts[(i + 1) % n];
    const l1 = Math.hypot(px - x, py - y), l2 = Math.hypot(nx - x, ny - y);
    const k = Math.min(r, l1 / 2, l2 / 2);
    const a = [x + ((px - x) / l1) * k, y + ((py - y) / l1) * k], b = [x + ((nx - x) / l2) * k, y + ((ny - y) / l2) * k];
    d += `${i ? 'L' : 'M'}${a[0].toFixed(1)},${a[1].toFixed(1)} Q${x},${y} ${b[0].toFixed(1)},${b[1].toFixed(1)} `;
  }
  return d + 'Z';
}
// outline of a block seen from the front-left: front rect + depth to the back-right
const hull = (x1, x2, y1, y2) => [[x1, y2], [x1, y1], [x1 + D.x, y1 + D.y], [x2 + D.x, y1 + D.y], [x2 + D.x, y2 + D.y], [x2, y2]];
const RAD = 22;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a, b, t) => a + (b - a) * t;
const END_SCALE = 0.62;

export default function BoxScene() {
  const sec = useRef(null);
  const stage = useRef(null);
  const cards = useRef([]);
  const glow = useRef(null);
  const beam = useRef(null);
  const done = useRef(null);
  const [scale, setScale] = useState(1);
  const [phase, setPhase] = useState(0);
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && innerWidth < 600);
  const G = geometry(mobile);
  const { AW, AH, F, LD, S, SLOT, STARTS, ORB } = G;

  useEffect(() => {
    const fit = () => {
      const el = stage.current; if (!el) return;
      const w = el.clientWidth, h = el.clientHeight;
      const m = innerWidth < 600; setMobile(m);
      const g = geometry(m);
      setScale(Math.min(w / g.AW, h / g.AH, 1.15) * (m ? 1 : 0.96));
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(stage.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const N = BOX_CARDS.length;
    const t0 = performance.now();
    let vis = true;
    const io = new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) loop(); }, { rootMargin: '100px' });
    io.observe(sec.current);
    const startAt = (i, time) => {
      if (!ORB) return STARTS[i];
      const a = (i / N) * Math.PI * 2 - Math.PI / 2 + (reduce ? 0 : time * 0.00012);
      const depth = Math.sin(a); // -1 back (top) .. 1 front (bottom)
      return [ORB.cx + Math.cos(a) * ORB.rx, ORB.cy + depth * ORB.ry + Math.sin(time * 0.0012 + i * 1.7) * 7, Math.cos(a) * -5, 1.2 + (depth + 1) * 0.13, depth];
    };
    const draw = () => {
      const s = sec.current; if (!s) return;
      const now = performance.now() - t0;
      const r = s.getBoundingClientRect();
      const span = Math.max(1, r.height - innerHeight);
      const p = reduce ? 0 : clamp(-r.top / span);
      let inside = 0, dropping = 0;
      cards.current.forEach((el, i) => {
        if (!el) return;
        const [sx, sy, r0, s0 = 1, dp = 0] = startAt(i, now);
        const st = 0.04 + i * 0.09, t = ease(clamp((p - st) / 0.2));
        if (t >= 0.99) inside++;
        // fly to a point above the slot, then drop straight down through it
        const hx = SLOT.x, hy = SLOT.y - 170;
        let x, y, sc, rot;
        if (t < 0.7) {
          const k = t / 0.7;
          const cx = lerp(sx, hx, 0.55), cy = Math.min(sy, hy) - 90;
          x = (1 - k) ** 2 * sx + 2 * (1 - k) * k * cx + k * k * hx;
          y = (1 - k) ** 2 * sy + 2 * (1 - k) * k * cy + k * k * hy;
          sc = lerp(s0, END_SCALE, k); rot = lerp(r0, 0, k);
        } else {
          const k = (t - 0.7) / 0.3;
          dropping = Math.max(dropping, Math.sin(k * Math.PI));
          x = hx; y = lerp(hy, SLOT.y + CH * END_SCALE / 2 + 6, k * k); sc = END_SCALE; rot = 0;
        }
        el.style.transform = `translate(${x - CW / 2}px,${y - CH / 2}px) rotate(${rot}deg) scale(${sc})`;
        el.style.zIndex = t > 0 ? 20 + i : Math.round(10 + dp * 5);
        el.style.filter = t > 0 || !ORB ? '' : `saturate(${0.85 + (dp + 1) * 0.1}) brightness(${0.94 + (dp + 1) * 0.04})`;
        if (t >= 0.7) { const ly = (SLOT.y - y) / sc + CH / 2; el.style.clipPath = `inset(0 0 ${Math.max(0, Math.min(CH, CH - ly))}px 0)`; }
        else el.style.clipPath = '';
        el.style.opacity = t >= 0.99 ? 0 : 1;
      });
      const fill = inside / N;
      glow.current && (glow.current.style.opacity = 0.15 + dropping * 0.6 + fill * 0.25);
      beam.current && (beam.current.style.opacity = dropping * 0.7 + (fill === 1 ? 0.45 : 0));
      done.current && (done.current.style.opacity = clamp((p - 0.86) / 0.08));
      setPhase(p < 0.03 ? 0 : fill < 1 ? 1 : 2);
    };
    const loop = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { draw(); if (vis && ORB && !reduce) loop(); }); };
    const on = () => { if (!(vis && ORB && !reduce)) loop(); };
    loop();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { io.disconnect(); removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [mobile]);

  const bodyHull = rpath(hull(F.x1, F.x2, F.y1, F.y2), RAD);
  const lidHull = rpath(hull(LD.x1, LD.x2, LD.y1, LD.y2), RAD);
  const bodySide = [P(F.x2, F.y1), P(F.x2 + D.x, F.y1 + D.y), P(F.x2 + D.x, F.y2 + D.y), P(F.x2, F.y2)].join(' ');
  const lidTop = [P(LD.x1, LD.y1), P(LD.x2, LD.y1), P(LD.x2 + D.x, LD.y1 + D.y), P(LD.x1 + D.x, LD.y1 + D.y)].join(' ');
  const lidSide = [P(LD.x2, LD.y1), P(LD.x2 + D.x, LD.y1 + D.y), P(LD.x2 + D.x, LD.y2 + D.y), P(LD.x2, LD.y2)].join(' ');
  const slot = [S.bl, S.br, S.fr, S.fl].map((q) => P(...q)).join(' ');
  const slotWall = [S.bl, S.br, [S.br[0] - 4, S.br[1] + 12], [S.bl[0] + 4, S.bl[1] + 12]].map((q) => P(...q)).join(' ');
  // cards are clipped below the slot's front lip, so they look like they go *into* the box
  const cx = (F.x1 + F.x2) / 2;

  const caption = ['חדשות, תורה, מוזיקה, וידאו ועוד', 'כל נושא נכנס דרך החריץ…', 'הכל במקום אחד. בתיבה.'][phase];

  return (
    <section className="blk bx2" id="box" ref={sec} aria-label="כל העולם שלך בתיבה אחת">
      <div className="bx2-sticky">
        <div className="bx2-head">
          <h2>כל העולם שלך,<br /><span>בתיבה אחת</span></h2>
          <p aria-live="polite" key={phase}>{caption}</p>
        </div>
        <div className="bx2-stage" ref={stage}>
          <div className="bx2-board" style={{ width: AW, height: AH, transform: `translate(-50%,-50%) scale(${scale})` }}>
            <svg className="bx2-svg" viewBox={`0 0 ${AW} ${AH}`} aria-hidden="true">
              <defs>
                <radialGradient id="bxShadow"><stop offset="0" stopColor="#0A1F7A" stopOpacity=".42" /><stop offset="1" stopColor="#0A1F7A" stopOpacity="0" /></radialGradient>
                <linearGradient id="bxFront" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stopColor="#FFB547" /><stop offset=".45" stopColor="#FF9610" /><stop offset="1" stopColor="#EE7A00" /></linearGradient>
                <linearGradient id="bxSide" x1="0" y1="0" x2="1" y2=".4"><stop offset="0" stopColor="#E7700A" /><stop offset="1" stopColor="#B4520A" /></linearGradient>
                <linearGradient id="bxTop" x1="0" y1="1" x2=".8" y2="0"><stop offset="0" stopColor="#FFC676" /><stop offset=".55" stopColor="#FFAA3E" /><stop offset="1" stopColor="#F59222" /></linearGradient>
                <linearGradient id="bxSlot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#010626" /><stop offset="1" stopColor="#0a1f7a" /></linearGradient>
                <linearGradient id="bxShine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".42" /><stop offset=".35" stopColor="#fff" stopOpacity="0" /></linearGradient>
                <linearGradient id="bxAO" x1="0" y1="0" x2="0" y2="1"><stop offset=".6" stopColor="#7a2e00" stopOpacity="0" /><stop offset="1" stopColor="#7a2e00" stopOpacity=".28" /></linearGradient>
                <linearGradient id="bxEdge" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#9a3f00" stopOpacity="0" /><stop offset="1" stopColor="#9a3f00" stopOpacity=".28" /></linearGradient>
                <radialGradient id="bxGlow"><stop offset="0" stopColor="#FFF1C4" stopOpacity="1" /><stop offset=".4" stopColor="#FFC45C" stopOpacity=".55" /><stop offset="1" stopColor="#FF9610" stopOpacity="0" /></radialGradient>
                <linearGradient id="bxBeam" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFE08F" stopOpacity=".85" /><stop offset="1" stopColor="#FFE08F" stopOpacity="0" /></linearGradient>
                <filter id="bxBlur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="16" /></filter>
                <filter id="bxSoft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" /></filter>
                <clipPath id="bxBodyClip"><path d={bodyHull} /></clipPath>
                <clipPath id="bxLidClip"><path d={lidHull} /></clipPath>
                <linearGradient id="bxLidFront" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFB347" /><stop offset="1" stopColor="#F08400" /></linearGradient>
                <linearGradient id="bxLidSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#D96A06" /><stop offset="1" stopColor="#A9500C" /></linearGradient>
                <linearGradient id="bxBevelH" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset=".5" stopColor="#FFF3DC" stopOpacity=".85" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
                <linearGradient id="bxBevelV" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#FFD08A" stopOpacity="0" /><stop offset=".45" stopColor="#FFD08A" stopOpacity=".7" /><stop offset="1" stopColor="#8a3a00" stopOpacity=".0" /></linearGradient>
                <linearGradient id="bxLidShadow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6a2800" stopOpacity=".45" /><stop offset="1" stopColor="#6a2800" stopOpacity="0" /></linearGradient>
              </defs>
              {ORB && <g className="bx2-ring">
                <ellipse cx={ORB.cx} cy={ORB.cy} rx={ORB.rx} ry={ORB.ry} fill="none" stroke="#FF9610" strokeOpacity=".28" strokeWidth="2" strokeDasharray="2 12" strokeLinecap="round" />
                <ellipse cx={ORB.cx} cy={ORB.cy} rx={ORB.rx - 70} ry={ORB.ry - 34} fill="none" stroke="#254DED" strokeOpacity=".1" strokeWidth="1.5" />
              </g>}
              {/* floor shadow */}
              <ellipse cx={cx + 60} cy={F.y2 + 10} rx="380" ry="46" fill="url(#bxShadow)" />
              <path d={`M${F.x1 + 20},${F.y2 + 2} L${F.x2 + D.x - 10},${F.y2 + D.y + 4} L${F.x2 + D.x + 30},${F.y2 + D.y + 20} L${F.x1 + 60},${F.y2 + 22} Z`} fill="#0A1F7A" opacity=".28" filter="url(#bxBlur)" />

              {/* body: one rounded hull, faces painted inside it so every outer corner has the same radius */}
              <g clipPath="url(#bxBodyClip)">
                <path d={bodyHull} fill="url(#bxSide)" />
                <polygon points={bodySide} fill="url(#bxSide)" />
                <rect x={F.x1} y={F.y1 - 4} width={F.x2 - F.x1} height={F.y2 - F.y1 + 4} fill="url(#bxFront)" />
                <rect x={F.x1} y={F.y1} width={F.x2 - F.x1} height={F.y2 - F.y1} fill="url(#bxAO)" />
                <polygon points={`${F.x1},${F.y1} ${F.x1 + 190},${F.y1} ${F.x1 + 50},${F.y2} ${F.x1},${F.y2}`} fill="url(#bxShine)" />
                <rect x={F.x2 - 50} y={F.y1} width="50" height={F.y2 - F.y1} fill="url(#bxEdge)" />
                {/* rounded vertical edge between front and side */}
                <rect x={F.x2 - 5} y={F.y1} width="12" height={F.y2 - F.y1} fill="url(#bxBevelV)" />
                {/* shadow the lid throws on the body */}
                <rect x={F.x1} y={F.y1 + 6} width={F.x2 - F.x1 + D.x} height="26" fill="url(#bxLidShadow)" />
              </g>
              <path d={bodyHull} fill="none" stroke="#FFD49A" strokeOpacity=".35" strokeWidth="2" />

              {/* lid */}
              <g clipPath="url(#bxLidClip)">
                <path d={lidHull} fill="url(#bxSide)" />
                <polygon points={lidSide} fill="url(#bxLidSide)" />
                <polygon points={lidTop} fill="url(#bxTop)" />
                <rect x={LD.x1} y={LD.y1} width={LD.x2 - LD.x1} height={LD.y2 - LD.y1} fill="url(#bxLidFront)" />
                {/* rounded edges: soft highlight along the front-top edge, shade along the front-side edge */}
                <rect x={LD.x1} y={LD.y1 - 5} width={LD.x2 - LD.x1} height="10" fill="url(#bxBevelH)" />
                <rect x={LD.x2 - 5} y={LD.y1} width="12" height={LD.y2 - LD.y1} fill="url(#bxBevelV)" />
                <polygon points={`${LD.x2 - 4},${LD.y1} ${LD.x2 + D.x - 4},${LD.y1 + D.y} ${LD.x2 + D.x + 6},${LD.y1 + D.y} ${LD.x2 + 6},${LD.y1}`} fill="#fff" opacity=".18" />
              </g>
              <path d={lidHull} fill="none" stroke="#FFE2B3" strokeOpacity=".55" strokeWidth="2" />

              {/* the slot in the lid */}
              <polygon points={slot} fill="#C9600E" stroke="#C9600E" strokeWidth="10" strokeLinejoin="round" filter="url(#bxSoft)" opacity=".55" />
              <polygon points={slot} fill="url(#bxSlot)" stroke="#2a1300" strokeOpacity=".5" strokeWidth="3" strokeLinejoin="round" />
              <polygon points={slotWall} fill="#B5530A" opacity=".85" />
              <path d={`M${S.fl[0]},${S.fl[1] + 1} L${S.fr[0]},${S.fr[1] + 1}`} stroke="#FFE7B8" strokeWidth="3" strokeLinecap="round" />
              <ellipse ref={glow} cx={SLOT.x + 20} cy={SLOT.y - 14} rx="150" ry="46" fill="url(#bxGlow)" opacity=".15" style={{ mixBlendMode: 'screen' }} />
              <polygon ref={beam} points={`${S.fl[0]},${S.fl[1]} ${S.fr[0]},${S.fr[1]} ${S.br[0] + 70},40 ${S.bl[0] - 70},40`} fill="url(#bxBeam)" opacity="0" style={{ mixBlendMode: 'screen' }} />

              {/* name on the front, pressed into the box */}
              <text x={cx} y={F.y1 + 160} textAnchor="middle" fill="#A84A00" opacity=".5" fontFamily="Anael, Heebo, sans-serif" fontWeight="700" fontSize="100" transform="translate(0,3)">התיבה</text>
              <text x={cx} y={F.y1 + 160} textAnchor="middle" fill="#fff" fontFamily="Anael, Heebo, sans-serif" fontWeight="700" fontSize="100">התיבה</text>
              <rect x={cx - 70} y={F.y1 + 184} width="140" height="4" rx="2" fill="#fff" opacity=".55" />
              <g ref={done} style={{ opacity: 0 }}>
                <text x={cx} y={F.y1 + 220} textAnchor="middle" fill="#fff" fontFamily="Ping, Heebo, sans-serif" fontWeight="700" fontSize="28">עולם התוכן שלך</text>
              </g>
            </svg>

            <div className="bx2-cards">
              {BOX_CARDS.map((c, i) => (
                <span key={c.label} className="bx2-card" ref={(el) => (cards.current[i] = el)} style={bg(c.image, false)}>
                  <em>{c.label}</em>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
