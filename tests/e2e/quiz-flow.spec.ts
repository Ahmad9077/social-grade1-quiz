import { expect, test } from '@playwright/test'
import { QUESTIONS, SNAPS } from '../../src/data/catalog'
import { PRACTICE_SIZE, TEST_SIZE } from '../../src/domain/round'
import { answer, noHorizontalScroll, start } from './helpers'

test('home lists the five lessons of the card in the book’s order, and the mock test, in Arabic RTL', async ({ page }) => {
  await start(page)
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl')
  await expect(page.locator('.topic-card')).toHaveCount(5)
  await expect(page.locator('.topic-card-title')).toHaveText(['عملة وطني', 'أبراج الكويت', 'المسجد الكبير', 'القصر الأحمر', 'المركز العلمي'])
  await expect(page.locator('.test-banner')).toBeVisible()
  await expect(page.locator('.preview-badge').first()).toBeVisible()
  await noHorizontalScroll(page)
})

test('a lesson starts its questions straight away, read on screen', async ({ page }) => {
  await start(page)
  await page.locator('.topic-card[data-topic="money"]').click()
  await expect(page.locator('section.question')).toBeVisible()
  await expect(page.locator('.learn-card, .mode-card')).toHaveCount(0)
  // Nothing new was recorded, so the question has no replay button.
  await expect(page.locator('.prompt-row button')).toHaveCount(0)
})

test('a full round of the Red Palace gives feedback, stars and a review of misses', async ({ page }) => {
  test.setTimeout(120_000)
  await start(page)
  await page.locator('.topic-card[data-topic="palace"]').click()
  for (let n = 0; n < PRACTICE_SIZE; n += 1) {
    const correct = n !== 2 && n !== 5
    const question = await answer(page, correct)
    await expect(page.locator(correct ? '.feedback-good' : '.feedback-miss')).toBeVisible()
    if (!correct && question.kind === 'pick') await expect(page.locator('.option.is-reveal')).toHaveCount(1)
    await noHorizontalScroll(page)
    await page.locator('.next-button').click()
  }
  await expect(page.locator('.results-card')).toBeVisible()
  await expect(page.locator('.results-number')).toHaveText('٦')
  await expect(page.locator('.review-item')).toHaveCount(2)
  await page.getByRole('button', { name: /الدروس/ }).click()
  await expect(page.locator('.topic-card[data-topic="palace"] .star-icon.is-filled')).toHaveCount(2)
})

test('«صح» comes before «خطأ», on the right where reading starts', async ({ page }) => {
  test.setTimeout(120_000)
  await start(page)
  let seen = 0
  for (let round = 0; round < 4 && seen === 0; round += 1) {
    await page.locator('.topic-card[data-topic="mosque"]').click()
    for (let n = 0; n < PRACTICE_SIZE; n += 1) {
      // Wait for the previous question to finish leaving.
      await expect(page.locator('section.question')).toHaveCount(1)
      const key = await page.locator('section.question').getAttribute('data-question-key')
      if (QUESTIONS.find((q) => q.key === key)?.fixedOrder) {
        const ids = await page.locator('section.question .option').evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-option')))
        expect(ids).toEqual(['yes', 'no'])
        const [yes, no] = await Promise.all([page.locator('.option[data-option="yes"]').boundingBox(), page.locator('.option[data-option="no"]').boundingBox()])
        expect(yes!.x).toBeGreaterThan(no!.x)
        seen += 1
      }
      await answer(page, true)
      await page.locator('.next-button').click()
    }
    await expect(page.locator('.results-card')).toBeVisible()
    await page.getByRole('button', { name: /الدروس/ }).click()
  }
  expect(seen).toBeGreaterThan(0)
})

test('the mock test mixes all five lessons', async ({ page }) => {
  test.setTimeout(120_000)
  await start(page)
  await page.locator('.test-banner').click()
  const topics = new Set<string>()
  for (let n = 0; n < TEST_SIZE; n += 1) {
    const question = await answer(page, true)
    topics.add(question.topic)
    await page.locator('.next-button').click()
  }
  expect(topics.size).toBe(5)
  await expect(page.locator('.results-number')).toHaveText('١٥')
})

test('the book’s photos load', async ({ page }) => {
  await start(page)
  await page.locator('.topic-card[data-topic="center"]').click()
  await expect(page.locator('.topic-card')).toHaveCount(0)
  const loaded = await page.evaluate(async (ids) => {
    const base = document.baseURI
    return Promise.all(ids.map(async (id) => (await fetch(new URL(`photos/${id}.jpg`, base))).status))
  }, Object.keys(SNAPS))
  expect(loaded).toEqual(Object.keys(SNAPS).map(() => 200))
})

test('a photo answer shows the picture, never its name', async ({ page }) => {
  test.setTimeout(120_000)
  await start(page)
  await page.locator('.topic-card[data-topic="center"]').click()
  let seen = 0
  for (let n = 0; n < PRACTICE_SIZE; n += 1) {
    await expect(page.locator('section.question')).toHaveCount(1)
    const snaps = page.locator('section.question .option .art-snap img')
    if ((await snaps.count()) > 0) {
      await expect(page.locator('section.question .option .card-name')).toHaveCount(0)
      await expect
        .poll(() => snaps.evaluateAll((nodes) => nodes.every((node) => (node as HTMLImageElement).complete && (node as HTMLImageElement).naturalWidth > 100)))
        .toBe(true)
      seen += 1
    }
    await answer(page, true)
    await page.locator('.next-button').click()
  }
  expect(seen).toBeGreaterThan(0)
})

test('every lesson fits the screen', async ({ page }) => {
  test.setTimeout(120_000)
  await start(page)
  for (const topic of ['money', 'towers', 'mosque', 'palace', 'center']) {
    await page.locator(`.topic-card[data-topic="${topic}"]`).click()
    for (let n = 0; n < 5; n += 1) {
      await answer(page, true)
      await noHorizontalScroll(page)
      await page.locator('.next-button').click()
    }
    await page.locator('.round-button').first().click()
    await page.getByRole('button', { name: 'خروج' }).last().click()
  }
})
