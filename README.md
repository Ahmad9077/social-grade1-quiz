# الاجتماعيات - الأول الابتدائي

A test-only practice site (no learn cards) for the second Grade 1 social studies test. The school's card
(مدرسة ابتدائية، «محتوى الامتحان الثاني نهاية الأسابيع المتبقية»): unit 2, lesson 4 «عملة وطني» (pages 48–51)
and all of unit 3 «معالم وطني» (pages 56–71) of the Ministry book «وطني ١» (term 1, 2026/2027).

| Lesson | Pages | What the questions cover |
| --- | --- | --- |
| عملة وطني | 48–51 | the Kuwaiti dinar among Gulf notes, one/half/quarter dinar, coins are فلس and notes دينار, saving like a growing plant, buying with money, caring for it |
| أبراج الكويت | 56–59 | the three towers by the sea in Kuwait City, the missing spheres, Burj Khalifa (UAE) and the Kingdom Tower (Saudi Arabia), keeping order on the trip |
| المسجد الكبير | 60–62 | the biggest mosque, in Kuwait City; its library and activities (lectures, اليوم القرآني); quiet and clean in the mosque |
| القصر الأحمر | 63–66 | a historic landmark in Al Jahra, walls of red mud, the book's biscuits and chant, not touching the antiquities |
| المركز العلمي | 67–71 | in Salmiya; the aquarium, IMAX cinema and discovery hall; Ahmad's glowing robot; a sorting basket from a tissue box; valuing science and scientists |

Written for a child of five or six: short questions, pictures, no «ليس» and no abstract ideas. Choice questions only,
no matching boards (the user's rule unless the school's card asks for them). Mock test: 15 questions, 3 from each
lesson. 94 questions; many draw new answers every round, so attempts keep changing. The pictures of the notes, the coin,
the landmarks and the centre's halls are the book's own photos (`public/photos/`, cropped from its pages).

Audio: in the main edition nothing new was recorded (the user asked not to spend ElevenLabs credits on this quiz).
Questions are read on screen; the cheers, kind words, test intro and results are Maryam's clips copied from the math
quiz with the same text and hash. سعود's edition reads every question aloud (below).

The flag of Saudi Arabia is the real flag's artwork (`src/art/saudiFlag.ts`: the outlines of the flag-icons set, MIT,
the same file the world flags quiz shows, on its full 3:2 cloth), not typed words: the user asked for the real one on
6 December 2026. Both editions show it.

## سعود's edition (`saud/`)
A second copy of the site for the Hub group of سعود, built from the same bundle: its page
`saud/index.html` marks the root with `data-edition="saud"`, and `EDITIONS` in `src/data/catalog.ts` gives it a Hub
quiz of its own (`social-grade1-saud`: its own results, stars and assignments). His school's card (second test,
Wednesday 9 December 2026) lists the same lessons, so the questions and the mock test are the same.

- Maryam speaks to a boy there, with his name now and then: `SAUD_LINES` (greeting, test opening, round endings,
  twelve cheers, six kind words), recorded for this edition into `public/audio/ar/ui/saud/` by
  `python3 scripts/generate-audio.py`, which records nothing else. Check new takes with
  `python3 scripts/check-audio.py <ids>` and `python3 scripts/check-breaths.py public/audio ar/ui/saud`.
  A word she reads another way gets its vowels in `SAUD_SAID` (the screen still shows the plain line): «ولد» is said
  «وَلَدْ», the user's correction of 6 December 2026.
- Every question is read aloud there with its written answers (the user's request, 6 December 2026): `narrated: true`
  on the edition makes `narrate()` give each question Layla's clips (Modern Standard Arabic, with vowels, a little
  slow): the question, the sentence or behaviour it asks about, then each written answer while its tile lights up.
  Pictures (photos, flags, plain drawings) are not read. The texts with their vowels are in `src/data/voiced.ts`
  (one entry for every written text, checked by the unit tests); the clips are `public/audio/fs/s/<hash of the
  text>.mp3`, recorded by the same script. Whisper mishears some single words on their own: check a short clip after
  a carrier sentence before recording it again.
- The main edition is unchanged: same quiz id, keys, and the shared phrases (the math quiz's recordings); its
  questions are not read aloud (`narrated: false`).
- Its Hub seed is `integration/seed-social-grade1-saud.sql`; it creates no assignments and joins no group.
- A preview page of it alone: `npm run build:preview && node scripts/make-artifact-page.mjs saud`.

## Status
Published 30 November 2026 at https://haya-nt3lm.com/social-grade1-quiz/ (Hub migration 034); it replaced the first test (the Amir, my home, the flag). Not assigned to any account by Claude.

سعود's edition: published 6 December 2026 at https://haya-nt3lm.com/social-grade1-quiz/saud/ (Hub quiz `social-grade1-saud`, migration 039), after the user approved its preview. Not put in his group or assigned to any account by Claude.

## Development
```bash
npm install
npm run dev            # preview mode at http://127.0.0.1:4195
npm run check          # lint, types, unit tests, seed check, preview build
npx playwright test    # iPhone/iPad WebKit + desktop Chromium flows and Hub contract
npm run build:hub      # production Hub build into dist-hub/ (base /social-grade1-quiz/)
```

- Content, book facts and permanent question keys: `src/data/catalog.ts`
- Hub seed: `npm run generate:hub-seed` → `integration/seed-social-grade1.sql`
