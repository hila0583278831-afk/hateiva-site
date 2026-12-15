import { CATEGORIES } from '../data/content.js';
export const Play = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5l10 6.5-10 6.5z" fill="currentColor" /></svg>
);
export const Pause = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.4v14H7zM13.6 5h3.4v14h-3.4z" fill="currentColor" /></svg>
);
export const Chev = ({ color = '#FF6130' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 6.5L9 12l5.5 5.5" fill="none" stroke={color} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Share = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="12" r="2.6" fill="none" stroke="#fff" strokeWidth="1.8" /><circle cx="17.5" cy="6" r="2.6" fill="none" stroke="#fff" strokeWidth="1.8" /><circle cx="17.5" cy="18" r="2.6" fill="none" stroke="#fff" strokeWidth="1.8" /><path d="M8.3 10.8l7-3.6M8.3 13.2l7 3.6" stroke="#fff" strokeWidth="1.8" /></svg>
);
export const Check = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Mag = ({ color = '#FF6130' }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke={color} strokeWidth="3" /><path d="M15.5 15.5L21 21" stroke={color} strokeWidth="3" strokeLinecap="round" /></svg>
);
export const WhatsApp = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l1.2-4A7.5 7.5 0 1 1 9 17.8z" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinejoin="round" /></svg>
);
export const Bolt = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>
);
export const External = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M18 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5M15 3h6v6M10 14L21 3" /></svg>
);
export const Close = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
);
export const Burger = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg>
);
export const Prev = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5v14M19 5l-10 7 10 7z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
);
export const Next = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 5v14M5 5l10 7-10 7z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" /></svg>
);


// category icons (search row, and the top bar in version 3)
export const CAT_ICON = {
  'חדשות': <><rect x="3" y="5" width="14" height="14" rx="2" /><path d="M17 9h3v8a2 2 0 0 1-2 2M6.5 9h7M6.5 12.5h7M6.5 16h4" /></>,
  'מוזיקה': <><path d="M9 18V6l10-2v12" /><circle cx="6.5" cy="18" r="2.5" /><circle cx="16.5" cy="16" r="2.5" /></>,
  'תורה': <><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5c-.8 0-1.5-.7-1.5-1.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z" /></>,
  'משפחה': <><path d="M3.5 11 12 4l8.5 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5h4v5" /></>,
  'VOD': <><rect x="3" y="5" width="18" height="13" rx="2.5" /><path d="m10.5 9 4 2.5-4 2.5z" /><path d="M8 21h8" /></>,
  'פודקאסטים': <><rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6" /></>,
  'מתכונים': <><path d="M4 11h16a8 8 0 0 1-16 0z" /><path d="M9 7c0-1.2 1-1.5 1-2.8M13 7c0-1.2 1-1.5 1-2.8" /></>,
  'מקומי': <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  'צרכנות': <><path d="M5 7h14l-1.3 11.2a2 2 0 0 1-2 1.8H8.3a2 2 0 0 1-2-1.8z" /><path d="M9 7V6a3 3 0 0 1 6 0v1" /></>,
};
export function CatNav({ className = 'cat-nav' }) {
  return (
    <nav className={className} aria-label="קטגוריות">
      {CATEGORIES.map((c) => (
        <a key={c.label} href={c.href}><i aria-hidden="true"><svg viewBox="0 0 24 24">{CAT_ICON[c.label]}</svg></i><span>{c.label}</span></a>
      ))}
    </nav>
  );
}
