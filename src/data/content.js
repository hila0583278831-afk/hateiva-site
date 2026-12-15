// כל התוכן של עמוד הבית במקום אחד.
// כשיחובר CMS, מחליפים את הקובץ הזה בקריאה ל-API באותו מבנה.
// כל התמונות, הנתונים והטקסטים כאן הם דוגמה (placeholder).

const img = (n) => `${import.meta.env.BASE_URL}img/g${n}.webp`;
export const IMG = {
  chanukah: img(1), shabbat: img(2), sufganiyot: img(3), jerusalem: img(4),
  studio: img(5), music: img(6), market: img(7), books: img(8),
};
const POOL = [IMG.chanukah, IMG.shabbat, IMG.sufganiyot, IMG.jerusalem, IMG.studio, IMG.music, IMG.market, IMG.books];
export const pick = (i) => POOL[((i % 8) + 8) % 8];

export const CATEGORIES = [
  { label: 'חדשות', href: '#news' },
  { label: 'מוזיקה', href: '#music' },
  { label: 'תורה', href: '#torah' },
  { label: 'משפחה', href: '#kids' },
  { label: 'VOD', href: '#vod' },
  { label: 'פודקאסטים', href: '#podcasts' },
  { label: 'מתכונים', href: '#recipes' },
  { label: 'מקומי', href: '#events' },
  { label: 'צרכנות', href: '#board' },
];

export const STORIES = [
  { kicker: 'הכתבה הראשית', title: 'שבוע של חנוכה בבית הכנסת הגדול: אלפים הדליקו יחד', excerpt: 'מעמד הדלקה מרגש, ניגונים עד השעות הקטנות ותורים ארוכים בכניסה.', image: IMG.chanukah, time: 'לפני שעתיים' },
  { kicker: 'משפחה', title: 'איך מכינים את הבית לחנוכה בלי לאבד את הראש', excerpt: 'מדריך קצר למשפחה: מה קונים, מה מכינים מראש, ומה אפשר לדחות.', image: IMG.sufganiyot, time: 'לפני 3 שעות' },
  { kicker: 'תורה', title: 'הדף היומי: הסיום הגדול מתקרב', excerpt: 'כל מה שצריך לדעת על האירוע, ההגעה והשידור החי.', image: IMG.books, time: 'לפני 4 שעות' },
  { kicker: 'מוזיקה', title: 'הסינגל החדש שכולם מזמזמים', excerpt: 'שיחה עם היוצר, ומאחורי הקלעים של ההקלטה.', image: IMG.music, time: 'הבוקר' },
];

// version 3 main stories (client: Chanukah is over). Placeholder images until the new ones arrive.
const TIMG = (n) => `${import.meta.env.BASE_URL}img/t-${n}.webp?v=2`;
export const STORIES_V3 = [
  { kicker: 'הכתבה הראשית', title: 'נציגי יהדות התורה בבית הרב לנדאו: התייעצות לקראת ההכרעות הקרובות', excerpt: 'חברי הכנסת הגיעו לביתו של הרב, הניחו לפניו את הסוגיות הבוערות וקיבלו הדרכה לימים הקרובים.', image: `${import.meta.env.BASE_URL}img/story-landau.webp`, time: 'היום' },
  { kicker: 'תורה', title: 'הונחה אבן הפינה לכולל "אור התורה": מאות השתתפו במעמד', excerpt: 'בניין של ארבע קומות ובית מדרש ל-300 לומדים.', image: TIMG(1), time: 'לפני 3 שעות' },
  { kicker: 'קהילה', title: 'מהמשחקייה המוזנחת להיכל פאר: הרב הראשי של רוסיה חנך בית חב"ד לסטודנטים במוסקבה', excerpt: 'אולם תפילה, ספרייה תורנית ואולם אירועים במקום חלל של 50 מ"ר.', image: IMG.books, time: 'לפני שבוע', href: 'https://www.bhol.co.il/news/1746900', source: 'בחדרי חרדים' },
  { kicker: 'מאחורי הקלעים', title: 'ככה נראה האולפן החדש של התיבה מבפנים', excerpt: 'סיור בין המיקרופונים.', image: IMG.studio, time: 'הבוקר' },
];

export const FLASH = [
  { text: 'הגשם חוזר: צפי לממטרים בשעות הבוקר ברחבי הארץ', time: '00:01', hot: true, cat: 'חדשות', media: 'image', image: IMG.jerusalem, likes: 42 },
  { text: 'הסינגל החדש עלה לרשת. שמעו כאן', time: '23:56', cat: 'מוזיקה', media: 'audio', likes: 128 },
  { text: 'חמישה טיפים לערב שקט עם הילדים', time: '23:30', cat: 'משפחה', likes: 37 },
  { text: 'מבצעי סוף העונה: מה באמת כדאי לקנות עכשיו', time: '22:40', hot: true, cat: 'צרכנות', likes: 64 },
  { text: 'הדף היומי: הסיום הגדול בשבוע הבא', time: '22:05', cat: 'תורה', media: 'video', image: IMG.books, likes: 211 },
  { text: 'עדכון תנועה: עומסים בכניסה לירושלים', time: '21:30', cat: 'מקומי', likes: 19 },
  { text: 'מה מבשלים לשישי הקרוב? שלושה רעיונות מהירים', time: '20:50', cat: 'מתכונים', media: 'image', image: IMG.sufganiyot, likes: 88 },
  { text: 'שיעור חדש בפרשת השבוע עלה לאתר', time: '20:10', cat: 'תורה', media: 'audio', likes: 73 },
  { text: 'קליפ חדש מאחורי הקלעים של אולפן ההקלטות', time: '19:45', cat: 'מוזיקה', media: 'video', image: IMG.music, likes: 156 },
  { text: 'עירייה: שעות פעילות מורחבות במרכזי הקהילה בחנוכה', time: '19:10', cat: 'מקומי', likes: 25 },
];

export const CHANNELS = [
  { id: 1, name: 'ערוץ התיבה', program: 'אורח השבוע: שיחה על חינוך ילדים', card: 'n-c1' },
  { id: 2, name: 'תיבת הנגינה', program: 'תוכנית הבוקר: סינגלים חדשים', card: 'n-c2' },
  { id: 3, name: 'קול התורה', program: 'שיעור בפרשת השבוע', card: 'n-c3' },
];

export const SHIURIM = [
  { name: 'הדף היומי', rav: 'הרב לוי', time: '06:15' },
  { name: 'פרשת השבוע', rav: 'הרב כהן', time: '13:00' },
  { name: 'הלכה יומית', rav: 'הרב מזרחי', time: '18:30' },
  { name: 'משנה ברורה', rav: 'הרב אלבז', time: '21:00' },
];

export const RAV = [
  { n: 'שאלות פתוחות השבוע', t: '12' },
  { n: 'הלכות חנוכה', t: '3 תשובות' },
  { n: 'ברכות ותפילה', t: '5 תשובות' },
  { n: 'שלחו שאלה לרב', t: '‹' },
];

export const WEATHER = { city: 'ירושלים', now: '14°', rows: [
  { n: 'עכשיו', t: '14° מעונן חלקית' }, { n: 'מחר', t: '12° גשם קל' },
  { n: 'מחרתיים', t: '11° גשם' }, { n: 'שישי', t: '13° מעונן' },
] };

export const POPULAR_SEARCHES = ['הלכות חנוכה', 'דף יומי', 'מוזיקה לשבת', 'מתכוני שישי', 'סיפורים לילדים'];

export const BOX_CARDS = [
  ['חדשות', IMG.jerusalem], ['תורה', IMG.books], ['מוזיקה', IMG.music], ['פודקאסטים', IMG.studio],
  ['VOD', IMG.shabbat], ['מתכונים', IMG.sufganiyot], ['גלריות', IMG.chanukah], ['לוח מודעות', IMG.market],
].map(([label, image]) => ({ label, image }));

export const COLLAGE = [
  { l: 70, t: 40, w: 190, h: 230, image: IMG.shabbat, label: 'משפחה', href: '#kids' },
  { l: 330, t: 20, w: 170, h: 205, image: IMG.jerusalem, label: 'חדשות', href: '#news' },
  { l: 560, t: 50, w: 230, h: 270, image: IMG.music, label: 'מוזיקה', href: '#music' },
  { l: 870, t: 30, w: 190, h: 235, image: IMG.books, label: 'תורה', href: '#torah' },
  { l: 1050, t: 320, w: 170, h: 215, image: IMG.studio, label: 'VOD', href: '#vod' },
  { l: 150, t: 480, w: 190, h: 230, image: IMG.sufganiyot, label: 'מתכונים', href: '#recipes' },
  { l: 470, t: 520, w: 190, h: 215, image: IMG.market, label: 'לוח', href: '#board' },
  { l: 800, t: 500, w: 190, h: 235, image: IMG.chanukah, label: 'גלריות', href: '#galleries' },
];

export const NEWS = {
  live: { kicker: 'עדכון חי', title: 'מהחדשות' },
  urgent: { kicker: 'חדשות · לפני שעה', title: 'הפגנת החירום מחר: מה צריך לדעת לפני שיוצאים' },
  count: { kicker: 'עכשיו באתר', title: '12 עדכונים חדשים' },
  lead: { tag: 'כתבה ראשית', title: 'המשא ומתן נמשך: מה יוחלט הערב', cat: 'פוליטי', image: IMG.jerusalem },
  feature: { cat: 'כלכלה', title: 'מה באמת כדאי לקנות לפני החגים', text: 'בדקנו מחירים בעשר רשתות והשווינו, כדי שלא תצטרכו.' },
  side1: { cat: 'חברה', title: 'קהילה זה לא רק בית כנסת', image: IMG.market },
  side2: { cat: 'משפחה', title: 'ערב שישי בלי מסכים: ניסינו חודש', image: IMG.shabbat },
  more: 'חדשות · כלכלה · חברה · קהילה',
};

export const STATS = [
  { value: 1.2, suffix: 'M', decimals: 1, unit: 'גולשים', label: 'גולשים בחודש', desc: 'בכל חודש, מכל קצוות הציבור החרדי בארץ ובעולם', image: IMG.jerusalem },
  { value: 340, unit: 'שעות', label: 'שעות תוכן חדשות בכל חודש', desc: 'תוכן חדש בכל חודש: שיעורים, חדשות, מוזיקה וסרטונים', image: IMG.studio },
  { value: 85, unit: 'יוצרים', label: 'יוצרים ומגישים', desc: 'רבנים, מגישים, אומנים ועיתונאים שיוצרים איתנו', image: IMG.books },
  { text: '24/7', unit: 'שידור', label: 'שידור ללא הפסקה', desc: 'רדיו ושידור חי שלא נעצרים, גם בלילה ובחגים', image: IMG.music },
];

export const SHORTS = [
  { title: '30 שניות של חיזוק', dur: '00:30', image: IMG.books },
  { title: 'הטיפ של הרב', dur: '00:44', image: IMG.chanukah },
  { title: 'מאחורי הקלעים באולפן', dur: '01:14', image: IMG.studio },
  { title: 'המעשייה של ליל שישי', dur: '01:08', image: IMG.shabbat },
  { title: 'ניגון בן דקה', dur: '01:00', image: IMG.music },
  { title: 'שאלה קטנה, תשובה קצרה', dur: '00:40', image: IMG.jerusalem },
  { title: 'ערב שירה בשכונה', dur: '00:20', image: IMG.market },
  { title: 'סופגניות בשלוש דקות', dur: '00:52', image: IMG.sufganiyot },
];

const vimg = (n) => `${import.meta.env.BASE_URL}img/v-${n}.webp`;
export const VOD = {
  featured: { title: ['פרשת השבוע', 'עם הרב'], meta: 'שידור חדש · 24 דק׳', image: IMG.books },
  list: [
    { title: 'פרשת השבוע עם הרב', sub: 'שידור חדש', len: '24 דק׳', sec: 1440, image: vimg('book') },
    { title: 'ילדים בעידן הדיגיטלי', sub: 'סדרה תיעודית', len: '41 דק׳', sec: 2460, image: vimg('tablet') },
    { title: 'מסע בעקבות מסורת', sub: 'פרק 3 מתוך 8', len: '52 דק׳', sec: 3120, image: vimg('lamp') },
    { title: 'שישי בצהריים: האירוח', sub: 'תוכנית אירוח', len: '33 דק׳', sec: 1980, image: vimg('cup') },
  ],
};

const pimg = (n) => `${import.meta.env.BASE_URL}img/p-${n}.webp`;
export const POD_CATS = { 'מוזיקה': '#FF6130', 'אקטואליה': '#E83FB8', 'יהדות': '#254DED', 'משפחה': '#C2255C', 'חינוך': '#12B886', 'כלכלה': '#0FA3B1', 'היסטוריה': '#B5532E', 'בריאות': '#5CB82E', 'ילדים': '#7B4DFF' };
export const PODCASTS = [
  { show: 'חדר אומנים', ep: 'פרק 14: הניגון שנולד בדרך', text: 'שיחות עם אומנים על ניגון, במה ומה שקורה מאחורי הקלעים', cat: 'מוזיקה', len: '42 דק׳', image: pimg('music') },
  { show: 'מפגש', ep: 'פרק 31: האיש שמאחורי הכותרת', text: 'שיחות בלי מסכות עם האנשים שמאחורי החדשות של השבוע', cat: 'אקטואליה', len: '38 דק׳', image: pimg('news') },
  { show: 'מותר בפיך', ep: 'פרק 9: מה באמת קורה במטבח התעשייתי', text: 'מבט מקצועי על כשרות, השגחה ומה שמגיע לצלחת שלנו', cat: 'יהדות', len: '29 דק׳', image: pimg('kosher') },
  { show: 'על השולחן', ep: 'פרק 22: ערב שבת עם ילדים קטנים', text: 'שיחות פתוחות על בית, הורות וחינוך, בגובה העיניים', cat: 'משפחה', len: '35 דק׳', image: pimg('table') },
  { show: 'קול הלב', ep: 'פרק 47: המכתב שחיכה עשרים שנה', text: 'סיפורים אמיתיים שנשארים איתך הרבה אחרי שהפרק נגמר', cat: 'חינוך', len: '27 דק׳', image: pimg('story') },
  { show: 'דקה לפני שבת', ep: 'פרשת השבוע בשש דקות', text: 'חיזוק קצר ומרומם לפני שנכנסים לשבת', cat: 'יהדות', len: '6 דק׳', image: pimg('shabbat') },
  { show: 'כסף חכם', ep: 'פרק 18: לחסוך בלי להרגיש', text: 'כלכלת המשפחה בשפה פשוטה: תקציב, חיסכון וזכויות', cat: 'כלכלה', len: '31 דק׳', image: pimg('money') },
  { show: 'דפי היסטוריה', ep: 'פרק 12: ירושלים של פעם', text: 'סיפורים מרתקים מעברו של עם ישראל ומקהילותיו', cat: 'היסטוריה', len: '44 דק׳', image: pimg('history') },
  { show: 'בריאות בבית', ep: 'פרק 8: ארוחת בוקר שמחזיקה', text: 'טיפים קצרים ומעשיים לאורח חיים בריא לכל המשפחה', cat: 'בריאות', len: '18 דק׳', image: pimg('health') },
  { show: 'הנרות הקטנים', ep: 'סיפור לפני השינה: הירח והכוכב', text: 'סיפורים מתוקים לילדים לפני השינה', cat: 'ילדים', len: '12 דק׳', image: pimg('kids') },
];

export const TORAH = {
  featured: { meta: 'שיעור היום · 38 דק׳', title: ['הלכות חנוכה:', 'מה שכולם שואלים'], rav: 'הרב יוסף כהן', image: IMG.chanukah },
  // daf and parasha are filled in live from the Hebrew calendar
  extra: { kicker: 'שאל את הרב', title: '12 שאלות חדשות השבוע', text: 'הלכות ברכות, תפילה ומועדים' },
};

export const BOARD_CATS = ['נדל"ן', 'יד שנייה', 'ספרים', 'דרושים', 'שירותים'];
export const CLASSIFIEDS = [
  { cat: 'נדל"ן', title: 'דירת 4 חדרים להשכרה', text: 'קומה שנייה, מרוהטת חלקית, קרוב לבתי כנסת', price: '₪4,800', city: 'בני ברק', image: IMG.jerusalem, badge: 'חדש' },
  { cat: 'ספרים', title: 'סט ספרי קודש מהודר', text: 'שלם, במצב כמעט חדש', price: '₪1,200', city: 'ירושלים', image: IMG.books },
  { cat: 'יד שנייה', title: 'פסנתר חשמלי', text: 'שנתיים שימוש, כולל מעמד וכיסא', price: '₪1,900', city: 'אשדוד', image: IMG.music, badge: 'מחיר ירד' },
  { cat: 'שירותים', title: 'הובלות קטנות בכל הארץ', text: 'אמין, מהיר ובמחיר הוגן. זמין גם בערב', price: 'מ-₪250', city: 'ארצי', image: IMG.market },
  { cat: 'יד שנייה', title: 'שולחן סלון נפתח ל-12', text: 'עץ מלא, כולל 8 כיסאות', price: '₪2,400', city: 'מודיעין עילית', image: IMG.shabbat, badge: 'חדש' },
  { cat: 'דרושים', title: 'דרוש עובד לחנות ספרים', text: 'משרה מלאה, אווירה טובה, ניסיון יתרון', price: 'לפי ניסיון', city: 'ביתר עילית', image: IMG.studio },
  { cat: 'דרושים', title: 'דרוש/ה רכז/ת קהילה', text: 'משרה מלאה, צוות נעים', price: 'משרה מלאה', city: 'ירושלים', image: IMG.jerusalem, badge: 'חדש' },
  { cat: 'דרושים', title: 'מנהל/ת חשבונות', text: 'חצי משרה, שעות גמישות', price: 'חצי משרה', city: 'בני ברק', image: IMG.books },
  { cat: 'נדל"ן', title: 'יחידת דיור קטנה', text: 'כניסה פרטית, משופצת, מתאים לזוג צעיר', price: '₪3,100', city: 'ירושלים', image: IMG.chanukah },
  { cat: 'ספרים', title: 'ש"ס וילנא מהדורה ותיקה', text: 'כריכת עור, שמור היטב', price: '₪2,900', city: 'בני ברק', image: IMG.sufganiyot, badge: 'מחיר ירד' },
];

const PUBLIC_AUTHORS = ['יעקב פרידמן', 'משה ויס', 'אהרן גולדשטיין', 'שמואל ברגר', 'יוסף רוזנברג', 'דוד קליין', 'אליהו שטרן', 'מנחם לנדאו'];
const PUBLIC_EXCERPTS = [
  'בית הכנסת הוא הלב, אבל הקהילה נבנית בדברים הקטנים שבין תפילה לתפילה.',
  'עשר שנים, שלוש טעויות גדולות ושיעור אחד שהייתי רוצה לדעת כבר ביום הראשון.',
  'ניסינו חודש שלם שולחן שבת בלי טלפונים. מה השתנה בבית, ומה הפתיע אותנו.',
  'הקצב סביבנו רק עולה. מחשבות על מנוחה, סבלנות ומה שבאמת חשוב.',
  'שלושה הרגלים פשוטים שהכניסו שקט לשעות הבוקר בבית שלנו.',
  'שיחה פתוחה עם נער על מסכים מתחילה בהקשבה ולא בחוקים.',
  'שכנים ברחוב אחד בבני ברק הקימו גמ״ח משותף. כך זה עובד.',
  'ספר אחד שעובר מיד ליד בבית המדרש, ולמה כדאי גם לכם לקרוא אותו.',
];
export const PUBLIC_ARTICLES = [
  ['חברה', 'קהילה זה לא רק בית כנסת'], ['עסקים', 'מה למדתי מעשר שנים בעסק'],
  ['משפחה', 'ערב שישי בלי מסכים'], ['דעות', 'למה אנחנו ממהרים כל כך'],
  ['בריאות', 'שלושה הרגלים לבוקר רגוע'], ['חינוך', 'איך מדברים עם נער על מסכים'],
  ['קהילה', 'שכנים שמצאו דרך אחרת'], ['תרבות', 'הספר שכולם מדברים עליו'],
].map(([cat, title], i) => ({ cat, title, image: pick(i + 3), author: PUBLIC_AUTHORS[i % PUBLIC_AUTHORS.length], excerpt: PUBLIC_EXCERPTS[i], read: [4, 6, 3, 5, 3, 7, 4, 5][i] }));

// v3 music player tabs (demo content)
export const MUSIC_TABS = [
  { id: 'music', label: 'מוזיקה', cover: 'g6', tracks: null },
  { id: 'clips', label: 'קליפים', cover: 'g4', tracks: [
    { n: '01', title: 'בדרך הביתה', artist: 'קליפ · הרכב האולפן', len: 245 },
    { n: '02', title: 'הופעה חיה מהאולפן', artist: 'קליפ · מקהלת התיבה', len: 198 },
    { n: '03', title: 'ניגון בהרים', artist: 'קליפ · תזמורת הקהילה', len: 276 },
    { n: '04', title: 'מאחורי הקליפ', artist: 'קליפ · צוות התיבה', len: 312 },
  ] },
  { id: 'shabbat', label: 'ניגונים לשבת', cover: 'p-shabbat', tracks: [
    { n: '01', title: 'לכה דודי', artist: 'מקהלת התיבה', len: 264 },
    { n: '02', title: 'יה ריבון', artist: 'הרכב האולפן', len: 221 },
    { n: '03', title: 'צמאה לך נפשי', artist: 'ניגון חסידי', len: 340 },
    { n: '04', title: 'מזמור לדוד', artist: 'תזמורת הקהילה', len: 196 },
  ] },
  { id: 'studio', label: 'קטעי אולפן', cover: 'g5', tracks: [
    { n: '01', title: 'סשן בוקר באולפן', artist: 'הרכב האולפן', len: 410 },
    { n: '02', title: 'גרסה אקוסטית', artist: 'כינור ופסנתר', len: 233 },
    { n: '03', title: 'חזרה לפני הופעה', artist: 'מקהלת התיבה', len: 380 },
    { n: '04', title: 'אלתור ערב', artist: 'תזמורת הקהילה', len: 290 },
  ] },
];

export const TRACKS = [
  { n: '01', title: 'הסינגל החדש', artist: 'הרכב האולפן', len: 222 },
  { n: '02', title: 'ניגון של שבת', artist: 'מקהלת התיבה', len: 255 },
  { n: '03', title: 'מחרוזת שמחה', artist: 'תזמורת הקהילה', len: 368 },
  { n: '04', title: 'בקול רך', artist: 'הרכב האולפן', len: 200 },
];

export const GALLERIES = [
  { title: 'נופי ירושלים', count: 86, image: IMG.jerusalem },
  { title: 'חג ומועד', count: 57, image: IMG.chanukah },
  { title: 'שולחן שבת', count: 42, image: IMG.shabbat },
];

// v3 galleries as photo stories (each gallery belongs to an article). Demo content.
const gimg = (n) => `${import.meta.env.BASE_URL}img/${n}.webp`;
const GPOOL = ['g4', 'g7', 'v-book', 'g6', 'p-table', 'p-history', 'g8', 'p-shabbat', 'g2', 'p-story', 'v-cup', 'v-lamp'];
const gpics = (first) => [first, ...GPOOL.filter((x) => x !== first)].slice(0, 8).map(gimg);
export const GAL_V3 = [
  { kicker: 'מסע מצולם', title: 'שקיעה בעיר העתיקה: מסע מצולם בין הסמטאות של ירושלים', text: 'אבני הכותל באור אחרון, חנויות שנסגרות ושקט שיורד על העיר.\nהצלם שלנו הלך מהשער ועד הכותל.', count: 86, time: 'היום', pics: gpics('g4') },
  { kicker: 'לקראת שבת', title: 'יום שישי בשוק: ההכנות לשבת בעדשה', count: 42, time: 'אתמול', pics: gpics('g7') },
  { kicker: 'בית המדרש', title: 'ליל לימוד: תיעוד של לילה שלם בבית המדרש', count: 38, time: 'אתמול', pics: gpics('v-book') },
  { kicker: 'מאחורי הקלעים', title: 'באולפן עם ההרכב: כך נוצר הסינגל החדש', count: 24, time: 'יום ב׳', pics: gpics('g6') },
  { kicker: 'שולחן שבת', title: 'עשרה רעיונות לעריכת שולחן שבת', count: 31, time: 'יום א׳', pics: gpics('p-table') },
  { kicker: 'ארכיון', title: 'מכתבים מהעבר: אוצרות מהארכיון הקהילתי', count: 19, time: 'שבוע שעבר', pics: gpics('p-history') },
];

const kimg = (n) => `${import.meta.env.BASE_URL}img/kids-${n}.webp`;
export const KIDS_BANNER = kimg('banner');
export const KIDS = [
  { title: 'סיפורי תנ"ך', color: '#254DED', video: 'דוד הרועה והכינור', len: '08:12', sec: 492, count: '24 פרקים', image: kimg('tanach') },
  { title: 'סיפורי צדיקים', color: '#18C45A', video: 'הצדיק והחמור הנאמן', len: '06:40', sec: 400, count: '31 פרקים', image: kimg('tzadik') },
  { title: 'חיות לילדים', color: '#FF3D8B', video: 'הגור והפיל בג׳ונגל', len: '05:25', sec: 325, count: '18 פרקים', image: kimg('animals') },
];

const rimg = (n) => `${import.meta.env.BASE_URL}img/r-${n}.webp`;
export const RECIPES = [
  { tag: 'מתכוני שבת', title: 'חלות מתוקות עם סוכריות צבעוניות, בדיוק כמו שהילדים אוהבים', views: 350, prep: '40 דק׳', total: '190 דק׳', level: 2, image: rimg('challah') },
  { tag: 'ארוחת צהריים', title: 'קציצות עוף ברוטב עגבניות ואורז עם אפונה וגזר: ארוחה שלמה ב-15 דקות', views: 445, prep: '15 דק׳', total: '35 דק׳', level: 1, image: rimg('meatballs') },
  { tag: 'מרקים לחורף', title: 'מרק כתום קרמי: בטטה, דלעת וגזר בלחיצת כפתור', views: 411, prep: '10 דק׳', total: '40 דק׳', level: 1, image: rimg('soup') },
  { tag: 'מתכוני שבת', title: 'קוגל תפוחי אדמה זהוב ופריך, המתכון של סבתא', views: 528, prep: '20 דק׳', total: '120 דק׳', level: 2, image: rimg('kugel') },
  { tag: 'חנוכה', title: 'סופגניות ביתיות אווריריות במילוי ריבה', views: 892, prep: '30 דק׳', total: '150 דק׳', level: 3, image: IMG.sufganiyot },
  { tag: 'סלטים', title: 'סלט ירקות צבעוני מהשוק עם רוטב לימון', views: 267, prep: '20 דק׳', total: '20 דק׳', level: 1, image: IMG.market },
];

export const EVENTS = [
  { d: '01', m: 'טבת', title: 'הדלקת נרות קהילתית', place: 'אולם הקהילה', time: '17:00', city: 'בני ברק', tag: 'חנוכה', image: IMG.chanukah, color: '#FF6130' },
  { d: '04', m: 'טבת', title: 'שיעור פתוח בפרשת השבוע', place: 'בית המדרש המרכזי', time: '21:00', city: 'ירושלים', tag: 'שיעור', image: IMG.books, color: '#254DED' },
  { d: '06', m: 'טבת', title: 'יריד ספרים שנתי', place: 'כיכר העיר', time: 'כל היום', city: 'אשדוד', tag: 'יריד', image: IMG.market, color: '#18A957' },
  { d: '08', m: 'טבת', title: 'ערב חיזוק לבני נוער', place: 'אולם הישיבה', time: '19:30', city: 'בית שמש', tag: 'חיזוק', image: IMG.shabbat, color: '#FF6130' },
  { d: '12', m: 'טבת', title: 'ערב ניגונים קהילתי', place: 'היכל התרבות', time: '20:00', city: 'מודיעין עילית', tag: 'מוזיקה', image: IMG.music, color: '#7B4DFF' },
  { d: '15', m: 'טבת', title: 'כנס הורים: חינוך בבית', place: 'מרכז הקהילה', time: '20:30', city: 'אלעד', tag: 'כנס', image: IMG.jerusalem, color: '#0FA3B1' },
];

// v3 events: full Hebrew date + small civil date (5 Tevet 5787 = 15.12.2026)
export const EVENTS_V3 = [
  { dow: 'יום ב׳', heb: 'י״א טבת', civ: '21.12.2026', title: 'כינוס תורני לבני הישיבות', place: 'היכל התורה', time: '19:30', city: 'ירושלים', tag: 'כינוס', image: IMG.books, color: '#254DED' },
  { dow: 'יום ד׳', heb: 'י״ג טבת', civ: '23.12.2026', title: 'שיעור פתוח בפרשת השבוע', place: 'בית המדרש המרכזי', time: '21:00', city: 'בני ברק', tag: 'שיעור', image: `${import.meta.env.BASE_URL}img/v-book.webp`, color: '#0A1F7A' },
  { dow: 'יום ה׳', heb: 'י״ד טבת', civ: '24.12.2026', title: 'יריד ספרים שנתי', place: 'כיכר העיר', time: '10:00-22:00', city: 'אשדוד', tag: 'יריד', image: IMG.market, color: '#18A957' },
  { dow: 'יום ב׳', heb: 'י״ח טבת', civ: '28.12.2026', title: 'ערב חיזוק לבני נוער', place: 'אולם הישיבה', time: '19:30', city: 'בית שמש', tag: 'חיזוק', image: IMG.jerusalem, color: '#FF6130' },
  { dow: 'יום ד׳', heb: 'כ׳ טבת', civ: '30.12.2026', title: 'ערב ניגונים קהילתי', place: 'היכל התרבות', time: '20:00', city: 'מודיעין עילית', tag: 'מוזיקה', image: IMG.music, color: '#7B4DFF' },
  { dow: 'יום ב׳', heb: 'כ״ה טבת', civ: '4.1.2027', title: 'כנס הורים: חינוך בבית', place: 'מרכז הקהילה', time: '20:30', city: 'אלעד', tag: 'כנס', image: IMG.shabbat, color: '#0FA3B1' },
];

export const JOBS = [
  { d: '01', title: 'רכז/ת קהילה', place: 'משרה מלאה, צוות נעים', city: 'ירושלים' },
  { d: '02', title: 'מנהל/ת חשבונות', place: 'חצי משרה, גמיש', city: 'בני ברק' },
  { d: '03', title: 'עורך/ת וידאו', place: 'פרילנס, פרויקטים קצרים', city: 'מרכז' },
  { d: '04', title: 'מורה לחינוך מיוחד', place: 'משרה חלקית', city: 'אלעד' },
];

export const POLL = {
  id: 'poll-2026-w50',
  question: 'איזה תוכן אתם מחפשים הכי הרבה?',
  sub: 'הצביעו, ותראו איפה כולם.',
  options: [['שיעורי תורה', 380], ['מוזיקה', 270], ['חדשות', 210], ['מתכונים', 140]],
};

export const ADS = [
  { title: 'באנר ראשי בעמוד הבית', text: 'המקום הבולט ביותר באתר, בחשיפה יומית', badge: 'הכי מבוקש' },
  { title: 'חסות לתוכנית', text: 'שם העסק שלכם בתחילת כל פרק' },
  { title: 'תוכן שיווקי', text: 'כתבה או סרטון בהפקה משותפת' },
];

export const FOOTER = [
  { title: 'תכנים', links: ['חדשות', 'שורטס', 'VOD', 'פודקאסטים', 'תורה'] },
  { title: 'התיבה', links: ['אודות', 'צור קשר', 'פרסמו אצלנו', 'שאלות נפוצות', 'דרושים אצלנו'] },
  { title: 'מידע משפטי', links: ['תקנון ותנאי שימוש', 'מדיניות פרטיות', ['הצהרת נגישות', '#accessibility'], 'כללי תוכן'] },
];

// אינדקס לחיפוש באתר (בעתיד: מנוע חיפוש בצד השרת)
export const SEARCH_INDEX = [
  ...STORIES.map((s) => ({ type: s.kicker, title: s.title, href: '#news' })),
  ...FLASH.map((s) => ({ type: 'מבזק', title: s.text, href: '#news' })),
  ...SHORTS.map((s) => ({ type: 'שורטס', title: s.title, href: '#shorts' })),
  ...VOD.list.map((s) => ({ type: 'VOD', title: s.title, href: '#vod' })),
  ...PODCASTS.map((s) => ({ type: 'פודקאסט', title: s.show + ': ' + s.ep, href: '#podcasts' })),
  ...SHIURIM.map((s) => ({ type: 'שיעור', title: `${s.name} · ${s.rav}`, href: '#torah' })),
  { type: 'שיעור', title: 'הלכות חנוכה: מה שכולם שואלים', href: '#torah' },
  ...TRACKS.map((s) => ({ type: 'ניגון', title: s.title, href: '#music' })),
  ...RECIPES.map((s) => ({ type: 'מתכון', title: s.title, href: '#recipes' })),
  ...KIDS.map((s) => ({ type: 'ילדים', title: `${s.title}: ${s.video}`, href: '#kids' })),
  ...CLASSIFIEDS.map((s) => ({ type: 'לוח', title: s.title, href: '#board' })),
  ...PUBLIC_ARTICLES.map((s) => ({ type: s.cat, title: s.title, href: '#public' })),
  ...EVENTS.map((s) => ({ type: 'אירוע', title: s.title, href: '#events' })),
  ...JOBS.map((s) => ({ type: 'דרושים', title: s.title, href: '#board' })),
];

// v3: Ask the Rav (demo content; real answers come from the Beit Hora'ah)
export const RAV_TOPICS = ['שבת', 'ברכות', 'תפילה', 'כשרות', 'מועדים', 'ממונות', 'חינוך', 'צדקה ומעשרות'];
const RIMG = (n) => `${import.meta.env.BASE_URL}img/${n}.webp`;
export const RAV_TILES = [
  { t: 'שבת', sub: 'הכנות, בישול וטלטול', match: ['שבת'], image: RIMG('p-shabbat') },
  { t: 'משפחה ושלום בית', sub: 'אווירה טובה בבית', match: ['משפחה'], image: RIMG('p-table') },
  { t: 'ילדים וחינוך', sub: 'גידול וחינוך הילדים', match: ['חינוך'], image: RIMG('kids-tanach') },
  { t: 'תפילה וברכות', sub: 'בית הכנסת והשולחן', match: ['תפילה', 'ברכות'], image: RIMG('v-book') },
  { t: 'כשרות', sub: 'מטבח, בשר וחלב', match: ['כשרות'], image: RIMG('p-kosher') },
  { t: 'ממונות וצדקה', sub: 'עסקים, מעשרות וגמ"ח', match: ['ממונות', 'צדקה ומעשרות'], image: RIMG('p-money') },
  { t: 'מועדים', sub: 'חגים וזמנים', match: ['מועדים'], image: RIMG('v-cup') },
];
export const RAV_QA = [
  { topic: 'משפחה', q: 'הילדים רבים ביניהם על כל דבר. איך שומרים על אווירה טובה בבית?', a: 'כדאי לקבוע כמה כללים ברורים וקבועים, ולשבח כל ילד כשהוא מוותר. זמן קבוע עם כל ילד לבד, אפילו רבע שעה בשבוע, מוריד הרבה מהמתח.', rav: 'הרב לוי', ago: 'לפני שעתיים', views: 733 },
  { topic: 'משפחה', q: 'ערב שבת בבית לחוץ ויש ויכוחים. איך נכנסים לשבת בשמחה?', a: 'רוב הלחץ נוצר מדברים שנשארים לרגע האחרון. מומלץ לחלק את ההכנות כבר ביום חמישי, ולקבוע שעה שבה מפסיקים הכול. כך השבת נכנסת לבית רגוע.', rav: 'הרב כהן', ago: 'אתמול', views: 518 },
  { topic: 'שבת', q: 'שכחתי להדליק את הפלטה לפני שבת. מה אפשר לעשות כדי לאכול חם?', a: 'יש כמה דרכים לחמם מאכל יבש שכבר מבושל, בתנאים מסוימים. מאחר שהפרטים רבים, כדאי לשאול את הרב מראש לפני שבת ולהכין רשימה קבועה בבית.', rav: 'הרב כהן', ago: 'לפני שעה', views: 412 },
  { topic: 'שבת', q: 'האם מותר לטלטל מטריה בשבת במקום שיש בו עירוב?', a: 'גם במקום שיש עירוב, פתיחת מטריה אסורה בשבת. את המטריה עצמה מותר לטלטל כשהיא סגורה. מומלץ ללבוש מעיל גשם.', rav: 'הרב לוי', ago: 'לפני 3 שעות', views: 268 },
  { topic: 'ברכות', q: 'איזו ברכה מברכים על עוגה שאוכלים בסוף הסעודה?', a: 'הדבר תלוי בסוג העוגה ובשאלה אם אוכלים אותה לקינוח או כחלק מהסעודה. יש בזה כמה דעות, ולכן מומלץ לשאול את הרב לפי המנהג של הבית.', rav: 'הרב כהן', ago: 'אתמול', views: 590 },
  { topic: 'ברכות', q: 'ספק אם בירכתי ברכת המזון. מה עושים?', a: 'ברכת המזון היא מצוה מהתורה, ולכן בספק אם בירך חוזר ומברך. כשיש ספק, כדאי לברר עם הרב את הפרטים.', rav: 'הרב פרידמן', ago: 'אתמול', views: 344 },
  { topic: 'תפילה', q: 'הגעתי לבית הכנסת באמצע התפילה. מאיפה מתחילים?', a: 'יש סדר מסודר של מה מדלגים כדי להתפלל עם הציבור. כדאי ללמוד אותו מראש עם הרב או מתוך סידור עם הלכות.', rav: 'הרב לוי', ago: 'לפני יומיים', views: 221 },
  { topic: 'כשרות', q: 'כף חלבית נכנסה לסיר בשרי חם. מה הדין?', a: 'הדין תלוי בפרטים: האם הכלים היו בני יומם, מה הייתה הכמות ועוד. אל תזרקו כלום, ותתקשרו לבית ההוראה עם כל הפרטים.', rav: 'הרב כהן', ago: 'לפני יומיים', views: 803 },
  { topic: 'מועדים', q: 'מתי מתחילים לומר "ותן טל ומטר"?', a: 'בחוץ לארץ ובארץ ישראל יש תאריך שונה. בארץ ישראל מתחילים בליל ז׳ בחשוון.', rav: 'הרב פרידמן', ago: 'השבוע', views: 156 },
  { topic: 'ממונות', q: 'מצאתי ארנק ברחוב בלי סימנים. האם חייבים להכריז?', a: 'דיני השבת אבדה תלויים בסימנים ובמקום שבו נמצא החפץ. מצוה גדולה לנסות להחזיר. פרסמו בלוח "אבדות ומציאות" של התיבה והתייעצו עם הרב.', rav: 'הרב לוי', ago: 'השבוע', views: 377 },
  { topic: 'חינוך', q: 'מאיזה גיל מחנכים ילד לברך לפני האוכל?', a: 'מחנכים מגיל שהילד מבין ויכול לומר את הברכה. כדאי לעשות זאת בשמחה ובסבלנות.', rav: 'הרב פרידמן', ago: 'השבוע', views: 289 },
  { topic: 'צדקה ומעשרות', q: 'האם אפשר לתת מעשר כספים לקופת צדקה של הישיבה?', a: 'בדרך כלל כן. יש סדר עדיפויות בנתינה, ומי שרוצה לדייק כדאי שיתייעץ עם הרב.', rav: 'הרב כהן', ago: 'לפני שבוע', views: 198 },
];

// v3 VOD: featured series + 4 programs (landscape cards)
export const VOD_V3_TABS = [
  { label: 'נבחרים השבוע', n: 12 }, { label: 'סדרות', n: 8 }, { label: 'שיעורי תורה', n: 24 }, { label: 'לכל המשפחה', n: 15 }, { label: 'אירוח ושיחות', n: 9 }, { label: 'מטבח ומסורת', n: 6 },
];
export const VOD_V3 = {
  featured: { title: 'מסע בעקבות מסורת', kind: 'סדרה תיעודית', sub: 'פרק 3 מתוך 8', len: '52:10', sec: 3130, text: 'סדרה שיוצאת לקהילות ישראל לאורך הדורות: הספרים, המנהגים והאנשים ששמרו עליהם.', eps: 8, ep: 3, image: pimg('history') },
  list: [
    { title: 'פרשת השבוע עם הרב', kind: 'שיעור שבועי', sub: 'שידור חדש', len: '24:00', sec: 1440, image: vimg('book') },
    { title: 'שישי בצהריים: האירוח', kind: 'תוכנית אירוח', sub: 'פרק 12', len: '33:00', sec: 1980, image: vimg('cup') },
    { title: 'סיפורי צדיקים', kind: 'סדרה לכל המשפחה', sub: 'פרק 5', len: '18:30', sec: 1110, image: pimg('story') },
    { title: 'השולחן של שבת', kind: 'מטבח ומסורת', sub: 'פרק 7', len: '27:40', sec: 1660, image: pimg('table') },
  ],
};

// v3 Torah & Judaism magazine section (demo articles, fictional names)
export const TORAH_V3 = {
  lead: { kicker: 'אירועים', title: 'הונחה אבן הפינה לכולל "אור התורה" בבית שמש', text: 'מאות השתתפו במעמד המרגש: בניין של ארבע קומות, בית מדרש ל-300 לומדים וספרייה תורנית פתוחה לציבור.', time: 'לפני 3 שעות', read: '4 דק׳ קריאה', image: TIMG(1) },
  list: [
    { kicker: 'הרבנות הראשית', title: 'הרב הראשי לישראל בכינוס החורף: "הלימוד הוא המבצר שלנו"', time: 'הבוקר', image: TIMG(2) },
    { kicker: 'בית המדרש', title: '24 שעות של לימוד ברצף: בית המדרש שלא נסגר אף פעם', time: 'אתמול', image: TIMG(3) },
    { kicker: 'שמחה', title: 'הכנסת ספר תורה ברחובות העיר: אלפים ליוו את התהלוכה', time: 'אתמול', image: TIMG(4) },
    { kicker: 'סיום', title: 'מעמד סיום מסכת בהיכל הגדול: הלומדים חגגו עד אור הבוקר', time: 'לפני יומיים', image: TIMG(5) },
  ],
  feature: { kicker: 'כתבת מגזין', title: 'מאחורי הקלף: יום אחד עם סופר סת"ם', text: 'שש שעות על אות אחת? ביקרנו בחדר העבודה השקט שבו נכתבים ספרי התורה.', image: TIMG(6) },
};

// v3 public space as an inbox: readers' letters (demo, fictional senders)
export const PUBLIC_MAIL = [
  { from: 'יעקב פרידמן', cat: 'חברה', subject: 'קהילה זה לא רק בית כנסת', text: 'שלום לעורכים, רציתי לשתף משהו שקרה אצלנו בשכונה השבוע. בית הכנסת הוא הלב, אבל הקהילה נבנית בדברים הקטנים שבין תפילה לתפילה.', time: '09:12', unread: true },
  { from: 'משה ויס', cat: 'עסקים', subject: 'מה למדתי מעשר שנים בעסק', text: 'עשר שנים, שלוש טעויות גדולות ושיעור אחד שהייתי רוצה לדעת כבר ביום הראשון. אשמח אם תפרסמו, אולי זה יחסוך למישהו כאב ראש.', time: '08:40', unread: true },
  { from: 'אהרן גולדשטיין', cat: 'משפחה', subject: 'ערב שישי בלי מסכים', text: 'ניסינו חודש שלם שולחן שבת בלי טלפונים. כותב לכם מה השתנה בבית, ומה הכי הפתיע אותנו.', time: 'אתמול' },
  { from: 'שמואל ברגר', cat: 'דעות', subject: 'למה אנחנו ממהרים כל כך?', text: 'הקצב סביבנו רק עולה. כמה מחשבות על מנוחה, על סבלנות ועל מה שבאמת חשוב.', time: 'אתמול', unread: true },
  { from: 'יוסף רוזנברג', cat: 'בריאות', subject: 'שלושה הרגלים לבוקר רגוע', text: 'שלושה הרגלים פשוטים שהכנסתי לבוקר, והם שינו לי את כל היום. בלי הוצאות ובלי מאמץ גדול.', time: 'יום ב׳' },
  { from: 'דוד קליין', cat: 'חינוך', subject: 'איך מדברים עם נער על מסכים', text: 'שיחה פתוחה עם הבן שלי על מסכים, ומה למדתי ממנה כאבא. מצרף את הדברים כמו שהם.', time: 'יום ב׳' },
  { from: 'אליהו שטרן', cat: 'קהילה', subject: 'שכנים שמצאו דרך אחרת', text: 'שכנים ברחוב אחד בבני ברק הקימו גמ״ח קטן, ותוך שנה הוא הפך לבית לכל הבניין.', time: 'יום א׳', unread: true },
  { from: 'מנחם לנדאו', cat: 'תרבות', subject: 'הספר שכולם מדברים עליו', text: 'ספר אחד שעובר מיד ליד בבית המדרש שלנו. ניסיתי להבין מה כל כך תופס בו.', time: 'יום א׳' },
  { from: 'חיים ברקוביץ', cat: 'חסד', subject: 'תודה לנהג של קו 402', text: 'רציתי להודות בפומבי לנהג שחיכה לאבא שלי בתחנה בגשם. אנשים כאלה צריך להכיר.', time: 'יום א׳' },
  { from: 'ישראל הורוביץ', cat: 'זיכרונות', subject: 'החנות של סבא ברחוב רבי עקיבא', text: 'חמישים שנה הוא עמד מאחורי הדלפק. כתבתי כמה זכרונות לפני שהם הולכים לאיבוד.', time: 'שבוע שעבר' },
];
