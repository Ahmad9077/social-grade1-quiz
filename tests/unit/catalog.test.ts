import fs from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  CHEERS,
  DEEDS,
  QUESTIONS,
  QUIZ_ID,
  RETRIES,
  SNAPS,
  TOPICS,
  audioCues,
  clip,
  roundClips,
  type DeedId,
  type Question,
} from '../../src/data/catalog'
import { PRACTICE_SIZE, TEST_PLAN } from '../../src/domain/round'

const DIACRITICS = /[ً-ْٰ]/
const byKey = (key: string) => QUESTIONS.find((q) => q.key === key)!
const right = (q: Question) => q.options.find((o) => o.id === q.answer)!

describe('question bank', () => {
  it('uses the permanent quiz id', () => {
    expect(QUIZ_ID).toBe('social-grade1')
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
    for (const cue of audioCues()) expect(cue.text, cue.id).not.toMatch(gendered)
    for (const q of QUESTIONS) expect(q.prompt, q.key).not.toMatch(gendered)
    for (const cheer of CHEERS) expect(cheer.text).not.toMatch(gendered)
  })
})

describe('narration', () => {
  const manifest = JSON.parse(fs.readFileSync('public/audio/manifest.json', 'utf8')) as {
    voices: Record<string, { name: string }>
    clips: Record<string, { text: string; hash: string }>
  }

  it('uses Maryam, the Kuwaiti voice, without diacritics', () => {
    expect(Object.keys(manifest.voices)).toEqual(['ar'])
    expect(manifest.voices.ar!.name).toBe('Maryam Essa - Kuwaiti Calm & Warm')
    for (const cue of audioCues()) expect(cue.text, cue.id).not.toMatch(DIACRITICS)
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

  it('records nothing new: no spoken question, only the shared phrases', () => {
    for (const q of QUESTIONS) expect(q.ask, q.key).toEqual([])
    expect(audioCues()).toHaveLength(21)
    expect(fs.existsSync('scripts/generate-audio.py')).toBe(false)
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
