import { useEffect, useState } from 'react';
import { WEATHER } from '../data/content.js';

// Live weather from Open-Meteo (free, no key). Falls back to the static demo rows.
const CODES = [
  [[0], 'בהיר'], [[1, 2], 'מעונן חלקית'], [[3], 'מעונן'], [[45, 48], 'ערפל'],
  [[51, 53, 55, 56, 57], 'טפטוף'], [[61, 63, 80, 81], 'גשם'], [[65, 82], 'גשם חזק'],
  [[66, 67], 'גשם קר'], [[71, 73, 75, 77, 85, 86], 'שלג'], [[95, 96, 99], 'סופת רעמים'],
];
const desc = (c) => (CODES.find(([l]) => l.includes(c)) || [, ''])[1];
const DAY = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];

// regions for the header weather panel (static fallback until the live call answers)
export const REGIONS = [
  { n: 'ירושלים', lat: 31.778, lon: 35.235, t: '14°', d: 'מעונן חלקית' },
  { n: 'בני ברק', lat: 32.084, lon: 34.834, t: '19°', d: 'מעונן חלקית' },
  { n: 'חיפה', lat: 32.794, lon: 34.99, t: '18°', d: 'מעונן חלקית' },
  { n: 'צפת', lat: 32.965, lon: 35.496, t: '11°', d: 'מעונן' },
  { n: 'בית שמש', lat: 31.747, lon: 34.988, t: '16°', d: 'בהיר' },
  { n: 'אלעד', lat: 32.052, lon: 34.951, t: '18°', d: 'בהיר' },
  { n: 'באר שבע', lat: 31.252, lon: 34.791, t: '20°', d: 'בהיר' },
  { n: 'אילת', lat: 29.558, lon: 34.952, t: '25°', d: 'בהיר' },
];
export function useRegions(active) {
  const [r, setR] = useState(REGIONS);
  useEffect(() => {
    if (!active) return;
    const ctl = new AbortController();
    const q = (k) => REGIONS.map((x) => x[k]).join(',');
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${q('lat')}&longitude=${q('lon')}&current=temperature_2m,weather_code&timezone=Asia%2FJerusalem`, { signal: ctl.signal })
      .then((x) => (x.ok ? x.json() : Promise.reject()))
      .then((d) => { const a = Array.isArray(d) ? d : [d]; setR(REGIONS.map((x, i) => (a[i] ? { ...x, t: `${Math.round(a[i].current.temperature_2m)}°`, d: desc(a[i].current.weather_code) } : x))); })
      .catch(() => {});
    return () => ctl.abort();
  }, [active]);
  return r;
}

export function useWeather() {
  const [w, setW] = useState(WEATHER);
  useEffect(() => {
    const ctl = new AbortController();
    fetch('https://api.open-meteo.com/v1/forecast?latitude=31.778&longitude=35.235&current=temperature_2m,weather_code&daily=temperature_2m_max,weather_code&timezone=Asia%2FJerusalem&forecast_days=4', { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        const now = `${Math.round(d.current.temperature_2m)}°`;
        const rows = [{ n: 'עכשיו', t: `${now} ${desc(d.current.weather_code)}` }];
        d.daily.time.slice(1).forEach((day, i) => {
          const label = i === 0 ? 'מחר' : DAY[new Date(day).getDay()];
          rows.push({ n: label, t: `${Math.round(d.daily.temperature_2m_max[i + 1])}° ${desc(d.daily.weather_code[i + 1])}` });
        });
        setW({ city: 'ירושלים', now, rows, live: true });
      })
      .catch(() => {});
    return () => ctl.abort();
  }, []);
  return w;
}
