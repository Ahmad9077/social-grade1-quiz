import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  CHEERS,
  DEEDS,
  EDITIONS,
  QUESTIONS,
  QUIZ_ID,
  RETRIES,
  SAUD_LINES,
  SAUD_SAID,
  SNAPS,
  TOPICS,
  UI_CLIPS,
  audioCues,
  bare,
  clip,
  dressQuestion,
  laylaCues,
  lines,
  narrate,
  readClip,
  roundClips,
  saudCues,
  sharedCues,
  wordsOf,
  type Moment,
  type DeedId,
  type Question,
} from '../../src/data/catalog'
import { VOICED } from '../../src/data/voiced'
import { PRACTICE_SIZE, TEST_PLAN } from '../../src/domain/round'

const DIACRITICS = /[ً-ْٰ]/
const byKey = (key: string) => QUESTIONS.find((q) => q.key === key)!
const right = (q: Question) => q.options.find((o) => o.id === q.answer)!

describe('question bank', () => {
  it('uses the permanent quiz id', () => {
    expect(QUIZ_ID).toBe('social-grade1')
    expect(EDITIONS.main).toEqual({ id: 'main', quizId: 'social-grade1', title: 'الاجتماعيات - الأول الابتدائي', path: '', narrated: false })
  })

  it('keeps every published question key', () => {
    const keys = new Set(QUESTIONS.map((q) => q.key))
    // The profile rows of the seed: one per question, with its permanent key.
    const permanent = [...fs.readFileSync('integration/seed-social-grade1.sql', 'utf8').matchAll(/\('social-grade1', '([a-z]+:[a-z0-9-]+)'/g)].map((match) => match[1]!)
    expect(permanent.length).toBe(QUESTIONS.length)
    for (const key of permanent) expect(keys.has(key), key).toBe(true)
  })

  it('has unique, well-formed permanent keys', () => {
    const keys = QUESTIONS.map((q) => q.key)
    expect(new Set(keys).size).toBe(keys.length)
    for (const q of QUESTIONS) expect(q.key).toMatch(new RegExp(`^${q.topic}:[a-z0-9-]+$`))
  })

  it('has a big enough bank for fresh rounds in every lesson', () => {
    expect(TOPICS.map((t) => t.id)).toEqual(['money', 'towers', 'mosque', 'palace', 'center'])
    for (const topic of TOPICS) {
      const count = QUESTIONS.filter((q) => q.topic === topic.id).length
      expect(count, topic.id).toBeGreaterThanOrEqual(PRACTICE_SIZE + 4)
      expect(count, topic.id).toBeGreaterThanOrEqual(3 * TEST_PLAN[topic.id])
    }
  })

  it('gives every choice question one right answer among two to four distinct options', () => {
    for (const q of QUESTIONS.filter((entry) => entry.kind === 'pick')) {
      const ids = q.options.map((o) => o.id)
      expect(new Set(ids).size, q.key).toBe(ids.length)
      expect(ids, q.key).toContain(q.answer)
      expect(q.options.length, q.key).toBeGreaterThanOrEqual(2)
      expect(q.options.length, q.key).toBeLessThanOrEqual(4)
    }
  })

  it('never offers a right answer among the wrong ones of a drawn question', () => {
    for (const q of QUESTIONS.filter((entry) => entry.draw)) {
      const rightIds = new Set(q.draw!.right.map((o) => o.id))
      if (rightIds.size > 1) for (const option of q.draw!.wrong) expect(rightIds.has(option.id), `${q.key} ${option.id}`).toBe(false)
      expect(q.draw!.wrong.length, q.key).toBeGreaterThanOrEqual(q.draw!.count)
    }
  })

  it('asks choice questions only: no matching boards unless the school asks for them', () => {
    expect(QUESTIONS.filter((q) => q.kind === 'match')).toEqual([])
  })


  it('has adaptive difficulty in the Hub range with skill tags', () => {
    for (const q of QUESTIONS) {
      expect(q.difficulty).toBeGreaterThanOrEqual(1)
      expect(q.difficulty).toBeLessThanOrEqual(100)
      expect(q.skills[0], q.key).toBe(q.topic)
      expect(q.skills.length, q.key).toBeGreaterThan(1)
    }
  })
})

describe('the book «وطني ١»: «عملة وطني» pages 48–51 and «معالم وطني» pages 56–71', () => {
  it('follows the school card: the dinar lesson, then the unit\'s four landmarks in the book\'s order', () => {
    expect(TOPICS.map((t) => [t.title, t.page])).toEqual([
      ['عملة وطني', 'ص ٤٨ – ٥١'],
      ['أبراج الكويت', 'ص ٥٦ – ٥٩'],
      ['المسجد الكبير', 'ص ٦٠ – ٦٢'],
      ['القصر الأحمر', 'ص ٦٣ – ٦٦'],
      ['المركز العلمي', 'ص ٦٧ – ٧١'],
    ])
  })

  it('knows the money: the dinar is the country\'s, coins are فلس and notes are دينار', () => {
    const which = byKey('money:which').draw!
    for (const option of which.right) expect(option.art, option.id).toMatch(/^snap:kwd-/)
    for (const option of which.wrong) expect(option.art, option.id).not.toMatch(/^snap:kwd-/)
    expect(right(byKey('money:one-dinar')).art).toBe('snap:kwd-1')
    expect(right(byKey('money:half-dinar')).art).toBe('snap:kwd-half')
    expect(right(byKey('money:quarter-dinar')).art).toBe('snap:kwd-quarter')
    expect(right(byKey('money:official')).label).toBe('الدينار الكويتي')
    expect(right(byKey('money:coin-name')).label).toBe('فلس')
    expect(right(byKey('money:note-name')).label).toBe('دينار')
    expect(right(byKey('money:save-grows')).label).toBe('النبات')
    expect(byKey('money:say-coin-dinar').answer).toBe('no')
  })

  it('places each landmark where the book does', () => {
    expect(right(byKey('towers:where')).label).toBe('في مدينة الكويت')
    expect(right(byKey('mosque:city')).label).toBe('الكويت')
    expect(right(byKey('palace:where')).label).toBe('في مدينة الجهراء')
    expect(right(byKey('center:where')).label).toBe('في منطقة السالمية')
    for (const key of ['towers:where', 'palace:where', 'center:where']) expect(byKey(key).options).toHaveLength(3)
  })

  it('tells Kuwait Towers from the other Gulf towers', () => {
    expect(right(byKey('towers:landmark')).art).toBe('snap:towers-2')
    expect(right(byKey('towers:khalifa-country')).art).toBe('flag:ae')
    expect(right(byKey('towers:kingdom-country')).art).toBe('flag:sa')
    expect(right(byKey('towers:count')).label).toBe('٣')
    expect(byKey('towers:say-khalifa').answer).toBe('no')
  })

  it('knows the mosque, the red palace and the scientific centre', () => {
    expect(right(byKey('mosque:title')).label).toBe('المسجد الكبير')
    expect(right(byKey('palace:mud')).art).toBe('swatch:red')
    expect(right(byKey('palace:kind')).label).toBe('تاريخي')
    expect(right(byKey('palace:chant')).label).toBe('ننتصر')
    expect(right(byKey('center:sea-hall')).art).toBe('snap:aquarium-2')
    expect(right(byKey('center:screen-hall')).art).toBe('snap:imax-2')
    expect(right(byKey('center:robot-hall')).art).toBe('snap:discovery')
    expect(right(byKey('center:robot-light')).art).toBe('swatch:green')
    const cookies = byKey('palace:cookie').draw!
    expect(cookies.right.map((o) => o.id)).toEqual(['k-jahra', 'k-touch', 'k-mud'])
    expect(cookies.wrong.map((o) => o.id)).toEqual(['k-religious', 'k-salmiya', 'k-glass'])
  })

  it('judges behaviour as the book does, and offers one right and one wrong behaviour at a time', () => {
    for (const id of Object.keys(DEEDS) as DeedId[]) {
      const q = QUESTIONS.find((entry) => entry.key === `${DEEDS[id].topic}:deed-${id}`)
      if (q) expect(q.answer, id).toBe(DEEDS[id].good ? 'yes' : 'no')
    }
    expect(DEEDS.order.good && DEEDS['tissue-bin'].good && DEEDS['no-touch'].good && DEEDS.save.good).toBe(true)
    expect(DEEDS.damage.good || DEEDS['tissue-floor'].good || DEEDS.touch.good || DEEDS.tear.good).toBe(false)
    for (const key of ['money:keep-money', 'towers:medal', 'mosque:star', 'palace:visit']) {
      const q = byKey(key)
      expect(q.options, key).toHaveLength(2)
      for (const option of q.draw!.right) expect(DEEDS[option.id.slice(2) as DeedId].good, `${key} ${option.id}`).toBe(true)
      for (const option of q.draw!.wrong) expect(DEEDS[option.id.slice(2) as DeedId].good, `${key} ${option.id}`).toBe(false)
    }
  })

  it('has a photo file for every picture from the book, and no unused photo', () => {
    const used = new Set(QUESTIONS.flatMap((q) => [q.subject ?? '', ...q.options.map((o) => o.art), ...(q.draw ? [...q.draw.right, ...q.draw.wrong].map((o) => o.art) : [])]).filter((art) => art.startsWith('snap:')).map((art) => art.slice(5)))
    expect([...used].sort()).toEqual(Object.keys(SNAPS).sort())
    for (const id of Object.keys(SNAPS)) expect(fs.existsSync(`public/photos/${id}.jpg`), id).toBe(true)
    expect(fs.readdirSync('public/photos').sort()).toEqual(Object.keys(SNAPS).map((id) => `${id}.jpg`).sort())
  })
})

describe('made for a child of five or six', () => {
  const words = (text: string) => text.split(/\s+/).filter(Boolean).length

  it('asks short questions with short answers', () => {
    for (const q of QUESTIONS) {
      expect(words(q.prompt), q.key).toBeLessThanOrEqual(5)
      for (const option of q.options) expect(words(option.label), `${q.key} ${option.id}`).toBeLessThanOrEqual(4)
      if (q.subject?.startsWith('say:')) expect(words(q.subject.slice(4)), q.key).toBeLessThanOrEqual(7)
    }
  })

  it('never asks what is not («ليس») and leaves out abstract ideas', () => {
    const hard = /(?<![\u0600-\u06FF])(ليس|ليست|المجال|الحاكم|قيمة|رمز|استقلال|الاقتصادي|المحافل)(?![\u0600-\u06FF])/
    for (const q of QUESTIONS) {
      expect(q.prompt, q.key).not.toMatch(hard)
      for (const option of q.options) expect(option.label, q.key).not.toMatch(hard)
      expect(q.subject ?? '', q.key).not.toMatch(hard)
    }
  })

  it('keeps explanations to a short line or two', () => {
    for (const q of QUESTIONS) for (const way of q.explain) expect(words(way.text), q.key).toBeLessThanOrEqual(16)
  })
})

describe('screen text', () => {
  it('shows no diacritics', () => {
    for (const q of QUESTIONS) {
      expect(q.prompt, q.key).not.toMatch(DIACRITICS)
      for (const way of q.explain) expect(way.text, q.key).not.toMatch(DIACRITICS)
      for (const option of q.options) expect(option.label, q.key).not.toMatch(DIACRITICS)
    }
    for (const topic of TOPICS) expect(topic.title, topic.id).not.toMatch(DIACRITICS)
  })

  it('never glues «و» to a number, where «و١» would read as «وا»', () => {
    for (const q of QUESTIONS) for (const way of q.explain) expect(way.text, q.key).not.toMatch(/و[٠-٩]/)
  })

  it('speaks to every child the same way (no girl- or boy-only words)', () => {
    const words = ['أحسنتي', 'شطورة', 'بطلة', 'عليج', 'إنتي', 'أنتي', 'اختاري', 'شطور', 'بطل', 'عليك', 'اختار', 'اسمع', 'حاول', 'تبي', 'اختر', 'عد', 'عدي', 'حوط', 'حوطي', 'اكتب', 'اكتبي']
    const gendered = new RegExp(`(?<![\\u0600-\\u06FF])(${words.join('|')})(?![\\u0600-\\u06FF])`)
    // The shared phrases; the lines made for one child are in سعود's edition.
    for (const cue of sharedCues()) expect(cue.text, cue.id).not.toMatch(gendered)
    for (const q of QUESTIONS) expect(q.prompt, q.key).not.toMatch(gendered)
    for (const cheer of CHEERS) expect(cheer.text).not.toMatch(gendered)
  })
})

describe('narration', () => {
  const manifest = JSON.parse(fs.readFileSync('public/audio/manifest.json', 'utf8')) as {
    voices: Record<string, { name: string }>
    clips: Record<string, { text: string; hash: string }>
  }

  it('uses Maryam, the Kuwaiti voice, without diacritics, and Layla for the written words', () => {
    expect(Object.keys(manifest.voices)).toEqual(['ar', 'fs'])
    expect(manifest.voices.ar!.name).toBe('Maryam Essa - Kuwaiti Calm & Warm')
    expect(manifest.voices.fs!.name).toBe('Layla - Modern Arabic')
    const pinned = new Set(Object.values(SAUD_SAID))
    for (const cue of [...sharedCues(), ...saudCues()]) {
      expect(cue.voice, cue.id).toBe('ar')
      // Only a word whose reading had to be pinned carries its vowels.
      if (!pinned.has(cue.text)) expect(cue.text, cue.id).not.toMatch(DIACRITICS)
    }
    for (const cue of laylaCues()) expect(cue.voice, cue.id).toBe('fs')
  })

  it('has a recorded clip for every cue, and no unused clips', () => {
    const cues = audioCues()
    for (const cue of cues) {
      expect(manifest.clips[cue.id]?.text, cue.id).toBe(cue.text)
      expect(manifest.clips[cue.id]?.hash, cue.id).toMatch(/^[0-9a-f]{16}$/)
      expect(fs.existsSync(`public/audio/${cue.id}.mp3`), cue.id).toBe(true)
    }
    expect(Object.keys(manifest.clips).sort()).toEqual(cues.map((cue) => cue.id).sort())
  })

  it('records nothing new for the main edition: no spoken question, only the shared phrases', () => {
    for (const q of QUESTIONS) expect(q.ask, q.key).toEqual([])
    expect(sharedCues()).toHaveLength(21)
    expect(sharedCues().map((cue) => cue.text)).toEqual(Object.values(UI_CLIPS))
    // The generator records سعود's lines only: the shared phrases stay the math quiz's recordings.
    const generator = fs.readFileSync('scripts/generate-audio.py', 'utf8')
    expect(generator).toContain("OWN_PREFIXES = ('ar/ui/saud/', 'fs/s/')")
    expect(generator).toContain("cues = [cue for cue in cues if cue['id'].startswith(OWN_PREFIXES)]")
    expect(audioCues()).toHaveLength(21 + saudCues().length + laylaCues().length)
  })

  it('has a recording for every clip a round can play', () => {
    const recorded = new Set(audioCues().map((cue) => cue.id))
    for (const id of roundClips(QUESTIONS)) expect(recorded.has(id), id).toBe(true)
    expect(recorded.has(clip.ui('test-intro'))).toBe(true)
  })

  it('has many cheers and kind words', () => {
    expect(CHEERS.length).toBeGreaterThanOrEqual(10)
    expect(RETRIES.length).toBeGreaterThanOrEqual(5)
  })
})

describe('سعود’s edition', () => {
  const moments = Object.keys(SAUD_LINES) as Moment[]
  const own = moments.flatMap((moment) => SAUD_LINES[moment])

  it('is a Hub quiz of its own, on its own page, with the same lessons and questions', () => {
    expect(EDITIONS.saud).toEqual({ id: 'saud', quizId: 'social-grade1-saud', title: 'الاجتماعيات - سعود', path: 'saud/', narrated: true })
    expect(fs.readFileSync('saud/index.html', 'utf8')).toContain('<div id="root" data-edition="saud" data-app-root="../"></div>')
    expect(fs.readFileSync('index.html', 'utf8')).toContain('<div id="root"></div>')
    const seed = fs.readFileSync('integration/seed-social-grade1-saud.sql', 'utf8')
    const inserted = seed.split('insert into public.question_difficulty_profiles')[1]!.match(/'[a-z]+:[a-z0-9-]+'/g) ?? []
    expect(inserted.map((key) => key.slice(1, -1))).toEqual(QUESTIONS.map((q) => q.key))
    expect(seed).toContain("'social-grade1-saud',\n  'الاجتماعيات - سعود',\n  'https://ahmad9077.github.io/social-grade1-quiz/saud/'")
    expect(seed).not.toContain("('social-grade1',")
    expect(seed).not.toMatch(/insert into public\.(quiz_assignments|quiz_group)/)
  })

  it('speaks to a boy, with his name now and then, in lines of its own', () => {
    for (const moment of moments) expect(SAUD_LINES[moment].length, moment).toBeGreaterThanOrEqual(2)
    expect(SAUD_LINES.cheer.length).toBeGreaterThanOrEqual(12)
    expect(SAUD_LINES.retry.length).toBeGreaterThanOrEqual(6)
    for (const line of own) {
      expect(line, line).not.toMatch(DIACRITICS)
      // No sigh, no girl's forms, Kuwaiti words.
      expect(line, line).not.toMatch(/…|\.\.|أوه|آه|همم/)
      expect(line, line).not.toMatch(/عليج|شاطرة|بطلة|حبيبتي|اختاري|تبين|إنتي|نحوط|ذبيت|فديت|سيكل|الجاية/)
    }
    expect(new Set(own).size).toBe(own.length)
    // None of the shared phrases, and his name in a few lines only.
    const shared = new Set<string>(Object.values(UI_CLIPS))
    for (const line of own) expect(shared.has(line), line).toBe(false)
    const named = own.filter((line) => line.includes('سعود')).length
    expect(named).toBeGreaterThan(0)
    expect(SAUD_LINES.cheer.filter((line) => line.includes('سعود')).length / SAUD_LINES.cheer.length).toBeLessThan(0.25)
  })

  it('plays its own clips, and shows a kind word’s first part after a wrong choice', () => {
    for (const moment of moments) {
      const said = lines(moment, 'saud')
      expect(said.map((line) => line.clip), moment).toEqual(SAUD_LINES[moment].map((_, n) => `ar/ui/saud/${moment}-${n + 1}`))
    }
    expect(lines('retry', 'saud')[0]!.text).toBe('ولا يهمك يا بطل')
    expect(lines('cheer', 'saud')[0]!.text).toBe('صح عليك يا سعود!')
    const recorded = new Set(audioCues().map((cue) => cue.id))
    for (const id of roundClips(QUESTIONS, 'saud')) expect(recorded.has(id), id).toBe(true)
    expect(roundClips(QUESTIONS, 'saud')).toEqual(expect.arrayContaining(['ar/ui/saud/cheer-12', 'ar/ui/saud/retry-6', 'ar/ui/saud/done-great-2', 'ar/ui/saud/done-good-1']))
    // None of the shared cheers or kind words, which belong to the main edition.
    expect(roundClips(QUESTIONS, 'saud').some((id) => /^ar\/ui\/(cheer|retry|done)-/.test(id))).toBe(false)
  })

  it('says «ولد» as «وَلَدْ»: the line is given to Maryam with that word’s vowels, and shown without them', () => {
    expect(SAUD_SAID).toEqual({ 'ولد الكويت الشاطر!': 'وَلَدْ الكويت الشاطر!' })
    for (const [line, said] of Object.entries(SAUD_SAID)) {
      expect(own, line).toContain(line)
      expect(bare(said), line).toBe(line)
    }
    const n = SAUD_LINES.cheer.indexOf('ولد الكويت الشاطر!')
    expect(saudCues().find((cue) => cue.id === `ar/ui/saud/cheer-${n + 1}`)!.text).toBe('وَلَدْ الكويت الشاطر!')
    expect(lines('cheer', 'saud')[n]!.text).toBe('ولد الكويت الشاطر!')
  })

  it('leaves the main edition’s lines as they were', () => {
    expect(lines('cheer')).toBe(CHEERS)
    expect(lines('retry')).toBe(RETRIES)
    expect(lines('welcome')).toEqual([{ text: UI_CLIPS.welcome, clip: 'ar/ui/welcome' }])
    expect(lines('test-intro')).toEqual([{ text: UI_CLIPS['test-intro'], clip: 'ar/ui/test-intro' }])
    expect(roundClips(QUESTIONS).some((id) => id.includes('saud'))).toBe(false)
    expect(roundClips(QUESTIONS)).toEqual(expect.arrayContaining(['ar/ui/cheer-1', 'ar/ui/retry-5', 'ar/ui/done-great', 'ar/ui/done-good', 'ar/ui/review', 'ar/ui/match-wrong']))
  })
})

describe('reading the questions aloud', () => {
  // The same words: vowels and punctuation aside.
  const strip = (text: string) => text.replace(/[ً-ْٰ:،.؟!]/g, '').trim()
  const tiles = (q: Question) => [...q.options, ...(q.draw ? [...q.draw.right, ...q.draw.wrong] : [])]
  const written = new Set<string>()
  for (const q of QUESTIONS) {
    written.add(q.prompt)
    for (const art of [q.subject ?? '', ...tiles(q).map((option) => option.art)]) {
      const words = wordsOf(art)
      if (words) written.add(words)
    }
  }

  it('is on for سعود’s edition only', () => {
    expect(EDITIONS.saud.narrated).toBe(true)
    expect(EDITIONS.main.narrated).toBe(false)
  })

  it('has a reading for every question and every written answer, the same words with their vowels', () => {
    expect(Object.keys(VOICED).sort()).toEqual([...written].sort())
    const numbers: Record<string, string> = { '١': 'واحد', '٢': 'اثنان', '٣': 'ثلاثة', '٤': 'أربعة' }
    for (const [words, reading] of Object.entries(VOICED)) {
      // A balloon's number is read as its name.
      expect(strip(reading), words).toBe(numbers[words] ?? strip(words))
      // A sigh is never written into a line.
      expect(reading, words).not.toMatch(/…|\.\./)
    }
    // Sentences are vowelled, so Layla reads them in Standard Arabic; a line as plain as «هذا باب» needs none.
    const plain = QUESTIONS.filter((q) => !DIACRITICS.test(VOICED[q.prompt]!)).map((q) => q.prompt)
    expect(plain).toEqual(['هذا باب:'])
    expect(laylaCues().map((cue) => cue.id).sort()).toEqual([...written].map(readClip).sort())
    expect(new Set(laylaCues().map((cue) => cue.id)).size).toBe(written.size)
  })

  it('reads the words on a tile and stays silent for a picture', () => {
    expect(wordsOf('txt:الدينار')).toBe('الدينار')
    expect(wordsOf('tf:yes')).toBe('صح')
    expect(wordsOf('tf:no')).toBe('خطأ')
    expect(wordsOf('balloon:3')).toBe('٣')
    for (const picture of ['flag:sa', 'flag:kw', 'snap:khalifa']) expect(wordsOf(picture), picture).toBeNull()
    const deed = Object.keys(DEEDS)[0] as DeedId
    expect(wordsOf(`deed:${deed}`)).toBe(DEEDS[deed].name)
  })

  it('reads the question, what it asks about, then each written answer', () => {
    const recorded = new Set(Object.keys((JSON.parse(fs.readFileSync('public/audio/manifest.json', 'utf8')) as { clips: Record<string, unknown> }).clips))
    for (const q of QUESTIONS) {
      const spoken = narrate(dressQuestion(q, () => 0.4))
      expect(spoken.ask.length, q.key).toBeGreaterThanOrEqual(1)
      expect(spoken.ask, q.key).toContain(readClip(q.prompt))
      const about = q.subject ? wordsOf(q.subject) : null
      expect(spoken.ask, q.key).toHaveLength(about ? 2 : 1)
      // A line to complete comes after the line before it.
      if (about) expect(spoken.ask.indexOf(readClip(q.prompt)), q.key).toBe(q.prompt.startsWith('أكمل') ? 1 : 0)
      for (const option of spoken.options) {
        const words = wordsOf(option.art)
        expect(option.clip, `${q.key} ${option.id}`).toBe(words ? readClip(words) : undefined)
      }
      for (const id of roundClips([spoken], 'saud')) expect(recorded.has(id), `${q.key} ${id}`).toBe(true)
      // Nothing else of the question changes: the same key, answer and tiles.
      expect({ ...spoken, ask: [], options: spoken.options.map((option) => ({ ...option, clip: undefined })) }).toEqual({
        ...dressQuestion(q, () => 0.4),
        ask: [],
        options: dressQuestion(q, () => 0.4).options.map((option) => ({ ...option, clip: undefined })),
      })
    }
  })

  it('reads a flag question’s prompt only: the flags are pictures', () => {
    const spoken = narrate(byKey('towers:kingdom-country'))
    expect(spoken.ask).toEqual([readClip('في أي دولة برج المملكة؟')])
    expect(spoken.options.every((option) => option.clip === undefined)).toBe(true)
  })
})

describe('the flag of Saudi Arabia', () => {
  it('is the real flag’s artwork on its 3:2 cloth, not typed words', () => {
    const art = fs.readFileSync('src/art/Art.tsx', 'utf8')
    expect(art).toContain('viewBox={SAUDI_FLAG_BOX}')
    expect(art).not.toContain('flag-script')
    expect(art).not.toContain('لا إله إلا الله')
    const flag = fs.readFileSync('src/art/saudiFlag.ts', 'utf8')
    expect(flag).toContain("SAUDI_FLAG_BOX = '-128 0 768 512'")
    expect(flag.match(/\{ fill: '#(fff|165d31)', d: '[Mm]/g)).toHaveLength(15)
  })
})
