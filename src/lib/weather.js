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
