// The dictation season: words, calendar, rules and copy (dictation/prd.md).
// mark = the word with its trap letters in capitals (prd §3): the letters that are easy to get wrong.
// syl = syllables, or the smaller words a word is built from. s / sh = one sentence of our own and its Hebrew.
// hide = what was hiding the word (prd §6.2); it is drawn into the logbook when the word reaches Box 3.
window.DIVE = {
  lists: [
    { id: 1, dictation: '2026-12-13', opens: 'start', name: 'שונית האלמוגים', icon: '🪸' },
    { id: 2, dictation: '2026-12-20', opens: 'start+3', name: 'יער האצות', icon: '🌿' },
    { id: 3, dictation: '2027-01-10', opens: '2026-12-21', name: 'הספינה הטרופה', icon: '⚓' },
    { id: 4, dictation: '2027-01-17', opens: '2026-12-21', name: 'העיר השקועה', icon: '🏛️' },
    { id: 5, dictation: '2027-01-24', opens: '2026-12-21', name: 'התהום', icon: '🌑' },
  ],

  // The Hebrew is read from the handwriting on the teacher's sheet: the owner checks it (prd §10, Q2).
  words: [
    { id: 'call',      list: 1, en: 'call',      he: ['לקרוא', 'להתקשר'], mark: 'caLL',      syl: ['call'],             hide: '🐚', s: 'I call my grandmother every Friday.',       sh: 'אני מתקשר לסבתא שלי בכל יום שישי.' },
    { id: 'celebrate', list: 1, en: 'celebrate', he: ['לחגוג'],           mark: 'CelEbratE', syl: ['cel', 'e', 'brate'], hide: '🐠', s: 'We celebrate my birthday with a big cake.', sh: 'אנחנו חוגגים את יום ההולדת שלי עם עוגה גדולה.' },
    { id: 'clean',     list: 1, en: 'clean',     he: ['לנקות', 'נקי'],    mark: 'clEAn',     syl: ['clean'],            hide: '🧽', s: 'My room is clean today.',                   sh: 'החדר שלי נקי היום.' },
    { id: 'clothes',   list: 1, en: 'clothes',   he: ['בגדים'],           mark: 'cloTHEs',   syl: ['clothes'],          hide: '🦀', s: 'I put my clothes in the bag.',              sh: 'אני שם את הבגדים שלי בתיק.' },
    { id: 'get',       list: 1, en: 'get',       he: ['לקבל'],            mark: 'gEt',       syl: ['get'],              hide: '🦞', s: 'I get a new book for my birthday.',         sh: 'אני מקבל ספר חדש ליום ההולדת.' },
    { id: 'home',      list: 1, en: 'home',      he: ['בית'],             mark: 'hOmE',      syl: ['home'],             hide: '🐢', s: 'After school I go home.',                   sh: 'אחרי בית הספר אני הולך הביתה.' },
    { id: 'rice',      list: 1, en: 'rice',      he: ['אורז'],            mark: 'riCE',      syl: ['rice'],             hide: '🦐', s: 'We eat rice and chicken for lunch.',        sh: 'אנחנו אוכלים אורז ועוף לארוחת צהריים.' },
    { id: 'supper',    list: 1, en: 'supper',    he: ['ארוחת ערב'],       mark: 'suPPer',    syl: ['sup', 'per'],       hide: '🐙', s: 'We eat supper at seven.',                   sh: 'אנחנו אוכלים ארוחת ערב בשבע.' },
    { id: 'throw',     list: 1, en: 'throw',     he: ['לזרוק'],           mark: 'THrOW',     syl: ['throw'],            hide: '🐬', s: 'Throw the ball to me!',                     sh: 'זרוק אליי את הכדור!' },
    { id: 'visit',     list: 1, en: 'visit',     he: ['לבקר'],            mark: 'viSit',     syl: ['vis', 'it'],        hide: '🦭', s: 'We visit my cousins on Saturday.',          sh: 'אנחנו מבקרים את בני הדודים שלי בשבת.' },

    { id: 'everyone',  list: 2, en: 'everyone',  he: ['כולם'],            mark: 'evEryONE',  syl: ['every', 'one'],     hide: '🐟', s: 'Everyone in my class likes the game.',      sh: 'כולם בכיתה שלי אוהבים את המשחק.' },
    { id: 'fall',      list: 2, en: 'fall',      he: ['ליפול', 'סתיו'],   mark: 'fALL',      syl: ['fall'],             hide: '🐋', s: 'The leaves fall from the tree.',            sh: 'העלים נופלים מהעץ.' },
    { id: 'flag',      list: 2, en: 'flag',      he: ['דגל'],             mark: 'flAg',      syl: ['flag'],             hide: '⚓', s: 'The flag is blue and white.',               sh: 'הדגל כחול ולבן.' },
    { id: 'guess',     list: 2, en: 'guess',     he: ['לנחש'],            mark: 'gUeSS',     syl: ['guess'],            hide: '🐡', s: 'Guess what is in the box!',                 sh: 'נחש מה יש בקופסה!' },
    { id: 'kind-of',   list: 2, en: 'kind of',   he: ['סוג של'],          mark: 'kInd Of',   syl: ['kind', 'of'],       hide: '🦈', s: 'A shark is a kind of fish.',                sh: 'כריש הוא סוג של דג.' },
    { id: 'many',      list: 2, en: 'many',      he: ['הרבה'],            mark: 'mAnY',      syl: ['man', 'y'],         hide: '🪸', s: 'There are many fish in the sea.',           sh: 'יש הרבה דגים בים.' },
    { id: 'outside',   list: 2, en: 'outside',   he: ['בחוץ'],            mark: 'OUtsidE',   syl: ['out', 'side'],      hide: '🐳', s: 'The kids play outside.',                    sh: 'הילדים משחקים בחוץ.' },
    { id: 'inside',    list: 2, en: 'inside',    he: ['בפנים'],           mark: 'insIdE',    syl: ['in', 'side'],       hide: '🏺', s: 'The cat is inside the box.',                sh: 'החתול בתוך הקופסה.' },
    { id: 'parents',   list: 2, en: 'parents',   he: ['הורים'],           mark: 'pArEnts',   syl: ['par', 'ents'],      hide: '🐧', s: 'My parents are at work.',                   sh: 'ההורים שלי בעבודה.' },
    { id: 'pull',      list: 2, en: 'pull',      he: ['למשוך'],           mark: 'pULL',      syl: ['pull'],             hide: '🦑', s: 'Pull the door to open it.',                 sh: 'משוך את הדלת כדי לפתוח אותה.' },
  ],

  // The Leitner rules (prd §4.3). gaps = sittings between reviews, by box.
  gaps: { 1: 1, 2: 1, 3: 2, 4: 3, 5: 7, 6: 14 },
  readyBox: 3,
  doneWords: 9,            // a list is done on screen when this many of its ten words are ready (prd §4.5)
  newPerSitting: 5,
  capMin: 10,              // a sitting takes no new card after this many minutes
  caveMin: 8,              // with this many cards due in lists not yet done, they are dealt into two caves
  leechMisses: 4,
  bring: 3,                // what he takes from the old world (prd §6.1)
  boxNames: ['צל', 'ניצוץ', 'פנס', 'זרקור', 'מגדלור', 'זוהר'],
  title: 'קברניט',

  copy: {
    appName: 'המסע אל המעמקים',
    // the crossing
    crossOpen: 'העולם הישן שקט עכשיו. כל מילה שם כבר יודעת מי אתה.',
    crossOpenBtn: 'אל הצוללת',
    packTitle: 'בצוללת יש מקום לשלושה דברים. מה בא איתך?',
    packCount: 'נבחרו {n} מתוך {max}',
    packBtn: 'אלה באים איתי',
    sureTitle: 'בטוח? מה שנשאר, נשאר שם.',
    sureYes: 'בטוח. צוללים',
    sureNo: 'רגע, אני מחליף',
    under: 'הצוללת יורדת. מלמעלה כבר לא רואים אותנו.',
    nameTitle: 'איך קוראים לקברניט?',
    nameBtn: 'זה אני',
    // home
    welcome: '{title} {name}, ברוך הבא למעמקים. המילים כאן לא רגילות לאורחים.',
    homeLine: '{title} {name}, הצוללת מוכנה.',
    diveBtn: 'צוללים',
    diveOn: 'ממשיכים לצלול',
    rest: 'הצוללת נחה עד מחר. המילים מתאמנות בינתיים בלהתחבא. זה לא יעזור להן.',
    found: 'נמצאו {n} מתוך {total}',
    lit: '{n} מתוך {total} דולקות',
    beaconOn: 'המשואה דולקת',
    fromOld: 'מהעולם הישן. כאלה אין כאן.',
    // a new word
    meet: 'משהו זז שם בחושך. זאת {word}.',
    trapLine: 'כאן היא מתחבאת, באותיות האלה. עכשיו זה כבר לא סוד.',
    build: 'הרכב אותה מהחלקים.',
    buildAgain: 'החלקים התערבבו לה. עוד פעם.',
    fill: 'האותיות שבהן היא מתחבאת נעלמו. החזר אותן.',
    look: 'הבט בה טוב. עוד רגע היא נעלמת.',
    hideBtn: 'הסתר אותה',
    hidden: 'עכשיו היא בחושך. הדלק אותה.',
    again: 'היא הציצה שוב. הבט, ואז הדלק.',
    // cards
    caves: 'שתי מערות לפנינו. לאיזו נכנסים קודם?',
    caveA: 'המערה השמאלית', caveB: 'המערה הימנית',
    down: 'יורדים', up: 'בדרך למעלה',
    ask: 'הקשב. מי מתחבאת שם?',
    right: ['כל האותיות דולקות. הדג שהסתיר אותה מעמיד פנים שהוא לא קשור.', 'כל האותיות דולקות. היא חשבה שהמקום הזה מושלם.', 'דולקת כולה. מי שהסתיר אותה כבר מחפש עבודה אחרת.', 'כל האותיות דולקות. אין לה לאן ללכת.'],
    miss1: 'כמעט כולה דולקת. אות אחת נשארה בחושך.',
    missN: 'חלק ממנה דולק. השאר עוד בחושך.',
    slip: 'היא חמקה חזרה לצל. היא עוד תעבור כאן.',
    back: 'היא שוב כאן. המקום שבו היא מתחבאת מסומן.',
    meaning: 'מה היא אומרת בעברית? תגיד לעצמך, ואז הפוך.',
    flip: 'הפוך',
    knew: 'ידעתי', slipped: 'חמקה לי',
    pick: 'מה היא אומרת בעברית?',
    pickMiss: 'היא התחפשה למשהו אחר. זאת היא:',
    boxUp: '{word} עלתה מ{from} ל{to}.',
    ready: 'פנס. {word} כבר לא יכולה להתחבא.',
    top: 'זוהר. היא מאירה לבד עכשיו.',
    light: 'הדלק', next: 'הלאה', listen: 'שוב', space: 'רווח',
    // the end of a dive
    surface: 'עולים.',
    surfaceNew: 'היום נמצאו {n} מילים חדשות.',
    surfaceLit: 'ביומן: {n} מילים דולקות.',
    beacon: 'המשואה של {place} דולקת. רואים אותה עד למעלה.',
    surfaceBtn: 'אל הצוללת',
  },
};
