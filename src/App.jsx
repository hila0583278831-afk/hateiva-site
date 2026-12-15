import { V3 } from './lib/version.js';
import { AdBand, AdBox, AdRails } from './v3/Ads.jsx';
import { useEffect, useMemo, useRef, useState } from 'react';
import Hero from './components/Hero.jsx';
import MobileHero from './components/MobileHero.jsx';
import { MenuDrawer, MiniPlayer, StickyHeader } from './components/Chrome.jsx';
import { SearchModal } from './components/Search.jsx';
import * as S from './components/Sections.jsx';
import BoxScene from './components/BoxScene.jsx';
// import BrandReel from './components/BrandReel.jsx'; // hidden for now
import FlashPanel from './components/FlashPanel.jsx';
import Footer from './components/Footer.jsx';
import Accessibility, { A11yToolbar } from './components/Accessibility.jsx';
import { useMedia, useNow, useRevealAll } from './lib/hooks.js';
import { useWeather } from './lib/weather.js';

function useRoute() {
  const get = () => (location.hash === '#accessibility' ? '/accessibility' : '/');
  const [r, setR] = useState(get);
  useEffect(() => { const on = () => setR(get()); addEventListener('hashchange', on); return () => removeEventListener('hashchange', on); }, []);
  return r;
}

const DAYS = ['ראשון', 'שני', 'שלישי', 'רביעי', 'חמישי', 'שישי', 'שבת'];
const placeholderDay = (d) => ({ city: 'ירושלים', weekday: DAYS[d.getDay()], hebDate: '', hebDayMonth: '', zmanim: [], next: { n: '', t: '' }, sunset: '', candles: '', havdalah: '', parasha: '', holiday: '', chanukahCandle: '', daf: '' });

export default function App() {
  const route = useRoute();
  const now = useNow(60000);
  const [calc, setCalc] = useState(null);
  useEffect(() => { import('./lib/jewishTime.js').then((m) => setCalc(() => m.jewishDay)); }, []);
  const day = useMemo(() => (calc ? calc(now) : placeholderDay(now)), [calc, now.getHours(), now.getMinutes()]);
  const weather = useWeather();
  const mobile = useMedia('(max-width: 760px)');
  const [menu, setMenu] = useState(false);       // desktop dropdown inside hero
  const [drawer, setDrawer] = useState(false);   // full menu drawer
  const [search, setSearch] = useState(false);
  const [lead, setLead] = useState(null);
  const [stuck, setStuck] = useState(false);
  const heroEnd = useRef(null);

  useRevealAll(route + mobile);

  useEffect(() => {
    const el = heroEnd.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setStuck(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el); return () => io.disconnect();
  }, [route]);

  useEffect(() => {
    const k = (e) => {
      if (e.key === '/' && !/input|textarea/i.test(document.activeElement?.tagName)) { e.preventDefault(); setSearch(true); }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch(true); }
    };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, []);

  useEffect(() => { if (route !== '/') scrollTo(0, 0); }, [route]);
  useEffect(() => { const w = () => setLead('write'); addEventListener('teiva-write', w); return () => removeEventListener('teiva-write', w); }, []);

  const LEADS = {
    ad: { title: 'פרסום בתיבה', sub: 'השאירו פרטים ונחזור עם הצעה מותאמת.', fields: [['name', 'שם מלא'], ['business', 'שם העסק'], ['phone', 'טלפון', 'tel'], ['note', 'במה תרצו לפרסם?', 'textarea', false]] },
    write: { title: 'שלחו כתבה לשטח הציבורי', sub: 'אתם כותבים, אנחנו מפרסמים. כל כתבה עוברת עריכה ובדיקה לפני שהיא עולה.', fields: [['name', 'שם מלא'], ['phone', 'טלפון', 'tel'], ['title', 'כותרת הכתבה'], ['text', 'הכתבה', 'textarea']] },
    rav: { title: 'שאלה לרב', sub: 'השאלה נשלחת לבית ההוראה של התיבה. התשובה תגיע אליכם בטלפון או תפורסם באתר בלי פרטים מזהים.', fields: [['name', 'שם (לא יפורסם)'], ['phone', 'טלפון', 'tel'], ['topic', 'נושא', 'text', false], ['text', 'השאלה', 'textarea']] },
    post: { title: 'פרסום מודעה בלוח', sub: 'מודעה בחינם. כל מודעה עוברת בדיקה לפני שהיא עולה.', fields: [['title', 'כותרת המודעה'], ['price', 'מחיר', 'text', false], ['city', 'עיר'], ['phone', 'טלפון ליצירת קשר', 'tel'], ['text', 'תיאור', 'textarea', false]] },
  };

  return (
    <>
      <a className="skip" href="#main">דילוג לתוכן הראשי</a>
      <StickyHeader show={stuck || route !== '/'} onSearch={() => setSearch(true)} onMenu={() => setDrawer(true)} day={day} weather={weather} />
      {route === '/accessibility' ? (
        <main id="main" className="page"><Accessibility /></main>
      ) : (
        <>
          {mobile
            ? <MobileHero day={day} weather={weather} onOpenMenu={() => setDrawer(true)} />
            : <Hero day={day} weather={weather} menuOpen={false} setMenuOpen={setMenu} onOpenMenu={() => setDrawer(true)} />}
          <div ref={heroEnd} aria-hidden="true" />
          <main id="main" className="rest">
            <S.SearchSection />
            {V3 && <AdBand tone="light" onClick={() => setLead('ad')} />}
            {!V3 && <BoxScene />}{/* v3: hidden for now (Hila 12-15), keep for later */}
            {/* <BrandReel /> hidden for now at Hila's request */}
            {!V3 && <S.NewsSection />}
            {!V3 && <S.StatsSection />}{/* v3: hidden, kept for a future landing page (Hila 12-15) */}
            <S.ShortsSection />
            <S.VodSection />
            <S.PodcastsSection />
            <S.TorahSection day={day} />
            {V3 && <S.RavSection onAsk={() => setLead('rav')} aside={<AdBox onClick={() => setLead('ad')} />} />}
            {V3 && <AdBand tone="night" slot="w2" onClick={() => setLead('ad')} />}
            <S.BoardSection onPost={() => setLead('post')} />
            <S.MusicSection />
            <S.GallerySection />
            <S.KidsSection />
            {V3 && <AdBand tone="cream" slot="w3" onClick={() => setLead('ad')} />}
            <S.RecipesSection />
            <S.EventsSection />
            <S.ClosingRow onContact={() => setLead('ad')} />
          </main>
        </>
      )}
      {V3 && route !== '/accessibility' && <AdRails show={stuck} onClick={() => setLead('ad')} />}
      <Footer />
      <MenuDrawer open={drawer} onClose={() => setDrawer(false)} onSearch={() => setSearch(true)} day={day} />
      {search && <SearchModal onClose={() => setSearch(false)} />}
      <FlashPanel />
      {lead && <S.LeadForm {...LEADS[lead]} onClose={() => setLead(null)} />}
      <MiniPlayer />
      <A11yToolbar />
    </>
  );
}
