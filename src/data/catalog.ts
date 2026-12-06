// Content for «الاجتماعيات - الأول الابتدائي» — the second social studies test.
// The school's card (مدرسة ابتدائية، الامتحان الثاني نهاية الأسابيع المتبقية): from the
// Ministry book «وطني ١» (Grade 1, term 1, 2026/2027):
//   money  — unit 2, lesson 4 «عملة وطني», pages 48–51: the Kuwaiti dinar, coins (فلس) and notes
//            (دينار), the dinar among Gulf notes, saving part of one's pocket money, buying with it
//   unit 3 «معالم وطني», pages 56–71, all four lessons:
//   towers — «أبراج الكويت»: three towers by the sea in Kuwait City, a tourist landmark, told apart
//            from Burj Khalifa and the Kingdom Tower; keeping order on the trip
//   mosque — «المسجد الكبير»: the biggest mosque, in Kuwait City; its library and activities;
//            quiet and clean in the mosque
//   palace — «القصر الأحمر»: a historic landmark in Al Jahra, walls of red mud; the book's chant;
//            not touching the antiquities
//   center — «المركز العلمي»: in Salmiya; the aquarium, IMAX cinema and the discovery hall; Ahmad's
//            glowing robot; a sorting basket from a used tissue box
// The user asked for questions a child of five or six can manage (short, pictured, concrete),
// and for choice questions only: no matching boards unless the school's card asks for them.
// Pictures of the notes, the landmarks and the centre's halls are the book's own photos.
//
// No new recordings: the user asked not to spend ElevenLabs credits on this quiz. Questions are
// read on screen; the voice is Maryam's shared phrases (cheers, kind words, results).
// Questions with a `draw` take new wrong answers (and sometimes a new right one) every round,
// so attempts keep changing. Wording never speaks to a girl or a boy. Question keys are
// permanent Hub identifiers. Node scripts import this file directly; the reading texts are in voiced.ts beside it.
//
// Editions: the site is published as more than one Hub quiz. The main edition is the family's
// own Grade 1 quiz. `saud` is for the Hub group of سعود: his school's card (second
// test, Wednesday 9 December 2026) lists the same lessons, so it has the same questions under a
// quiz id of its own (its own results, stars and assignments), and Maryam's lines there speak to
// a boy, with his name now and then. Its page is saud/index.html.

import { VOICED } from './voiced.ts'

export const QUIZ_ID = 'social-grade1'

export type EditionId = 'main' | 'saud'

export type TopicId = 'money' | 'towers' | 'mosque' | 'palace' | 'center'
export type QuestionKind = 'pick' | 'match'

/**
 * What a tile or the question shows:
 *   snap:<id>         one of the book's photos           txt:<text>      a word or a short sentence
 *   say:<text>        a sentence in a speech bubble      tf:<yes|no>     «صح» or «خطأ»
 *   item:<id>         a thing, pictured and named        deed:<id>       a behaviour, pictured and named
 *   medal:<text>      a medal with words on it           cookie:<text>   a biscuit with words on it
 *   swatch:<colour>   one colour and its name            balloon:<n>:<colour>  a balloon with a number
 *   flag:<country>    a Gulf flag (kw sa qa om bh ae)    towers / towers:blank  Kuwait Towers drawn
 * Anything else is an emoji.
 */
export type ArtRef = string

const DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩']
/** A number in the book's digits. */
export const A = (value: number) => String(value).replace(/\d/g, (d) => DIGITS[Number(d)]!)

// ── Facts from the book ───────────────────────────────────────────────────
export const COLOURS = {
  green: { name: 'الأخضر', hex: '#007a3d' },
  white: { name: 'الأبيض', hex: '#ffffff' },
  red: { name: 'الأحمر', hex: '#ce1126' },
  black: { name: 'الأسود', hex: '#1a1a1a' },
  blue: { name: 'الأزرق', hex: '#1f6fd1' },
  yellow: { name: 'الأصفر', hex: '#f6c21c' },
  orange: { name: 'البرتقالي', hex: '#f08a24' },
} as const
export type ColourId = keyof typeof COLOURS

export const GULF = { kw: 'الكويت', sa: 'السعودية', qa: 'قطر', om: 'عمان', bh: 'البحرين', ae: 'الإمارات' } as const
export type CountryId = keyof typeof GULF

/** The book's photos, cropped from its pages into `public/photos/`. */
export const SNAPS = {
  'kwd-1': { name: 'دينار كويتي', page: 49, tall: false },
  'kwd-half': { name: 'نصف دينار', page: 49, tall: false },
  'kwd-quarter': { name: 'ربع دينار', page: 49, tall: false },
  'qar-1': { name: 'ريال قطري', page: 49, tall: false },
  'sar-20': { name: 'عشرون ريالا سعوديا', page: 49, tall: false },
  'fils-100': { name: 'مئة فلس', page: 48, tall: true },
  towers: { name: 'أبراج الكويت', page: 58, tall: true },
  'towers-2': { name: 'أبراج الكويت', page: 59, tall: true },
  khalifa: { name: 'برج خليفة', page: 59, tall: true },
  kingdom: { name: 'برج المملكة', page: 59, tall: true },
  'grand-mosque': { name: 'المسجد الكبير', page: 60, tall: false },
  'mosque-inside': { name: 'داخل المسجد الكبير', page: 62, tall: false },
  'red-palace': { name: 'القصر الأحمر', page: 64, tall: false },
  'palace-door': { name: 'باب القصر الأحمر', page: 63, tall: true },
  'palace-cannon': { name: 'مدافع القصر الأحمر', page: 63, tall: false },
  imax: { name: 'سينما آي ماكس', page: 68, tall: false },
  'imax-2': { name: 'سينما آي ماكس', page: 69, tall: false },
  aquarium: { name: 'الأكواريوم', page: 69, tall: false },
  'aquarium-2': { name: 'الأكواريوم', page: 69, tall: false },
  discovery: { name: 'قاعة الاستكشاف', page: 69, tall: false },
} as const
export type SnapId = keyof typeof SNAPS

/** Things, pictured and named: what a question's answers can be when no photo fits. */
export const ITEMS = {
  jar: { name: 'الحصالة', art: '🫙🪙' },
  bin: { name: 'سلة القمامة', art: '🗑️' },
  sea: { name: 'البحر', art: '🌊' },
  plant: { name: 'النبات', art: '🌱' },
  stone: { name: 'الحجر', art: '🪨' },
  ice: { name: 'الثلج', art: '🧊' },
  money: { name: 'النقود', art: '🪙💵' },
  leaves: { name: 'أوراق الشجر', art: '🍂' },
  sand: { name: 'الرمل', art: '⏳' },
  bread: { name: 'خبز', art: '🍞' },
  milk: { name: 'حليب', art: '🥛' },
  juice: { name: 'عصير', art: '🧃' },
  biscuit: { name: 'بسكويت', art: '🍪' },
  cupcake: { name: 'كعك', art: '🧁' },
  moon: { name: 'القمر', art: '🌙' },
  sun: { name: 'الشمس', art: '☀️' },
  cloud: { name: 'الغيمة', art: '☁️' },
  desert: { name: 'الصحراء', art: '🏜️' },
  mountain: { name: 'الجبل', art: '⛰️' },
  ball: { name: 'كرة', art: '🔵' },
  square: { name: 'مربع', art: '🟦' },
  triangle: { name: 'مثلث', art: '🔺' },
  library: { name: 'مكتبة كبيرة', art: '📚' },
  rides: { name: 'مدينة ألعاب', art: '🎢' },
  pool: { name: 'مسبح', art: '🏊' },
  'quran-day': { name: 'اليوم القرآني', art: '📖' },
  lectures: { name: 'المحاضرات', art: '🎤' },
  football: { name: 'مباراة كرة قدم', art: '⚽' },
  fireworks: { name: 'ألعاب نارية', art: '🎆' },
  race: { name: 'سباق سيارات', art: '🏎️' },
  shark: { name: 'القرش', art: '🦈' },
  lion: { name: 'الأسد', art: '🦁' },
  camel: { name: 'الجمل', art: '🐪' },
  'sort-basket': { name: 'سلة للأوراق', art: '📦📄' },
  cake: { name: 'كعكة', art: '🎂' },
  shoe: { name: 'حذاء', art: '👟' },
  science: { name: 'العلم والمعرفة', art: '🔬💡' },
  sleep: { name: 'النوم', art: '🛏️' },
  shopping: { name: 'التسوق', art: '🛒' },
  scientists: { name: 'العلماء', art: '👩‍🔬' },
  toys: { name: 'الألعاب', art: '🧸' },
  sweets: { name: 'الحلويات', art: '🍬' },
  happy: { name: 'أفرح وأحبه', art: '😊' },
  sad: { name: 'أحزن', art: '☹️' },
} as const
export type ItemId = keyof typeof ITEMS

/** Behaviours from the book's pages, and a few more from everyday life, each pictured and named. */
export const DEEDS = {
  // عملة وطني
  save: { name: 'أدخر جزءا من مصروفي', art: ['🫙', '🪙'], good: true, topic: 'money' },
  wallet: { name: 'أحفظ نقودي في محفظتي', art: ['👛', '🪙'], good: true, topic: 'money' },
  tear: { name: 'أمزق النقود', art: ['💵', '✂️'], good: false, topic: 'money' },
  scribble: { name: 'أرسم على النقود', art: ['💵', '🖍️'], good: false, topic: 'money' },
  // أبراج الكويت: the trip's medals
  order: { name: 'احترام النظام', art: ['🚌', '👍'], good: true, topic: 'towers' },
  seat: { name: 'أجلس في مقعدي', art: ['💺', '🚌'], good: true, topic: 'towers' },
  guide: { name: 'أمشي مع المرشد', art: ['🚶', '🚩'], good: true, topic: 'towers' },
  damage: { name: 'إتلاف الممتلكات', art: ['🪑', '💥'], good: false, topic: 'towers' },
  walls: { name: 'الكتابة على الجدران', art: ['🖍️', '🧱'], good: false, topic: 'towers' },
  'bus-litter': { name: 'رمي القمامة من الباص', art: ['🚌', '🥤'], good: false, topic: 'towers' },
  // المسجد الكبير
  'tissue-bin': { name: 'أرمي المنديل في السلة', art: ['🧻', '🗑️'], good: true, topic: 'mosque' },
  quiet: { name: 'أحافظ على الهدوء', art: ['🤫', '🕌'], good: true, topic: 'mosque' },
  'clean-mosque': { name: 'أحافظ على نظافة المسجد', art: ['✨', '🕌'], good: true, topic: 'mosque' },
  'tissue-floor': { name: 'أترك المنديل على الأرض', art: ['🧻', '👇'], good: false, topic: 'mosque' },
  shout: { name: 'أصرخ في المسجد', art: ['📢', '🕌'], good: false, topic: 'mosque' },
  run: { name: 'أركض وألعب في المسجد', art: ['🏃', '⚽'], good: false, topic: 'mosque' },
  // القصر الأحمر
  'no-touch': { name: 'أتجنب لمس الآثار', art: ['🙅', '🏺'], good: true, topic: 'palace' },
  'keep-order': { name: 'ألتزم بالنظام في الزيارة', art: ['🚶', '👍'], good: true, topic: 'palace' },
  touch: { name: 'ألمس الآثار وأتلفها', art: ['✋', '🏺'], good: false, topic: 'palace' },
  climb: { name: 'أتسلق الجدران القديمة', art: ['🧗', '🧱'], good: false, topic: 'palace' },
  // المركز العلمي
  recycle: { name: 'أعيد تدوير الأوراق', art: ['♻️', '📄'], good: true, topic: 'center' },
  'tap-glass': { name: 'أضرب زجاج الأكواريوم', art: ['✊', '🐠'], good: false, topic: 'center' },
} as const
export type DeedId = keyof typeof DEEDS

const CITY = {
  kuwait: 'في مدينة الكويت',
  jahra: 'في مدينة الجهراء',
  salmiya: 'في منطقة السالمية',
} as const
type CityId = keyof typeof CITY

// ── Clip ids ──────────────────────────────────────────────────────────────
export const clip = {
  ui: (id: UiClip) => `ar/ui/${id}`,
}

// ── Explanations ──────────────────────────────────────────────────────────
/** One way to explain an answer: shown on screen, and spoken when a clip exists. */
export interface Explanation {
  text: string
  clips: string[]
}

const says = (...lines: string[]): Explanation[] => lines.map((text) => ({ text, clips: [] }))

// ── Topics ────────────────────────────────────────────────────────────────
export interface Topic {
  id: TopicId
  title: string
  page: string
  art: ArtRef[]
}

export const TOPICS: Topic[] = [
  { id: 'money', title: 'عملة وطني', page: 'ص ٤٨ – ٥١', art: ['🪙', '🫙'] },
  { id: 'towers', title: 'أبراج الكويت', page: 'ص ٥٦ – ٥٩', art: ['towers'] },
  { id: 'mosque', title: 'المسجد الكبير', page: 'ص ٦٠ – ٦٢', art: ['🕌'] },
  { id: 'palace', title: 'القصر الأحمر', page: 'ص ٦٣ – ٦٦', art: ['🏰'] },
  { id: 'center', title: 'المركز العلمي', page: 'ص ٦٧ – ٧١', art: ['🔬', '🦈'] },
]

// ── Questions ─────────────────────────────────────────────────────────────
// Written for a child of five or six: a short question, a picture to look at, answers that
// are pictures or one or two words, nothing to rule out («ليس»), and no abstract ideas.
export interface Option {
  id: string
  art: ArtRef
  label: string
  /** Read while the tile lights up; absent when hearing it would give the answer away. */
  clip?: string
}

export interface Pair {
  id: string
  /** Chosen first, on the right where Arabic reading starts. */
  first: ArtRef
  /** The partner that answers it. */
  second: ArtRef
  label: string
  clip?: string
}

/** New answers for every round: one right answer from `right`, and `count` wrong ones from `wrong`. */
export interface Draw {
  right: Option[]
  wrong: Option[]
  count: number
  explain?: (right: Option) => Explanation[]
}

export interface Question {
  key: string
  topic: TopicId
  kind: QuestionKind
  prompt: string
  /** Spoken question; empty when the question is read on screen only. */
  ask: string[]
  subject?: ArtRef
  options: Option[]
  /** «صح» stays before «خطأ» instead of being shuffled. */
  fixedOrder?: boolean
  pairs: Pair[]
  answer: string
  /** Ways to explain the answer; one is chosen each time so it does not repeat word for word. */
  explain: Explanation[]
  draw?: Draw
  difficulty: number
  skills: string[]
}

const d = (difficulty: number) => difficulty

function base(key: string, topic: TopicId, kind: QuestionKind, prompt: string, skills: string[], difficulty: number) {
  return { key: `${topic}:${key}`, topic, kind, prompt, ask: [] as string[], options: [] as Option[], pairs: [] as Pair[], skills: [topic, ...skills], difficulty }
}

/** A question whose answers are drawn afresh every round; the first draw is the stored one. */
function drawn(question: Omit<Question, 'options' | 'answer' | 'explain'> & { explain?: Explanation[] }, draw: Draw): Question {
  const right = draw.right[0]!
  return {
    ...question,
    options: [right, ...draw.wrong.filter((option) => option.id !== right.id).slice(0, draw.count)],
    answer: right.id,
    explain: question.explain ?? draw.explain?.(right) ?? [],
    draw,
  }
}

/** A question with fixed answers; the first one is right. */
function fixed(question: ReturnType<typeof base> & { subject?: ArtRef }, options: Option[], explain: Explanation[], fixedOrder = false): Question {
  return { ...question, options, answer: options[0]!.id, explain, ...(fixedOrder ? { fixedOrder } : {}) }
}

const YES: Option = { id: 'yes', art: 'tf:yes', label: 'صح' }
const NO: Option = { id: 'no', art: 'tf:no', label: 'خطأ' }

/** «صح أم خطأ؟»: a short sentence in a speech bubble. */
function statement(topic: TopicId, key: string, sentence: string, truth: boolean, fact: string, difficulty: number): Question {
  return {
    ...base(`say-${key}`, topic, 'pick', 'صح أم خطأ؟', ['statement'], difficulty),
    subject: `say:${sentence}`,
    options: [YES, NO],
    fixedOrder: true,
    answer: truth ? 'yes' : 'no',
    explain: says(fact),
  }
}

const text = (id: string, words: string): Option => ({ id, art: `txt:${words}`, label: words })
const snap = (id: SnapId): Option => ({ id: `s-${id}`, art: `snap:${id}`, label: SNAPS[id].name })
const item = (id: ItemId): Option => ({ id: `i-${id}`, art: `item:${id}`, label: ITEMS[id].name })
const city = (id: CityId): Option => text(`c-${id}`, CITY[id])
const swatch = (id: ColourId): Option => ({ id: `w-${id}`, art: `swatch:${id}`, label: COLOURS[id].name })
const deed = (id: DeedId): Option => ({ id: `b-${id}`, art: `deed:${id}`, label: DEEDS[id].name })
const flag = (id: CountryId): Option => ({ id: `f-${id}`, art: `flag:${id}`, label: GULF[id] })

const deedsOf = (topic: TopicId, good: boolean) => (Object.keys(DEEDS) as DeedId[]).filter((id) => DEEDS[id].topic === topic && DEEDS[id].good === good)
const deedFact = (name: string, good: boolean) => (good ? `${name}: سلوك صحيح` : `${name}: سلوك خطأ`)

/** «أضع علامة ✓ أسفل السلوك الصحيح وعلامة ✗ أسفل السلوك الخاطئ». */
function deedQ(id: DeedId, difficulty: number): Question {
  const { good, name, topic } = DEEDS[id]
  return {
    ...base(`deed-${id}`, topic, 'pick', 'صح أم خطأ؟', ['behaviour'], difficulty),
    subject: `deed:${id}`,
    options: [YES, NO],
    fixedOrder: true,
    answer: good ? 'yes' : 'no',
    explain: says(deedFact(name, good)),
  }
}

/** The book's «ألون النجمة / الميدالية» pages: two behaviours, one of them right. */
function deedPick(topic: TopicId, key: string, prompt: string, difficulty: number, extraRight: DeedId[] = [], extraWrong: DeedId[] = []): Question {
  return drawn(
    { ...base(key, topic, 'pick', prompt, ['behaviour'], difficulty) },
    {
      right: [...deedsOf(topic, true), ...extraRight].map(deed),
      wrong: [...deedsOf(topic, false), ...extraWrong].map(deed),
      count: 1,
      explain: (option) => says(deedFact(option.label, true)),
    },
  )
}

/** Where is it? The three places of the unit: Kuwait City, Al Jahra and Salmiya. */
function whereIs(topic: TopicId, name: string, place: CityId, difficulty: number, verb = 'يقع'): Question {
  const others = (Object.keys(CITY) as CityId[]).filter((other) => other !== place)
  return fixed(base('where', topic, 'pick', `أين ${verb} ${name}؟`, ['place'], difficulty), [city(place), ...others.map(city)], says(`${verb} ${name} ${CITY[place]}`))
}

/** «ما اسم هذا المعلم؟»: a photo and three names. */
function nameOf(topic: TopicId, key: string, prompt: string, photo: SnapId, right: string, wrong: string[], difficulty: number, fact?: string): Question {
  return drawn(
    { ...base(key, topic, 'pick', prompt, ['landmark'], difficulty), subject: `snap:${photo}`, explain: says(fact ?? `هذا ${SNAPS[photo].name}`) },
    { right: [text('right', right)], wrong: wrong.map((name, n) => text(`other-${n}`, name)), count: 2 },
  )
}

const LANDMARKS = ['أبراج الكويت', 'المسجد الكبير', 'القصر الأحمر', 'المركز العلمي']
const others = (name: string) => LANDMARKS.filter((other) => other !== name)

export const QUESTIONS: Question[] = [
  // 1. عملة وطني (pages 48–51)
  drawn(
    { ...base('which', 'money', 'pick', 'أين عملة وطني الكويت؟', ['currency'], d(15)) },
    {
      right: [snap('kwd-1'), snap('kwd-half'), snap('kwd-quarter')],
      wrong: [snap('qar-1'), snap('sar-20')],
      count: 2,
      explain: () => says('الدينار الكويتي عملة وطني الكويت', 'الريال القطري والريال السعودي من دول الخليج'),
    },
  ),
  fixed(base('one-dinar', 'money', 'pick', 'أين الدينار الواحد؟', ['currency_notes'], d(30)), [snap('kwd-1'), snap('kwd-half'), snap('kwd-quarter')], says('الدينار الواحد مكتوب عليه: واحد')),
  fixed(base('half-dinar', 'money', 'pick', 'أين نصف الدينار؟', ['currency_notes'], d(35)), [snap('kwd-half'), snap('kwd-1'), snap('kwd-quarter')], says('نصف الدينار مكتوب عليه: نصف دينار')),
  fixed(base('quarter-dinar', 'money', 'pick', 'أين ربع الدينار؟', ['currency_notes'], d(40)), [snap('kwd-quarter'), snap('kwd-1'), snap('kwd-half')], says('ربع الدينار مكتوب عليه: ربع دينار')),
  fixed(
    base('official', 'money', 'pick', 'ما عملة دولة الكويت؟', ['currency'], d(20)),
    [text('dinar', 'الدينار الكويتي'), text('riyal', 'الريال'), text('dirham', 'الدرهم')],
    says('الدينار الكويتي هو العملة الرسمية لدولة الكويت'),
  ),
  fixed(
    { ...base('coin-name', 'money', 'pick', 'العملة المعدنية اسمها:', ['currency_kinds'], d(25)), subject: 'snap:fils-100' },
    [text('fils', 'فلس'), text('dinar', 'دينار')],
    says('العملة المعدنية يطلق عليها: فلس', 'العملة الورقية يطلق عليها: دينار'),
  ),
  fixed(
    { ...base('note-name', 'money', 'pick', 'العملة الورقية اسمها:', ['currency_kinds'], d(25)), subject: 'snap:kwd-1' },
    [text('dinar', 'دينار'), text('fils', 'فلس')],
    says('العملة الورقية يطلق عليها: دينار', 'العملة المعدنية يطلق عليها: فلس'),
  ),
  fixed(base('coin-pick', 'money', 'pick', 'أين العملة المعدنية؟', ['currency_kinds'], d(15)), [snap('fils-100'), snap('kwd-1')], says('العملة المعدنية: فلس، والعملة الورقية: دينار')),
  fixed(
    base('save-where', 'money', 'pick', 'أين يدخر أحمد مصروفه؟', ['saving'], d(15)),
    [item('jar'), item('bin'), item('sea')],
    says('يدخر أحمد جزءا من مصروفه في الحصالة، لينفقه عند الحاجة'),
  ),
  fixed(base('save-grows', 'money', 'pick', 'الادخار ينمو مثل:', ['saving'], d(20)), [item('plant'), item('stone'), item('ice')], says('نتعلم من صديقنا أحمد أن الادخار ينمو مثل النبات')),
  fixed(base('buy-with', 'money', 'pick', 'بماذا نشتري الخبز؟', ['currency_use'], d(15)), [item('money'), item('leaves'), item('sand')], says('نشتري الخبز والحليب بالنقود: بالدينار والفلس')),
  drawn(
    { ...base('shop', 'money', 'pick', 'ماذا تشتري دانة بالدينار؟', ['currency_use'], d(10)) },
    {
      right: (['bread', 'milk', 'juice', 'biscuit', 'cupcake'] as ItemId[]).map(item),
      wrong: (['moon', 'sun', 'cloud', 'sea'] as ItemId[]).map(item),
      count: 2,
      explain: (option) => says(`تشتري دانة ${option.label} من الجمعية بالدينار`),
    },
  ),
  deedPick('money', 'keep-money', 'كيف نحافظ على عملة وطني؟', d(15)),
  statement('money', 'dinar', 'الدينار الكويتي عملة وطني', true, 'صح: الدينار الكويتي هو العملة الرسمية لدولة الكويت', d(10)),
  statement('money', 'coin-fils', 'العملة المعدنية اسمها فلس', true, 'صح: العملة المعدنية فلس، والعملة الورقية دينار', d(20)),
  statement('money', 'coin-dinar', 'العملة المعدنية اسمها دينار', false, 'خطأ: العملة المعدنية اسمها فلس، والعملة الورقية اسمها دينار', d(25)),
  statement('money', 'riyal', 'الريال عملة وطني الكويت', false, 'خطأ: عملة وطني الكويت هي الدينار الكويتي', d(20)),
  statement('money', 'saving', 'ادخار جزء من المصروف سلوك جميل', true, 'صح: أحمد يدخر جزءا من مصروفه لينفقه عند الحاجة', d(15)),
  deedQ('save', d(10)),
  deedQ('wallet', d(15)),
  deedQ('tear', d(10)),
  deedQ('scribble', d(15)),

  // 2. أبراج الكويت (pages 56–59)
  fixed(
    base('landmark', 'towers', 'pick', 'أين معلم من معالم وطني؟', ['landmark_gulf'], d(15)),
    [snap('towers-2'), snap('khalifa'), snap('kingdom')],
    says('أبراج الكويت من معالم وطني', 'برج خليفة في الإمارات، وبرج المملكة في السعودية'),
  ),
  nameOf('towers', 'name', 'ما اسم هذا المعلم؟', 'towers', 'أبراج الكويت', [...others('أبراج الكويت'), 'برج خليفة'], d(15), 'هذه أبراج الكويت، معلم سياحي مميز في وطني'),
  fixed(
    { ...base('count', 'towers', 'pick', 'كم برجا في أبراج الكويت؟', ['landmark'], d(15)), subject: 'towers' },
    [
      { id: 'n3', art: 'balloon:3:blue', label: A(3) },
      { id: 'n2', art: 'balloon:2:green', label: A(2) },
      { id: 'n4', art: 'balloon:4:red', label: A(4) },
      { id: 'n1', art: 'balloon:1:orange', label: A(1) },
    ],
    says('أبراج الكويت ثلاثة أبراج تطل على البحر'),
  ),
  whereIs('towers', 'أبراج الكويت', 'kuwait', d(25), 'تقع'),
  fixed(base('sea', 'towers', 'pick', 'أبراج الكويت تطل على:', ['landmark'], d(20)), [item('sea'), item('desert'), item('mountain')], says('أبراج الكويت تطل على البحر')),
  fixed(
    { ...base('missing', 'towers', 'pick', 'ما الناقص في الصورة؟', ['landmark'], d(20)), subject: 'towers:blank' },
    [item('ball'), item('square'), item('triangle')],
    says('في أبراج الكويت كرات زرقاء جميلة'),
  ),
  deedPick('towers', 'medal', 'أي ميدالية فيها السلوك الصحيح؟', d(15)),
  fixed(
    { ...base('khalifa-country', 'towers', 'pick', 'في أي دولة برج خليفة؟', ['landmark_gulf'], d(35)), subject: 'snap:khalifa' },
    [flag('ae'), flag('kw'), flag('sa')],
    says('برج خليفة في الإمارات، وأبراج الكويت في وطني'),
  ),
  fixed(
    { ...base('kingdom-country', 'towers', 'pick', 'في أي دولة برج المملكة؟', ['landmark_gulf'], d(35)), subject: 'snap:kingdom' },
    [flag('sa'), flag('kw'), flag('ae')],
    says('برج المملكة في السعودية، وأبراج الكويت في وطني'),
  ),
  statement('towers', 'tourist', 'أبراج الكويت معلم سياحي في وطني', true, 'صح: أبراج الكويت معلم سياحي مميز في بلادي الكويت', d(10)),
  statement('towers', 'three', 'أبراج الكويت ثلاثة أبراج', true, 'صح: أبراج الكويت ثلاثة أبراج تطل على البحر', d(15)),
  statement('towers', 'khalifa', 'برج خليفة من معالم الكويت', false, 'خطأ: برج خليفة في الإمارات، وأبراج الكويت في وطني', d(30)),
  statement('towers', 'jahra', 'أبراج الكويت في مدينة الجهراء', false, 'خطأ: تقع أبراج الكويت في مدينة الكويت', d(30)),
  statement('towers', 'order', 'نحترم النظام في الرحلة', true, 'صح: نحترم النظام في الرحلة، ونحافظ على الممتلكات', d(10)),
  deedQ('order', d(10)),
  deedQ('damage', d(15)),
  deedQ('walls', d(15)),

  // 3. المسجد الكبير (pages 60–62)
  fixed(
    { ...base('title', 'mosque', 'pick', 'ما العنوان المناسب للصورة؟', ['landmark'], d(15)), subject: 'snap:grand-mosque' },
    [text('grand', 'المسجد الكبير'), text('haram', 'المسجد الحرام')],
    says('هذا المسجد الكبير في وطني الكويت'),
  ),
  drawn(
    { ...base('which', 'mosque', 'pick', 'أين المسجد الكبير؟', ['landmark'], d(20)), explain: says('المسجد الكبير أكبر مسجد في وطني') },
    { right: [snap('grand-mosque')], wrong: [snap('red-palace'), snap('aquarium'), snap('palace-cannon')], count: 2 },
  ),
  fixed(
    base('city', 'mosque', 'pick', 'يقع المسجد الكبير في مدينة:', ['place'], d(20)),
    [text('kuwait', 'الكويت'), text('jahra', 'الجهراء')],
    says('يقع المسجد الكبير في مدينة الكويت'),
  ),
  fixed(base('biggest', 'mosque', 'pick', 'ما حجم المسجد الكبير؟', ['landmark'], d(20)), [text('big', 'أكبر مسجد في وطني'), text('small', 'أصغر مسجد في وطني')], says('المسجد الكبير أكبر مسجد في وطني')),
  drawn(
    { ...base('eid', 'mosque', 'pick', 'أين يصلي أحمد العيد؟', ['landmark'], d(15)), explain: says('أحمد متحمس لصلاة العيد في المسجد الكبير') },
    { right: [snap('grand-mosque')], wrong: [snap('aquarium'), snap('imax'), snap('red-palace')], count: 2 },
  ),
  fixed(base('library', 'mosque', 'pick', 'ماذا يضم المسجد الكبير؟', ['mosque_role'], d(25)), [item('library'), item('rides'), item('pool')], says('يضم المسجد الكبير مكتبة كبيرة، ويجمع المسلمين')),
  drawn(
    { ...base('activity', 'mosque', 'pick', 'أي نشاط في المسجد الكبير؟', ['mosque_role'], d(25)) },
    {
      right: [item('quran-day'), item('lectures')],
      wrong: [item('football'), item('fireworks'), item('race')],
      count: 2,
      explain: () => says('من أنشطة المسجد الكبير: المحاضرات، والبرامج المفيدة مثل اليوم القرآني'),
    },
  ),
  deedPick('mosque', 'star', 'أي سلوك صحيح في المسجد؟', d(15)),
  fixed(base('feeling', 'mosque', 'pick', 'كيف أشعر تجاه المسجد الكبير؟', ['mosque_role'], d(10)), [item('happy'), item('sad')], says('نحب المسجد الكبير ونفرح به')),
  nameOf('mosque', 'inside', 'هذه صورة من داخل:', 'mosque-inside', 'المسجد الكبير', ['المركز العلمي', 'القصر الأحمر'], d(30), 'هذه صورة من داخل المسجد الكبير'),
  statement('mosque', 'biggest', 'المسجد الكبير أكبر مسجد في وطني', true, 'صح: المسجد الكبير أكبر مسجد في وطني الكويت', d(15)),
  statement('mosque', 'religious', 'المسجد الكبير معلم ديني', true, 'صح: المسجد الكبير معلم ديني مهم في وطني', d(20)),
  statement('mosque', 'jahra', 'المسجد الكبير في مدينة الجهراء', false, 'خطأ: يقع المسجد الكبير في مدينة الكويت', d(30)),
  statement('mosque', 'quiet', 'نحافظ على الهدوء في المسجد', true, 'صح: احترام المسجد واجب علينا', d(10)),
  statement('mosque', 'gathers', 'المسجد الكبير يجمع المسلمين', true, 'صح: المسجد الكبير يجمع المسلمين ويقوي الروابط', d(20)),
  deedQ('tissue-bin', d(10)),
  deedQ('tissue-floor', d(10)),
  deedQ('quiet', d(10)),
  deedQ('shout', d(15)),

  // 4. القصر الأحمر (pages 63–66)
  nameOf('palace', 'name', 'ما اسم هذا المعلم؟', 'red-palace', 'القصر الأحمر', others('القصر الأحمر'), d(15), 'هذا القصر الأحمر، معلم تاريخي في وطني'),
  drawn(
    { ...base('which', 'palace', 'pick', 'أين القصر الأحمر؟', ['landmark'], d(20)), explain: says('القصر الأحمر في مدينة الجهراء، والطين الأحمر يغطي جدرانه') },
    { right: [snap('red-palace')], wrong: [snap('grand-mosque'), snap('aquarium'), snap('mosque-inside')], count: 2 },
  ),
  whereIs('palace', 'القصر الأحمر', 'jahra', d(20)),
  fixed(base('mud', 'palace', 'pick', 'بني القصر الأحمر بالطين:', ['palace'], d(15)), [swatch('red'), swatch('blue'), swatch('green')], says('تم بناء القصر الأحمر بالطين الأحمر')),
  drawn(
    { ...base('cookie', 'palace', 'pick', 'أي بسكويت فيه معلومة صحيحة؟', ['palace'], d(30)) },
    {
      right: [
        { id: 'k-jahra', art: 'cookie:يقع القصر الأحمر في مدينة الجهراء', label: 'القصر الأحمر في الجهراء' },
        { id: 'k-touch', art: 'cookie:نتجنب لمس الآثار في الأماكن التاريخية', label: 'نتجنب لمس الآثار' },
        { id: 'k-mud', art: 'cookie:الطين الأحمر يغطي جدران القصر', label: 'الطين الأحمر يغطي جدرانه' },
      ],
      wrong: [
        { id: 'k-religious', art: 'cookie:القصر الأحمر معلم ديني', label: 'القصر الأحمر معلم ديني' },
        { id: 'k-salmiya', art: 'cookie:يقع القصر الأحمر في السالمية', label: 'يقع القصر في السالمية' },
        { id: 'k-glass', art: 'cookie:جدران القصر الأحمر من الزجاج', label: 'جدران القصر من الزجاج' },
      ],
      count: 2,
      explain: (option) => says(`صح: ${(option.art.slice(7))}`),
    },
  ),
  fixed(base('kind', 'palace', 'pick', 'القصر الأحمر معلم:', ['palace'], d(30)), [text('history', 'تاريخي'), text('religion', 'ديني')], says('القصر الأحمر معلم تاريخي، والمسجد الكبير معلم ديني')),
  fixed(
    { ...base('chant', 'palace', 'pick', 'أكمل: بحب الكويت نلتحم و...', ['palace'], d(25)), subject: 'say:هنا القصر الأحمر شامخا يفتخر' },
    [text('win', 'ننتصر'), text('sleep', 'ننام'), text('play', 'نلعب')],
    says('هنا القصر الأحمر شامخا يفتخر، بحب الكويت نلتحم وننتصر'),
  ),
  nameOf('palace', 'door', 'هذا باب:', 'palace-door', 'القصر الأحمر', ['المسجد الكبير', 'المركز العلمي'], d(30), 'هذا باب القصر الأحمر في مدينة الجهراء'),
  nameOf('palace', 'cannon', 'أين هذه المدافع؟', 'palace-cannon', 'في القصر الأحمر', ['في المسجد الكبير', 'في المركز العلمي'], d(30), 'هذه مدافع القصر الأحمر، معلم تاريخي في وطني'),
  deedPick('palace', 'visit', 'كيف نزور الأماكن التاريخية؟', d(15)),
  statement('palace', 'jahra', 'القصر الأحمر في مدينة الجهراء', true, 'صح: يقع القصر الأحمر في مدينة الجهراء', d(15)),
  statement('palace', 'mud', 'جدران القصر الأحمر من الطين الأحمر', true, 'صح: الطين الأحمر يغطي جدران القصر الأحمر', d(20)),
  statement('palace', 'salmiya', 'القصر الأحمر في منطقة السالمية', false, 'خطأ: يقع القصر الأحمر في مدينة الجهراء', d(25)),
  statement('palace', 'heritage', 'نحافظ على تراث وطني', true, 'صح: نحافظ على تاريخ وطني وتراثه', d(15)),
  statement('palace', 'break', 'نلمس الآثار ونكسرها', false, 'خطأ: في الأماكن التاريخية نلتزم بالنظام، ولا نلمس الآثار', d(10)),
  deedQ('no-touch', d(10)),
  deedQ('touch', d(10)),
  deedQ('climb', d(15)),

  // 5. المركز العلمي (pages 67–71)
  fixed(
    base('sea-hall', 'center', 'pick', 'أين تعيش الكائنات البحرية؟', ['center_halls'], d(20)),
    [snap('aquarium-2'), snap('imax-2'), snap('discovery')],
    says('الكائنات البحرية تعيش في الأكواريوم في المركز العلمي'),
  ),
  fixed(
    base('screen-hall', 'center', 'pick', 'أين نشاهد العروض على الشاشة؟', ['center_halls'], d(25)),
    [snap('imax-2'), snap('aquarium-2'), snap('discovery')],
    says('في سينما آي ماكس نشاهد عروضا مفيدة وشيقة'),
  ),
  fixed(
    base('robot-hall', 'center', 'pick', 'أين نادي الروبوت للأطفال؟', ['center_halls'], d(35)),
    [snap('discovery'), snap('imax-2'), snap('aquarium-2')],
    says('في قاعة الاستكشاف اشترك أحمد في نادي الروبوت للأطفال'),
  ),
  whereIs('center', 'المركز العلمي', 'salmiya', d(25)),
  fixed(
    { ...base('aquarium-sees', 'center', 'pick', 'ماذا نشاهد في الأكواريوم؟', ['center_halls'], d(10)), subject: 'snap:aquarium' },
    [item('shark'), item('lion'), item('camel')],
    says('في الأكواريوم نشاهد القرش والكائنات البحرية المدهشة'),
  ),
  nameOf('center', 'imax-name', 'ما اسم هذا القسم؟', 'imax', 'سينما آي ماكس', ['الأكواريوم', 'قاعة الاستكشاف'], d(30), 'هذه سينما آي ماكس في المركز العلمي'),
  nameOf('center', 'aquarium-name', 'ما اسم هذا القسم؟', 'aquarium', 'الأكواريوم', ['سينما آي ماكس', 'قاعة الاستكشاف'], d(20), 'هذا الأكواريوم في المركز العلمي'),
  fixed(
    { ...base('robot-light', 'center', 'pick', 'بأي لون يضيء روبوت أحمد؟', ['center_robot'], d(30)), subject: '🤖' },
    [swatch('green'), swatch('red'), swatch('blue')],
    says('الروبوت المضيء يضيء بالأخضر عندما يقوم الطفل بعمل جيد'),
  ),
  fixed(
    base('tissue-box', 'center', 'pick', 'ماذا نصنع من علبة المناديل؟', ['center_recycle'], d(25)),
    [item('sort-basket'), item('cake'), item('shoe')],
    says('نصنع من علبة المناديل المستعملة سلة للنفايات الورقية'),
  ),
  fixed(base('place-for', 'center', 'pick', 'المركز العلمي مكان:', ['center_halls'], d(15)), [item('science'), item('sleep'), item('shopping')], says('المركز العلمي مكان الإبداع والمعرفة والمتعة')),
  fixed(base('respect', 'center', 'pick', 'نقدر العلم و...', ['center_value'], d(20)), [item('scientists'), item('toys'), item('sweets')], says('نقدر العلم والعلماء')),
  statement('center', 'salmiya', 'المركز العلمي في منطقة السالمية', true, 'صح: يقع المركز العلمي في منطقة السالمية', d(20)),
  statement('center', 'shark', 'نشاهد القرش في الأكواريوم', true, 'صح: في الأكواريوم نشاهد القرش والكائنات البحرية', d(10)),
  statement('center', 'imax-sea', 'الكائنات البحرية في سينما آي ماكس', false, 'خطأ: الكائنات البحرية في الأكواريوم', d(25)),
  statement('center', 'recycle', 'إعادة التدوير تخدم وطني', true, 'صح: إعادة التدوير تخدم وطني ومستقبلي', d(15)),
  statement('center', 'jahra', 'المركز العلمي في مدينة الجهراء', false, 'خطأ: يقع المركز العلمي في منطقة السالمية', d(25)),
  deedQ('recycle', d(10)),
  deedQ('tap-glass', d(15)),
]

// ── Narration ─────────────────────────────────────────────────────────────
// Maryam's shared phrases from the math quiz: the same text, so the same recording.
export const UI_CLIPS = {
  welcome: 'هلا! نختار درس ونبدأ.',
  'test-intro': 'هذا اختبار تجريبي… فيه أسئلة من كل الدروس. يلا نبدأ!',
  'match-wrong': 'لا… نجرب مرة ثانية.',
  review: 'خلنا نتذكر مع بعض…',
  'done-great': 'واو! نتيجة رائعة!',
  'done-good': 'حلو! نتدرب مرة ثانية… ونصير أقوى.',
  'cheer-1': 'كفو!',
  'cheer-2': 'ما شاء الله! صح.',
  'cheer-3': 'واو! جواب صح!',
  'cheer-4': 'برافو! جواب ممتاز.',
  'cheer-5': 'الله! جواب حلو.',
  'cheer-6': 'تمام التمام!',
  'cheer-7': 'عفية!',
  'cheer-8': 'صح! رائع.',
  'cheer-9': 'زين! جواب صحيح.',
  'cheer-10': 'يا سلام! صح.',
  'retry-1': 'مو مشكلة… الجواب الصح…',
  'retry-2': 'قربنا! الجواب الصح…',
  'retry-3': 'خلنا نتعلمها مع بعض… الجواب الصح…',
  'retry-4': 'محاولة حلوة! الجواب الصح…',
  'retry-5': 'نشوف مع بعض… الجواب الصح…',
} as const
export type UiClip = keyof typeof UI_CLIPS

export interface Cheer {
  text: string
  clip: string
}

export const CHEERS: Cheer[] = (Object.keys(UI_CLIPS) as UiClip[])
  .filter((id) => id.startsWith('cheer-'))
  .map((id) => ({ text: UI_CLIPS[id], clip: clip.ui(id) }))

export const RETRIES = (Object.keys(UI_CLIPS) as UiClip[])
  .filter((id) => id.startsWith('retry-'))
  .map((id) => ({ text: UI_CLIPS[id].replace('الجواب الصح…', '').replace('…', '').trim(), clip: clip.ui(id) }))

// ── Editions ──────────────────────────────────────────────────────────────
/** One published copy of the site: a Hub quiz of its own, on its own page. */
export interface Edition {
  id: EditionId
  quizId: string
  /** The Hub's name for it. */
  title: string
  /** Its page under the site's address. */
  path: string
  /** Layla reads every question and its written answers aloud. */
  narrated: boolean
}

export const EDITIONS: Record<EditionId, Edition> = {
  main: { id: 'main', quizId: QUIZ_ID, title: 'الاجتماعيات - الأول الابتدائي', path: '', narrated: false },
  saud: { id: 'saud', quizId: 'social-grade1-saud', title: 'الاجتماعيات - سعود', path: 'saud/', narrated: true },
}

/** The moments Maryam speaks at. */
export type Moment = 'welcome' | 'test-intro' | 'done-great' | 'done-good' | 'cheer' | 'retry'

/**
 * What Maryam says in سعود's edition: recorded for it, to a boy, with his name now and then.
 * Written for this quiz (not the lines of his other quizzes), several for every moment, and
 * with no «…»: it is read as a sigh. A kind word after a wrong choice shows its first part.
 */
export const SAUD_LINES: Record<Moment, readonly string[]> = {
  welcome: ['هلا سعود! معالم الكويت تنطرك، اختار درس.', 'حياك يا بطل! اليوم نتعرف على وطنا الكويت، أي درس تبي؟'],
  'test-intro': ['هذا اختبارك التجريبي يا سعود، أسئلة من كل الدروس، يلا نبدأ!', 'مستعد يا بطل؟ أسئلة عن العملة وعن معالم الكويت، يلا!'],
  'done-great': ['ما شاء الله عليك يا سعود، نتيجة كاملة!', 'نتيجة ترفع الراس يا بطل!'],
  'done-good': ['زين يا سعود، جولة ثانية وتصير أقوى.', 'حلو يا بطل! نعيد الدرس وتعرف أكثر عن الكويت؟'],
  cheer: [
    'صح عليك يا سعود!',
    'عاش البطل!',
    'جاوبت صح يا بطل!',
    'تعرف وطنك زين!',
    'ولد الكويت الشاطر!',
    'زين سويت يا سعود!',
    'ذكي وما يفوتك شي!',
    'جواب صح مية بالمية!',
    'الله عليك!',
    'هذا البطل اللي نعرفه!',
    'صح، وبدون غلطة!',
    'نجمة لك يا بطل!',
  ],
  retry: [
    'ولا يهمك يا بطل، نطالع الجواب الصح.',
    'قريب يا سعود، هذا هو الجواب الصح.',
    'ما عليه، الحين تعرفها.',
    'حاولت زين، نشوف الجواب سوا.',
    'عادي يا بطل، كل غلطة تعلمك شي يديد.',
    'سؤال يبي له تركيز، نتعلمه الحين.',
  ],
}

const saudClip = (moment: Moment, n: number) => `ar/ui/saud/${moment}-${n + 1}`

/** Maryam's lines for a moment, as one edition says them: what the screen shows, and the clip. */
export function lines(moment: Moment, edition: EditionId = 'main'): Cheer[] {
  if (edition === 'saud') {
    return SAUD_LINES[moment].map((said, n) => ({ text: moment === 'retry' ? said.split('،')[0]! : said, clip: saudClip(moment, n) }))
  }
  if (moment === 'cheer') return CHEERS
  if (moment === 'retry') return RETRIES
  return [{ text: UI_CLIPS[moment], clip: clip.ui(moment) }]
}

export interface AudioCue {
  id: string
  text: string
  /** `ar`: Kuwaiti (Maryam), without diacritics · `fs`: Modern Standard Arabic (Layla), with diacritics. */
  voice: 'ar' | 'fs'
}

export function bare(text: string): string {
  return text.replace(/[ً-ْٰ]/g, '')
}

/** The shared phrases: the math quiz's recordings, never recorded again here. */
export function sharedCues(): AudioCue[] {
  return (Object.keys(UI_CLIPS) as UiClip[]).map((id) => ({ id: clip.ui(id), text: bare(UI_CLIPS[id]), voice: 'ar' }))
}

/** The lines recorded for سعود's edition. */
/**
 * Lines Maryam is given with a word's vowels, because she read the plain spelling another way:
 * «ولد» must be heard as «وَلَدْ» (the user's correction, 6 December 2026). The screen shows the plain line.
 */
export const SAUD_SAID: Record<string, string> = {
  'ولد الكويت الشاطر!': 'وَلَدْ الكويت الشاطر!',
}

export function saudCues(): AudioCue[] {
  return (Object.keys(SAUD_LINES) as Moment[]).flatMap((moment) =>
    SAUD_LINES[moment].map((text, n) => ({ id: saudClip(moment, n), text: SAUD_SAID[text] ?? bare(text), voice: 'ar' as const })),
  )
}

// ── Reading the questions aloud ───────────────────────────────────────────
/** A short stable id for a text, so the same words are recorded once wherever they appear. */
export function textId(text: string): string {
  let hash = 0x811c9dc5
  for (const char of text) {
    hash ^= char.codePointAt(0)!
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash.toString(16).padStart(8, '0')
}

/** Layla's clip of some written words. */
export const readClip = (words: string) => `fs/s/${textId(words)}`

/**
 * The words written on a tile or in the question's bubble: a sentence, a word, «صح» or «خطأ»,
 * a name under a drawing, a colour's name, a balloon's number. Photos, flags and plain drawings
 * have nothing written, so nothing is read for them.
 */
export function wordsOf(art: ArtRef): string | null {
  const [kind, ...rest] = art.split(':')
  const value = rest.join(':')
  switch (kind) {
    case 'txt':
    case 'say':
    case 'cookie':
    case 'medal':
      return value
    case 'tf':
      return value === 'yes' ? YES.label : NO.label
    case 'item':
      return ITEMS[value as ItemId].name
    case 'deed':
      return DEEDS[value as DeedId].name
    case 'swatch':
      return COLOURS[value as ColourId].name
    case 'balloon':
      return A(Number(rest[0]))
    default:
      return null
  }
}

/**
 * The question as it is read aloud: the question itself, the sentence or behaviour it asks
 * about, then each written answer while its tile lights up. A line to complete («أكمل…»)
 * comes after the line before it.
 */
export function narrate(question: Question): Question {
  const about = question.subject ? wordsOf(question.subject) : null
  const asked = [readClip(question.prompt), ...(about ? [readClip(about)] : [])]
  const read = (option: Option): Option => {
    const words = wordsOf(option.art)
    return words ? { ...option, clip: readClip(words) } : option
  }
  return { ...question, ask: question.prompt.startsWith('أكمل') ? asked.reverse() : asked, options: question.options.map(read) }
}

/** Everything written in the questions, as Layla reads it. */
export function laylaCues(): AudioCue[] {
  const written = new Set<string>()
  for (const question of QUESTIONS) {
    written.add(question.prompt)
    const tiles = [...question.options, ...(question.draw ? [...question.draw.right, ...question.draw.wrong] : [])].map((option) => option.art)
    for (const art of [question.subject ?? '', ...tiles]) {
      const words = wordsOf(art)
      if (words) written.add(words)
    }
  }
  return [...written].map((words) => {
    const text = VOICED[words]
    if (!text) throw new Error(`No reading text for «${words}» in src/data/voiced.ts`)
    return { id: readClip(words), text, voice: 'fs' as const }
  })
}

export function audioCues(): AudioCue[] {
  return [...sharedCues(), ...saudCues(), ...laylaCues()]
}

/** Every clip a round needs, so it can be loaded before the first question. */
export function roundClips(questions: Question[], edition: EditionId = 'main'): string[] {
  const moments: Moment[] = ['cheer', 'retry', 'done-great', 'done-good']
  return [
    ...questions.flatMap((question) => [
      ...question.ask,
      ...question.options.flatMap((option) => (option.clip ? [option.clip] : [])),
      ...question.pairs.flatMap((pair) => (pair.clip ? [pair.clip] : [])),
      ...question.explain.flatMap((way) => way.clips),
    ]),
    clip.ui('match-wrong'),
    clip.ui('review'),
    ...moments.flatMap((moment) => lines(moment, edition).map((line) => line.clip)),
  ]
}

/** A copy of the question for one round: drawn questions get this round's answers. */
export function dressQuestion(question: Question, random: () => number = Math.random): Question {
  const { draw } = question
  if (!draw) return question
  const right = draw.right[Math.floor(random() * draw.right.length)]!
  const wrong = [...draw.wrong.filter((option) => option.id !== right.id)]
  for (let i = wrong.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[wrong[i], wrong[j]] = [wrong[j]!, wrong[i]!]
  }
  return {
    ...question,
    options: [right, ...wrong.slice(0, draw.count)],
    answer: right.id,
    explain: draw.explain ? draw.explain(right) : question.explain,
  }
}
