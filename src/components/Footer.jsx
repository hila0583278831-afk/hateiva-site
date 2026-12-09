import { FOOTER } from '../data/content.js';

const B = import.meta.env.BASE_URL;

export default function Footer() {
  return (
    <footer className="foot2" id="footer">
      <div className="in">
        <div className="fg">
          <div>
            <img src={`${B}img/logo-color.webp`} alt="התיבה" loading="lazy" />
            <p>עולם התוכן של הציבור החרדי. חדשות, תורה, מוזיקה ומשפחה במקום אחד.</p>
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
          <a href="https://wa.me/972559653225" target="_blank" rel="noopener">עיצוב ובניית אתר: HILA IVGY</a>
        </div>
      </div>
    </footer>
  );
}
