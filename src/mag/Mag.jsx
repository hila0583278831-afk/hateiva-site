import { useEffect, useState } from 'react';
import * as C from '../data/content.js';

// Version 2: a clean news magazine. Same content as the main site, no motion, strong navigation, articles first.
const B = import.meta.env.BASE_URL;
const NAV = [
  ['ראשי', '#top'], ['ערוצים', '#channels'], ['חדשות', '#news'], ['דעות', '#opinion'], ['תורה', '#torah'], ['שאל את הרב', '#rav'], ['מגזין', '#feature'],
  ['משפחה', '#family'], ['וידאו', '#video'], ['פודקאסטים', '#podcasts'], ['מוזיקה', '#music'], ['גלריות', '#galleries'], ['מתכונים', '#recipes'], ['ילדים', '#kids'],
  ['קהילה', '#community'], ['דרושים', '#jobs'], ['פרסמו אצלנו', '#ads'],
];

const Img = ({ src, alt = '', ratio = '16/10', className = '' }) => (
  <span className={'m-img ' + className} style={{ aspectRatio: ratio }}><img src={src} alt={alt} loading="lazy" /></span>
);
const Kicker = ({ children, tone }) => <span className={'m-kick' + (tone ? ' ' + tone : '')}>{children}</span>;
const Head = ({ title, sub, more, href = '#' }) => (
  <header className="m-sh">
    <h2>{title}</h2>
    {sub && <p>{sub}</p>}
    {more && <a href={href}>{more} ‹</a>}
  </header>
);

function useDay() {
  const [day, setDay] = useState(null);
  useEffect(() => { import('../lib/jewishTime.js').then((m) => setDay(m.jewishDay(new Date()))).catch(() => {}); }, []);
  return day;
}

/* ---------- top: utility bar, masthead, navigation, flash line ---------- */
function Top() {
  const day = useDay();
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="m-util">
        <div className="m-wrap">
          <span>{day ? `יום ${day.weekday} · ${day.hebDayMonth}` : 'התיבה'}{day?.parasha ? ` · פרשת ${day.parasha}` : ''}</span>
          <span>{C.WEATHER.city} {C.WEATHER.now}</span>
          {day?.next && <span>{day.next.n} {day.next.t}</span>}
          <span className="m-util-end"><a href="#">פרסמו אצלנו</a><a href="#">צור קשר</a><a href="#" className="m-live">● שידור חי</a></span>
        </div>
      </div>
      <div className="m-mast" id="top">
        <div className="m-wrap">
          <a href="#top" className="m-logo"><img src={`${B}img/logo-color.webp?v=5`} alt="התיבה, אתר הבית של הציבור החרדי" /></a>
          <form className="m-search" role="search" onSubmit={(e) => e.preventDefault()}>
            <input type="search" placeholder="חיפוש כתבות, שיעורים, מתכונים" aria-label="חיפוש באתר" />
          </form>
          <a href="#newsletter" className="m-btn">הירשמו לניוזלטר</a>
        </div>
      </div>
      <nav className="m-nav" aria-label="ניווט ראשי">
        <div className="m-wrap">
          <button className="m-burger" aria-expanded={open} aria-controls="m-menu" onClick={() => setOpen(!open)}><i /><i /><i /><span className="sr">תפריט</span></button>
          <ul id="m-menu" className={open ? 'open' : ''}>
            {NAV.map(([l, h], i) => <li key={l}><a href={h} className={i === 0 ? 'on' : ''} onClick={() => setOpen(false)}>{l}</a></li>)}
          </ul>
        </div>
      </nav>
      <div className="m-flash">
        <div className="m-wrap">
          <b>מבזקים</b>
          <ul>{C.FLASH.slice(0, 4).map((f) => <li key={f.text}><time>{f.time}</time>{f.text}</li>)}</ul>
          <a href="#news">לכל המבזקים ‹</a>
        </div>
      </div>
    </>
  );
}

/* ---------- 1. front page: lead + secondary + most read ---------- */
function Front() {
  const [lead, ...rest] = C.STORIES;
  const most = [...C.FLASH].sort((a, b) => b.likes - a.likes).slice(0, 5);
  return (
    <section className="m-front m-wrap" aria-label="כתבות ראשיות">
      <article className="m-lead">
        <a href="#"><Img src={lead.image} ratio="16/9" /></a>
        <Kicker>{lead.kicker}</Kicker>
        <h1><a href="#">{lead.title}</a></h1>
        <p>{lead.excerpt}</p>
        <span className="m-meta">מערכת התיבה · {lead.time}</span>
      </article>
      <div className="m-second">
        {rest.map((s) => (
          <article key={s.title} className="m-row">
            <a href="#"><Img src={s.image} ratio="4/3" /></a>
            <div><Kicker>{s.kicker}</Kicker><h3><a href="#">{s.title}</a></h3><span className="m-meta">{s.time}</span></div>
          </article>
        ))}
      </div>
      <aside className="m-most" aria-label="הנקראים ביותר">
        <h2>הנקראים ביותר</h2>
        <ol>{most.map((f, i) => <li key={f.text}><span>{i + 1}</span><a href="#"><small>{f.cat}</small>{f.text}</a></li>)}</ol>
      </aside>
    </section>
  );
}

/* ---------- 2. news: one wide story + three columns + headline list ---------- */
function News() {
  const N = C.NEWS;
  const cards = [
    { cat: N.side1.cat, title: N.side1.title, image: N.side1.image },
    { cat: N.side2.cat, title: N.side2.title, image: N.side2.image },
  ];
  return (
    <section className="m-sec m-wrap" id="news">
      <Head title="חדשות" more="לכל החדשות" href="#news" />
      <div className="m-news">
        <article className="m-wide">
          <a href="#"><Img src={N.lead.image} ratio="3/2" /></a>
          <div><Kicker>{N.lead.cat}</Kicker><h3><a href="#">{N.lead.title}</a></h3><p>{N.feature.text}</p><span className="m-meta">לפני שעה</span></div>
        </article>
        <ul className="m-heads">
          <li><Kicker tone="o">דחוף</Kicker><a href="#">{N.urgent.title}</a></li>
          {C.FLASH.slice(3, 7).map((f) => <li key={f.text}><Kicker>{f.cat}</Kicker><a href="#">{f.text}</a></li>)}
        </ul>
        {cards.map((c) => (
          <article key={c.title} className="m-card">
            <a href="#"><Img src={c.image} /></a>
            <Kicker>{c.cat}</Kicker><h3><a href="#">{c.title}</a></h3>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 3. opinion: columnists, text first ---------- */
function Opinion() {
  return (
    <section className="m-band cream" id="opinion">
      <div className="m-wrap">
        <Head title="דעות וטורים" sub="אתם כותבים, אנחנו מפרסמים" more="שלחו כתבה" href="#" />
        <div className="m-cols">
          {C.PUBLIC_ARTICLES.slice(0, 4).map((a) => (
            <article key={a.title} className="m-col">
              <span className="m-av" aria-hidden="true">{a.author.split(' ').map((w) => w[0]).join('')}</span>
              <b className="m-by">{a.author}</b>
              <h3><a href="#">{a.title}</a></h3>
              <p>{a.excerpt}</p>
              <span className="m-meta">{a.cat} · {a.read} דק׳ קריאה</span>
            </article>
          ))}
        </div>
        <ul className="m-more">
          {C.PUBLIC_ARTICLES.slice(4).map((a) => <li key={a.title}><a href="#"><b>{a.author}:</b> {a.title}</a></li>)}
        </ul>
      </div>
    </section>
  );
}

/* ---------- 4. torah: featured lesson + daily timetable ---------- */
function Torah({ day }) {
  const T = C.TORAH.featured;
  return (
    <section className="m-sec m-wrap" id="torah">
      <Head title="תורה" more="לכל השיעורים" />
      <div className="m-torah">
        <article className="m-tfeat">
          <a href="#"><Img src={T.image} ratio="16/9" /></a>
          <div>
            <Kicker>{T.meta}</Kicker>
            <h3><a href="#">{T.title.join(' ')}</a></h3>
            <span className="m-meta">{T.rav}</span>
          </div>
        </article>
        <div className="m-tside">
          <h4>שיעורי היום</h4>
          <table><tbody>
            {C.SHIURIM.map((s) => <tr key={s.name}><th>{s.time}</th><td><b>{s.name}</b>{s.rav}</td><td><a href="#">האזינו</a></td></tr>)}
          </tbody></table>
        </div>
      </div>
      <div className="m-tboxes">
        <a href="#rav" className="m-tbox"><small>בית ההוראה</small><b>שאלו את הרב</b><span>{C.TORAH.extra.title}</span></a>
        <a href="#" className="m-tbox"><small>פרשת השבוע</small><b>{day?.parasha ? `פרשת ${day.parasha}` : 'פרשת השבוע'}</b><span>דבר תורה, שיעור וסיפור לשולחן השבת</span></a>
        <a href="#" className="m-tbox"><small>דף יומי</small><b>{day?.daf || 'הדף של היום'}</b><span>שיעור בשמע ובווידאו, וסיכום קצר</span></a>
        <a href="#" className="m-tbox"><small>הלכה יומית</small><b>{day?.chanukahCandle ? 'הלכות חנוכה' : 'ההלכה של היום'}</b><span>הלכה אחת בכל יום, 2 דק׳ קריאה</span></a>
      </div>
    </section>
  );
}

/* ---------- 5. weekend magazine: one long read ---------- */
function Feature() {
  const s = C.STORIES[1];
  return (
    <section className="m-feature" id="feature">
      <div className="m-wrap">
        <div className="m-ftext">
          <Kicker tone="o">מגזין סוף שבוע</Kicker>
          <h2><a href="#">{s.title}</a></h2>
          <p>{s.excerpt} כתבה ארוכה על הבית, על ההכנות ועל מה שבאמת חשוב בימים האלה.</p>
          <span className="m-meta">12 דק׳ קריאה</span>
          <a href="#" className="m-btn ghost">לקריאת הכתבה</a>
        </div>
        <Img src={s.image} ratio="4/3" />
      </div>
    </section>
  );
}

/* ---------- 6. family: magazine grid of two sizes ---------- */
function Family() {
  const items = C.PUBLIC_ARTICLES.filter((a) => ['משפחה', 'חינוך', 'בריאות', 'קהילה'].includes(a.cat));
  return (
    <section className="m-sec m-wrap" id="family">
      <Head title="משפחה ובית" more="לכל הכתבות" />
      <div className="m-fam">
        {items.map((a, i) => (
          <article key={a.title} className={i === 0 ? 'big' : ''}>
            <a href="#"><Img src={a.image} ratio={i === 0 ? '4/3' : '16/10'} /></a>
            <Kicker>{a.cat}</Kicker><h3><a href="#">{a.title}</a></h3>
            {i === 0 && <p>{a.excerpt}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}

/* ---------- 7. video: dark band, one large and a list ---------- */
function Video() {
  const [f, ...list] = C.VOD.list;
  return (
    <section className="m-band night" id="video">
      <div className="m-wrap">
        <Head title="וידאו" sub="תוכניות, סדרות ושיעורים מצולמים" more="לכל הסרטונים" />
        <div className="m-vid">
          <a href="#" className="m-vbig"><Img src={f.image} ratio="16/9" /><span className="m-play" aria-hidden="true" /><b>{f.title}</b><small>{f.sub} · {f.len}</small></a>
          <ul>{list.map((v) => (
            <li key={v.title}><a href="#"><Img src={v.image} ratio="16/9" /><span><b>{v.title}</b><small>{v.sub} · {v.len}</small></span></a></li>
          ))}</ul>
        </div>
        <Shorts />
      </div>
    </section>
  );
}

/* ---------- 8. podcasts: compact two-column episode list ---------- */
function Podcasts() {
  return (
    <section className="m-sec m-wrap" id="podcasts">
      <Head title="פודקאסטים" more="לכל הפרקים" />
      <ul className="m-pods">
        {C.PODCASTS.slice(0, 8).map((p) => (
          <li key={p.show}>
            <Img src={p.image} ratio="1/1" />
            <div><small>{p.show} · {p.cat}</small><b>{p.ep}</b><span className="m-meta">{p.len}</span></div>
            <a href="#" className="m-listen" aria-label={`האזנה: ${p.show}`}>▶</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ---------- 9. recipes: horizontal cards ---------- */
function Recipes() {
  return (
    <section className="m-band cream" id="recipes">
      <div className="m-wrap">
        <Head title="סודות מהמטבח" more="לכל המתכונים" />
        <div className="m-rec">
          {C.RECIPES.slice(0, 4).map((r) => (
            <article key={r.title}>
              <a href="#"><Img src={r.image} ratio="1/1" /></a>
              <div><Kicker>{r.tag}</Kicker><h3><a href="#">{r.title}</a></h3><span className="m-meta">הכנה {r.prep} · סה״כ {r.total}</span></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 10. kids: three tiles ---------- */
function Kids() {
  return (
    <section className="m-sec m-wrap" id="kids">
      <Head title="עולם הילדים" sub="סיפורים, ניגונים וסרטונים מתוקים, באישור ועדת התוכן" more="לכל התכנים" />
      <div className="m-kids">
        {C.KIDS.map((k) => (
          <a key={k.title} href="#">
            <Img src={k.image} ratio="4/3" />
            <b>{k.title}</b><span>{k.video} · {k.count}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ---------- 11. community: events + classifieds + poll + newsletter ---------- */
function Community() {
  const total = C.POLL.options.reduce((s, [, v]) => s + v, 0);
  return (
    <section className="m-band cream" id="community">
      <div className="m-wrap">
        <Head title="קהילה" more="ללוח המלא" />
        <div className="m-comm">
          <div>
            <h4>אירועים קרובים</h4>
            <ul className="m-events">{C.EVENTS.slice(0, 5).map((e) => (
              <li key={e.title}><span className="m-date"><b>{e.d}</b>{e.m}</span><div><b>{e.title}</b><span>{e.place} · {e.city} · {e.time}</span></div></li>
            ))}</ul>
          </div>
          <div>
            <h4>לוח מודעות</h4>
            <ul className="m-board">{C.CLASSIFIEDS.slice(0, 6).map((c) => (
              <li key={c.title}><small>{c.cat} · {c.city}</small><b>{c.title}</b><span>{c.price}</span></li>
            ))}</ul>
          </div>
          <div className="m-stack">
            <div className="m-poll">
              <small>גולשי התיבה קובעים</small>
              <h4>{C.POLL.question}</h4>
              {C.POLL.options.map(([o, v]) => <div key={o} className="m-bar"><span>{o}</span><i style={{ width: `${Math.round((v / total) * 100)}%` }} /><b>{Math.round((v / total) * 100)}%</b></div>)}
            </div>
            <form className="m-nl" id="newsletter" onSubmit={(e) => e.preventDefault()}>
              <h4>הניוזלטר של התיבה</h4>
              <p>הכתבות הכי טובות של השבוע, פעם בשבוע לפני שבת.</p>
              <div><input type="email" placeholder="כתובת המייל שלכם" aria-label="כתובת מייל" /><button className="m-btn">הרשמה</button></div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- channels: three live channels, cutout presenter on blue ---------- */
function Channels() {
  return (
    <section className="m-band night" id="channels">
      <div className="m-wrap">
        <Head title="ערוצי התיבה" sub="שלושה ערוצים בשידור חי, 24 שעות ביממה" more="לוח השידורים" />
        <div className="m-chans">
          {C.CHANNELS.map((c, i) => (
            <article key={c.id} className="m-chan">
              <span className="m-chimg"><img src={`${B}img/pres-${i + 1}.webp?v=1`} alt="" loading="lazy" /></span>
              <div>
                <span className="m-onair">● עכשיו בשידור</span>
                <h3>{c.name}</h3>
                <p>{c.program}</p>
                <a href="#" className="m-btn">▶ האזינו עכשיו</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- ask the rav: questions list + zmanim of the day ---------- */
function Rav({ day }) {
  const rows = C.RAV.slice(0, 3);
  return (
    <section className="m-band cream" id="rav">
      <div className="m-wrap">
        <Head title="שאל את הרב" sub="בית ההוראה של התיבה: רבנים עונים על שאלות הגולשים" more="לכל השאלות והתשובות" />
        <div className="m-rav">
          <div className="m-ravq">
            <ul>{rows.map((r) => <li key={r.n}><a href="#"><b>{r.n}</b><span>{r.t}</span></a></li>)}</ul>
            <form className="m-ravf" onSubmit={(e) => e.preventDefault()}>
              <h4>שלחו שאלה לרב</h4>
              <textarea rows="3" placeholder="כתבו כאן את השאלה. אפשר גם בלי שם." aria-label="השאלה לרב" />
              <div><input type="text" placeholder="נושא (לא חובה)" aria-label="נושא" /><button className="m-btn">שליחת השאלה</button></div>
            </form>
          </div>
          <aside className="m-day" aria-label="זמני היום">
            <h4>{day ? `יום ${day.weekday}, ${day.hebDate}` : 'זמני היום'}</h4>
            {day?.next && <p className="m-next">הזמן הקרוב: <b>{day.next.n} {day.next.t}</b></p>}
            <table><tbody>
              {(day?.zmanim || []).map((z) => <tr key={z.n}><td>{z.n}</td><th>{z.t}</th></tr>)}
              {day?.candles && <tr><td>כניסת שבת</td><th>{day.candles}</th></tr>}
              {day?.havdalah && <tr><td>צאת השבת</td><th>{day.havdalah}</th></tr>}
            </tbody></table>
            <span className="m-meta">לפי {day?.city || 'ירושלים'}</span>
          </aside>
        </div>
      </div>
    </section>
  );
}

/* ---------- shorts: a quiet row of vertical clips ---------- */
function Shorts() {
  return (
    <div className="m-shorts">
      <h4>קצרים</h4>
      <ul>{C.SHORTS.slice(0, 6).map((v) => (
        <li key={v.title}><a href="#"><Img src={v.image} ratio="9/14" /><b>{v.title}</b><small>{v.dur}</small></a></li>
      ))}</ul>
    </div>
  );
}

/* ---------- music: a simple track list ---------- */
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function Music() {
  return (
    <section className="m-band cream" id="music">
      <div className="m-wrap">
        <Head title="תיבת הנגינה" sub="הסינגלים החדשים והניגונים של השבוע" more="לכל המוזיקה" />
        <div className="m-music">
          <Img src={C.IMG.music} ratio="1/1" />
          <ol>{C.TRACKS.map((t) => (
            <li key={t.n}><span>{t.n}</span><div><b>{t.title}</b><small>{t.artist}</small></div><time>{mmss(t.len)}</time><a href="#" className="m-listen" aria-label={`השמעה: ${t.title}`}>▶</a></li>
          ))}</ol>
        </div>
      </div>
    </section>
  );
}

/* ---------- galleries ---------- */
function Galleries() {
  return (
    <section className="m-sec m-wrap" id="galleries">
      <Head title="גלריות" more="לכל הגלריות" />
      <div className="m-gal">
        {C.GALLERIES.map((g, i) => (
          <a key={g.title} href="#" className={i === 0 ? 'big' : ''}><Img src={g.image} ratio={i === 0 ? '4/3' : '16/10'} /><b>{g.title}</b><span>{g.count} תמונות</span></a>
        ))}
      </div>
    </section>
  );
}

/* ---------- jobs ---------- */
function Jobs() {
  return (
    <section className="m-sec m-wrap" id="jobs">
      <Head title="דרושים" sub="משרות מעסיקים מהציבור החרדי" more="לכל המשרות" />
      <ul className="m-jobs">{C.JOBS.map((j) => (
        <li key={j.d}><a href="#"><b>{j.title}</b><span>{j.place}</span><small>{j.city}</small><i>‹</i></a></li>
      ))}</ul>
    </section>
  );
}

/* ---------- index of sections + popular searches ---------- */
function Index() {
  return (
    <section className="m-band cream" id="sections">
      <div className="m-wrap">
        <Head title="כל המדורים" />
        <div className="m-index">
          {C.BOX_CARDS.map((b) => <a key={b.label} href="#"><Img src={b.image} ratio="1/1" /><b>{b.label}</b></a>)}
        </div>
        <p className="m-pop"><b>חיפושים פופולריים:</b> {C.POPULAR_SEARCHES.map((q) => <a key={q} href="#">{q}</a>)}</p>
      </div>
    </section>
  );
}

/* ---------- about in numbers + advertise ---------- */
function About() {
  return (
    <section className="m-feature" id="ads">
      <div className="m-wrap m-about">
        <div>
          <Kicker tone="o">התיבה במספרים</Kicker>
          <ul className="m-stats">{C.STATS.map((s) => (
            <li key={s.label}><b dir="ltr">{s.text || `${s.value}${s.suffix || ''}`}</b><span>{s.label}</span></li>
          ))}</ul>
        </div>
        <div>
          <Kicker tone="o">פרסמו אצלנו</Kicker>
          <ul className="m-ads">{C.ADS.map((a) => (
            <li key={a.title}><b>{a.title}{a.badge && <em>{a.badge}</em>}</b><span>{a.text}</span></li>
          ))}</ul>
          <a href="#" className="m-btn">לקבלת הצעה</a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="m-foot">
      <div className="m-wrap">
        <div className="m-fbrand"><img src={`${B}img/logo-color.webp?v=5`} alt="התיבה" /><p>חדשות, תורה, מוזיקה ומשפחה, בסביבה נקייה ובטוחה.</p></div>
        {C.FOOTER.map((c) => (
          <div key={c.title}><h5>{c.title}</h5><ul>{c.links.map((l) => { const [t, h] = Array.isArray(l) ? l : [l, '#']; return <li key={t}><a href={h}>{t}</a></li>; })}</ul></div>
        ))}
      </div>
      <div className="m-wrap m-fbot">
        <span>© 2026 התיבה. כל הזכויות שמורות.</span>
        <a className="m-credit" href="https://wa.me/972559653225" target="_blank" rel="noopener" dir="ltr">WEBSITE BY <img src={`${B}img/hila-ivgy.png`} alt="HILA IVGY" /></a>
      </div>
    </footer>
  );
}

export default function Mag() {
  const day = useDay();
  return (
    <div className="mag">
      <a href="#main" className="m-skip">דלג לתוכן</a>
      <Top />
      <main id="main">
        <Front />
        <Channels />
        <News />
        <Opinion />
        <Torah day={day} />
        <Rav day={day} />
        <Feature />
        <Family />
        <Video />
        <Podcasts />
        <Music />
        <Galleries />
        <Recipes />
        <Kids />
        <Community />
        <Jobs />
        <Index />
        <About />
      </main>
      <Footer />
    </div>
  );
}
