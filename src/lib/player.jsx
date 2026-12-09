import { createContext, useContext, useEffect, useMemo, useRef, useState } from 'react';

// One shared "now playing" state for the whole site: hero channels, podcasts,
// shiurim and the music device all go through it, and the mini-player shows it.
// Real streams: set `src` on an item and this will play it through an <audio>.
const Ctx = createContext(null);

export function PlayerProvider({ children }) {
  const [item, setItem] = useState(null); // {key,title,sub,len,src?}
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const audio = useRef(null);

  useEffect(() => {
    if (!playing || !item) return;
    if (item.src) return; // the real <audio> drives progress
    const t = setInterval(() => setPos((p) => (item.len && p + 1 >= item.len ? 0 : p + 1)), 1000);
    return () => clearInterval(t);
  }, [playing, item]);

  useEffect(() => {
    const a = audio.current; if (!a) return;
    if (item?.src) { if (a.src !== item.src) a.src = item.src; playing ? a.play().catch(() => setPlaying(false)) : a.pause(); }
    else a.pause();
  }, [item, playing]);

  const api = useMemo(() => ({
    item, playing, pos,
    isOn: (key) => playing && item?.key === key,
    isCurrent: (key) => item?.key === key,
    toggle(next) {
      if (item?.key === next.key) { setPlaying((p) => !p); return; }
      setItem(next); setPos(next.start || 0); setPlaying(true);
    },
    pause: () => setPlaying(false),
    stop: () => { setPlaying(false); setItem(null); setPos(0); },
    seek: (s) => setPos(s),
  }), [item, playing, pos]);

  return (
    <Ctx.Provider value={api}>
      {children}
      <audio ref={audio} onTimeUpdate={(e) => setPos(Math.floor(e.currentTarget.currentTime))} onEnded={() => setPlaying(false)} hidden />
    </Ctx.Provider>
  );
}

export const usePlayer = () => useContext(Ctx);
export const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
