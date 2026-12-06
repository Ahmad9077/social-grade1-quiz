import { expect, test } from '@playwright/test'
import { QUESTIONS, readClip } from '../../src/data/catalog'
import { answer, noHorizontalScroll, start } from './helpers'

// سعود's edition: the same site on its own page, as a Hub quiz of its own, speaking to a boy.

test('سعود’s page has the same five lessons and mock test', async ({ page }) => {
  await start(page, '/saud/')
  await expect(page.locator('.topic-card')).toHaveCount(5)
  await expect(page.locator('.test-banner-sub')).toContainText('١٥')
  // The book's photos come from the site's shared folder.
  await page.locator('.topic-card[data-topic="towers"]').click()
  await expect(page.locator('section.question')).toHaveCount(1)
  const broken = await page.locator('img').evaluateAll((images) => images.filter((image) => (image as HTMLImageElement).complete && (image as HTMLImageElement).naturalWidth === 0).length)
  expect(broken).toBe(0)
  await noHorizontalScroll(page)
})

test('a round on his page cheers with his own lines and keeps its stars apart', async ({ page }) => {
  test.setTimeout(120_000)
  const audio: string[] = []
  page.on('request', (req) => {
    const { pathname } = new URL(req.url())
    if (pathname.endsWith('.mp3')) audio.push(pathname)
  })
  await start(page, '/saud/')
  await page.locator('.topic-card[data-topic="money"]').click()
  for (let n = 0; n < 8; n += 1) {
    await answer(page, n !== 2)
    if (n === 2) await expect(page.locator('.feedback-encourage')).not.toHaveText('')
    await page.locator('.next-button').click()
  }
  await expect(page.locator('.results-card')).toBeVisible()
  // Clips live once, at the site's root, and the cheers are his own.
  expect(audio.length).toBeGreaterThan(0)
  expect(audio.every((path) => path.startsWith('/audio/'))).toBe(true)
  expect(audio.some((path) => path.startsWith('/audio/ar/ui/saud/cheer-'))).toBe(true)
  expect(audio.some((path) => /^\/audio\/ar\/ui\/(cheer|retry)-/.test(path))).toBe(false)
  const stored = await page.evaluate(() => Object.keys(localStorage).filter((key) => key.includes(':progress:')))
  expect(stored).toEqual(['social-grade1-saud:progress:v1'])
})

test('the main page still plays the shared lines', async ({ page }) => {
  const audio: string[] = []
  page.on('request', (req) => {
    const { pathname } = new URL(req.url())
    if (pathname.endsWith('.mp3')) audio.push(pathname)
  })
  await start(page)
  await page.locator('.topic-card[data-topic="money"]').click()
  await answer(page, true)
  await expect.poll(() => audio.some((path) => path.startsWith('/audio/ar/ui/cheer-'))).toBe(true)
  expect(audio.some((path) => path.includes('/saud/'))).toBe(false)
})

test('his page reads every question aloud with its written answers', async ({ page }) => {
  const audio: string[] = []
  page.on('request', (req) => {
    const { pathname } = new URL(req.url())
    if (pathname.endsWith('.mp3')) audio.push(pathname)
  })
  await start(page, '/saud/')
  await page.locator('.topic-card[data-topic="money"]').click()
  const section = page.locator('section.question')
  await expect(section).toHaveCount(1)
  const key = await section.getAttribute('data-question-key')
  const question = QUESTIONS.find((q) => q.key === key)!
  // Layla's reading of the question is fetched, and the child can hear it again.
  await expect.poll(() => audio.includes(`/audio/${readClip(question.prompt)}.mp3`)).toBe(true)
  await expect(page.locator('.speaker-button')).toBeVisible()
  expect(audio.filter((path) => path.startsWith('/audio/fs/s/')).length).toBeGreaterThan(1)
  // Every clip asked for is on the site.
  const missing: string[] = []
  for (const path of new Set(audio)) {
    const response = await page.request.get(path)
    if (!response.ok() || !(response.headers()['content-type'] ?? '').includes('audio')) missing.push(path)
  }
  expect(missing).toEqual([])
})

test('the main page does not read the questions', async ({ page }) => {
  const audio: string[] = []
  page.on('request', (req) => {
    const { pathname } = new URL(req.url())
    if (pathname.endsWith('.mp3')) audio.push(pathname)
  })
  await start(page)
  await page.locator('.topic-card[data-topic="money"]').click()
  await answer(page, true)
  await expect.poll(() => audio.some((path) => path.startsWith('/audio/ar/ui/cheer-'))).toBe(true)
  expect(audio.some((path) => path.startsWith('/audio/fs/'))).toBe(false)
  await expect(page.locator('.speaker-button')).toHaveCount(0)
})

test('production build asks the Hub guard for سعود’s own quiz', async ({ page }) => {
  await page.route('https://ahmad9077.github.io/quizzes-hub/**', async (route) => {
    const url = route.request().url()
    if (url.includes('config.js')) return route.fulfill({ contentType: 'text/javascript', body: 'window.QUIZZES_HUB_CONFIG = {}' })
    if (url.includes('access-guard.js')) {
      return route.fulfill({
        contentType: 'text/javascript',
        body: `window.__guardQuizId = document.currentScript.dataset.quizId;
               window.QuizzesHubAccessReady = Promise.resolve({ ok: true, quizId: 'social-grade1-saud', difficulty: 'easy' });`,
      })
    }
    return route.fulfill({ contentType: 'text/javascript', body: '' })
  })
  await page.goto('http://127.0.0.1:4197/social-grade1-quiz/saud/')
  await expect(page.getByRole('button', { name: /هيا نبدأ/ })).toBeVisible()
  expect(await page.evaluate(() => (window as unknown as { __guardQuizId: string }).__guardQuizId)).toBe('social-grade1-saud')
  await expect(page.locator('.preview-badge')).toHaveCount(0)
})
