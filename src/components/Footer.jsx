import { FOOTER } from '../data/content.js';

const B = import.meta.env.BASE_URL;

export default function Footer() {
  return (
    <footer className="foot2" id="footer">
      <div className="in">
        <div className="fg">
          <div>
            <img src={`${B}img/logo-color.webp?v=5`} alt="התיבה" loading="lazy" />
            <p>אתר הבית של הציבור החרדי. חדשות, תורה, מוזיקה ומשפחה במקום אחד.</p>
            <div className="apps"><a href="#footer">App Store</a><a href="#footer">Google Play</a></div>
          </div>
          {FOOTER.map((col) => (
            <div key={col.title}>
              <h2>{col.title}</h2>
              <ul>{col.links.map((l) => { const [t, h] = Array.isArray(l) ? l : [l, '#footer']; return <li key={t}><a href={h}>{t}</a></li>; })}</ul>
            </div>
          ))}
        </div>
        <div className="fb">
          <div>© {new Date().getFullYear()} התיבה. כל הזכויות שמורות.</div>
          <a className="fb-cr" dir="ltr" href="https://wa.me/972559653225" target="_blank" rel="noopener" aria-label="Website by HILA IVGY, chat on WhatsApp (opens in a new tab)"><span>WEBSITE BY</span><img src={`${B}img/hila-ivgy.png`} alt="HILA IVGY" /></a>
        </div>
      </div>
    </footer>
  );
}
