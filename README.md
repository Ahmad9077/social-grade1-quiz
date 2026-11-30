# الاجتماعيات - الأول الابتدائي

A test-only practice site (no learn cards) for the second Grade 1 social studies test. The school's card
(مدرسة مشرف الابتدائية، «محتوى الامتحان الثاني نهاية الأسابيع المتبقية»): unit 2, lesson 4 «عملة وطني» (pages 48–51)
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

Audio: nothing new was recorded (the user asked not to spend ElevenLabs credits on this quiz). Questions are read on
screen; the cheers, kind words, test intro and results are Maryam's clips copied from the math quiz with the same text
and hash.

## Status
Published 30 November 2026 at https://haya-nt3lm.com/social-grade1-quiz/ (Hub migration 034); it replaced the first test (the Amir, my home, the flag). Not assigned to any account by Claude.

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
