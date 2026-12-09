import { Location, HDate, HebrewCalendar, Zmanim, flags } from '@hebcal/core';
import '@hebcal/learning';

const stripNikud = (s = '') => s.replace(/[֑-ׇ]/g, '');
const hm = (d) => d ? d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Jerusalem' }) : '';
const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];

export const CITIES = ['Jerusalem', 'Bnei Brak', 'Tel Aviv', 'Haifa', 'Beer Sheva', 'Ashdod'];
export const CITY_HE = { 'Jerusalem': 'ירושלים', 'Bnei Brak': 'בני ברק', 'Tel Aviv': 'תל אביב', 'Haifa': 'חיפה', 'Beer Sheva': 'באר שבע', 'Ashdod': 'אשדוד' };

function getLocation(city) {
  return Location.lookup(city) || Location.lookup('Jerusalem');
}

/** All the "Jewish time" data the site shows, computed offline for a city. */
export function jewishDay(now = new Date(), city = 'Jerusalem') {
  const loc = getLocation(city);
  const hd = new HDate(now);
  const z = new Zmanim(loc, now, false);
  const list = [
    ['עלות השחר', z.alotHaShachar()],
    ['הנץ החמה', z.sunrise()],
    ['סוף זמן ק״ש (גר״א)', z.sofZmanShma()],
    ['סוף זמן תפילה (גר״א)', z.sofZmanTfilla()],
    ['חצות היום', z.chatzot()],
    ['מנחה גדולה', z.minchaGedola()],
    ['פלג המנחה', z.plagHaMincha()],
    ['שקיעה', z.sunset()],
    ['צאת הכוכבים', z.tzeit(7.083)],
  ].filter(([, d]) => d && !isNaN(d));
  const next = list.find(([, d]) => d > now) || list[0];

  const events = HebrewCalendar.calendar({
    start: now, end: new Date(+now + 8 * 864e5), location: loc,
    candlelighting: true, sedrot: true, il: true, locale: 'he',
  });
  const find = (f) => events.find((e) => e.getFlags() & f);
  const candles = find(flags.LIGHT_CANDLES);
  const havdalah = events.find((e) => e.getDesc() === 'Havdalah');
  const parasha = find(flags.PARSHA_HASHAVUA);
  const todayHolidays = HebrewCalendar.getHolidaysOnDate(hd, true) || [];
  const chanukah = events.find((e) => e.getFlags() & flags.CHANUKAH_CANDLES && new HDate(e.getDate().greg()).isSameDate(hd));

  let daf = '';
  try {
    const d = HebrewCalendar.calendar({ start: now, end: now, dailyLearning: { dafYomi: true }, locale: 'he', noHolidays: true });
    const ev = d.find((e) => e.getFlags() & flags.DAF_YOMI);
    if (ev) daf = stripNikud(ev.render('he')).replace(/^דף יומי:\s*/, '');
  } catch { /* optional */ }

  return {
    city: CITY_HE[city] || city,
    weekday: DAYS[now.getDay()],
    hebDate: stripNikud(hd.renderGematriya(true)),
    hebDayMonth: stripNikud(hd.renderGematriya(true)).split(' ').slice(0, 2).join(' '),
    zmanim: list.map(([n, d]) => ({ n, t: hm(d) })),
    next: { n: next[0], t: hm(next[1]) },
    sunset: hm(z.sunset()),
    candles: candles ? hm(candles.eventTime) : '',
    havdalah: havdalah ? hm(havdalah.eventTime) : '',
    parasha: parasha ? stripNikud(parasha.render('he')).replace('פרשת ', '') : '',
    holiday: todayHolidays.map((h) => stripNikud(h.render('he'))).find((s) => !s.startsWith('ערב')) || '',
    chanukahCandle: chanukah ? stripNikud(chanukah.render('he')) : '',
    daf,
  };
}
