import { useEffect, useState } from 'react';
import { useLocalStorage } from '../lib/hooks.js';
import { Close } from './icons.jsx';

// Accessibility statement (required in Israel, תקנות שוויון זכויות לאנשים עם מוגבלות, תקן ישראלי 5568).
// The coordinator's details are placeholders: fill them in before launch.
export default function Accessibility() {
  return (
    <article className="a11y-page">
      <a href="#top" className="lk back">חזרה לדף הבית</a>
      <h1>הצהרת נגישות</h1>
      <p className="lead">התיבה רואה חשיבות רבה במתן שירות שוויוני לכל הגולשים, ופועלת כדי שהאתר יהיה נגיש ונוח לשימוש גם לאנשים עם מוגבלות.</p>
      <h2>רמת הנגישות באתר</h2>
      <p>האתר נבנה בהתאם לתקנות שוויון זכויות לאנשים עם מוגבלות (התאמות נגישות לשירות), התשע״ג-2013, ולתקן הישראלי ת״י 5568, המבוסס על הנחיות WCAG 2.1 ברמה AA.</p>
      <h2>מה עשינו באתר</h2>
      <ul>
        <li>ניווט מלא במקלדת, כולל קישור ״דילוג לתוכן הראשי״ וסימון פוקוס ברור.</li>
        <li>תמיכה בקוראי מסך: כותרות היררכיות, תוויות לכפתורים ולשדות, ותיאור לתמונות משמעותיות.</li>
        <li>ניגודיות צבעים מתאימה לטקסט ולכפתורים.</li>
        <li>כיבוד הגדרת ״הפחתת תנועה״ של מערכת ההפעלה: אנימציות נעצרות אוטומטית.</li>
        <li>תפריט נגישות (בפינת המסך) להגדלת טקסט, ניגודיות גבוהה, הדגשת קישורים ועצירת אנימציות.</li>
        <li>האתר מותאם לצפייה במחשב, בטאבלט ובטלפון.</li>
      </ul>
      <h2>הסדרי נגישות נוספים</h2>
      <p>אם נתקלתם בקושי בגלישה, או שיש לכם הצעה לשיפור, נשמח לשמוע ולתקן בהקדם.</p>
      <div className="a11y-contact">
        <b>רכז/ת הנגישות</b>
        <span>שם: [למילוי לפני העלייה לאוויר]</span>
        <span>טלפון: [למילוי]</span>
        <span>מייל: [למילוי]</span>
      </div>
      <p className="muted">תאריך עדכון ההצהרה: {new Date().toLocaleDateString('he-IL')}</p>
    </article>
  );
}

const OPTS = [
  ['big', 'הגדלת טקסט'],
  ['contrast', 'ניגודיות גבוהה'],
  ['links', 'הדגשת קישורים'],
  ['still', 'עצירת אנימציות'],
  ['readable', 'גופן קריא'],
];

export function A11yToolbar() {
  const [open, setOpen] = useState(false);
  const [on, setOn] = useLocalStorage('teiva-a11y', {});
  useEffect(() => {
    OPTS.forEach(([k]) => document.documentElement.classList.toggle('a11y-' + k, !!on[k]));
  }, [on]);
  return (
    <div className={'a11y' + (open ? ' open' : '')}>
      <button className="a11y-btn" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="a11y-panel" aria-label="תפריט נגישות">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.2" r="2.2" fill="currentColor" /><path d="M4 8.2l8 1.6 8-1.6M12 9.8v5M12 14.8l-3.6 6.4M12 14.8l3.6 6.4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <div className="a11y-panel" id="a11y-panel" role="dialog" aria-label="הגדרות נגישות">
          <div className="a11y-hd"><b>נגישות</b><button onClick={() => setOpen(false)} aria-label="סגירה"><Close /></button></div>
          {OPTS.map(([k, l]) => (
            <button key={k} role="switch" aria-checked={!!on[k]} className={on[k] ? 'on' : ''} onClick={() => setOn({ ...on, [k]: !on[k] })}>{l}<i /></button>
          ))}
          <button className="a11y-reset" onClick={() => setOn({})}>איפוס</button>
          <a href="#accessibility" onClick={() => setOpen(false)}>הצהרת נגישות</a>
        </div>
      )}
    </div>
  );
}
