import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { wakeAudio } from './audio/context'
import { Narrator } from './audio/player'
import { NarratorContext } from './audio/NarratorContext'
import { setSfxEnabled } from './audio/sfx'
import { lines, narrate, type Moment, type Question, type TopicId } from './data/catalog'
import { APP_ROOT, EDITION, EDITION_ID } from './edition'
import { loadProgress, recordRound, saveProgress, type SavedProgress } from './domain/progress'
import { buildPractice, buildTest, starsFor } from './domain/round'
import type { BootstrapContext } from './hub/bootstrap'
import type { Attempt, HubBridge } from './hub/bridge'
import { Home } from './components/Home'
import { QuizScreen, type Round } from './components/QuizScreen'
import { ResultsScreen } from './components/ResultsScreen'
import { Splash } from './components/Splash'

type Screen =
  | { name: 'splash' }
  | { name: 'home' }
  | { name: 'quiz'; round: Round }
  | { name: 'results'; round: Round; attempts: Attempt[] }

const MUTE_KEY = 'social-grade1:muted'

/** One of this edition's lines for a moment, a different one from time to time. */
function sayOne(moment: Moment): string {
  const all = lines(moment, EDITION_ID)
  return all[Math.floor(Math.random() * all.length)]!.clip
}

/** In a narrated edition every question is read aloud with its written answers. */
function voiced(questions: Question[]): Question[] {
  return EDITION.narrated ? questions.map(narrate) : questions
}

function readMuted(): boolean {
  try {
    return window.localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

function screenKey(screen: Screen): string {
  if (screen.name === 'quiz' || screen.name === 'results') return `${screen.name}-${screen.round.id}`
  return screen.name
}

export default function App({ context, bridge }: { context: BootstrapContext; bridge: HubBridge }) {
  const narrator = useMemo(() => new Narrator(APP_ROOT ?? import.meta.env.BASE_URL), [])
  const [screen, setScreen] = useState<Screen>({ name: 'splash' })
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress())
  const [muted, setMuted] = useState(readMuted)
  const roundId = useRef(0)

  useEffect(() => {
    narrator.setMuted(muted)
    setSfxEnabled(!muted)
    try {
      window.localStorage.setItem(MUTE_KEY, muted ? '1' : '0')
    } catch {
      // Remembering the sound setting is optional.
    }
  }, [muted, narrator])

  useEffect(() => saveProgress(progress), [progress])

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [screen])

  // Any tap wakes audio that the browser paused (for example after switching apps).
  useEffect(() => {
    window.addEventListener('pointerdown', wakeAudio, { passive: true })
    return () => window.removeEventListener('pointerdown', wakeAudio)
  }, [])

  const start = useCallback(() => {
    wakeAudio()
    setScreen({ name: 'home' })
    void narrator.play([{ clip: sayOne('welcome') }])
    narrator.preload(lines('test-intro', EDITION_ID).map((line) => line.clip))
  }, [narrator])

  const startPractice = useCallback(
    (topic: TopicId) => {
      roundId.current += 1
      setScreen({
        name: 'quiz',
        round: { id: roundId.current, kind: 'practice', tone: topic, questions: voiced(buildPractice(topic, context.preferredKeys, progress.recent)) },
      })
    },
    [context.preferredKeys, progress.recent],
  )

  const startTest = useCallback(() => {
    roundId.current += 1
    setScreen({
      name: 'quiz',
      round: { id: roundId.current, kind: 'test', tone: 'test', questions: voiced(buildTest(context.preferredKeys, progress.recent)), intro: sayOne('test-intro') },
    })
  }, [context.preferredKeys, progress.recent])

  const finishRound = useCallback(
    (round: Round, attempts: Attempt[]) => {
      const score = attempts.filter((attempt) => attempt.correct).length
      const key = round.kind === 'test' ? 'test' : (round.tone as TopicId)
      setProgress((current) => recordRound(current, key, starsFor(score, attempts.length), attempts.map((a) => a.questionKey)))
      void bridge.reportRound(attempts, {
        kind: round.kind,
        topic: round.kind === 'practice' ? round.tone : undefined,
        difficulty: context.difficulty,
      })
      setScreen({ name: 'results', round, attempts })
    },
    [bridge, context.difficulty],
  )

  const goHome = useCallback(() => setScreen({ name: 'home' }), [])

  return (
    <NarratorContext.Provider value={narrator}>
      <div className="paper" aria-hidden="true">
        <div className="sadu-band" />
        {['⭐', '🌴', '⛵', '⭐', '🌴', '✨'].map((glyph, n) => (
          <span key={n} className={`float-glyph glyph-${n + 1}`}>
            {glyph}
          </span>
        ))}
      </div>
      <div key={screenKey(screen)} className="screen-frame">
        {screen.name === 'splash' ? <Splash onStart={start} /> : null}
        {screen.name === 'home' ? (
          <Home
            progress={progress}
            muted={muted}
            onToggleSound={() => setMuted((value) => !value)}
            onOpenTopic={startPractice}
            onStartTest={startTest}
          />
        ) : null}
        {screen.name === 'quiz' ? (
          <QuizScreen
            round={screen.round}
            intro={screen.round.intro}
            onExit={goHome}
            onFinish={(attempts) => finishRound(screen.round, attempts)}
          />
        ) : null}
        {screen.name === 'results' ? (
          <ResultsScreen
            round={screen.round}
            attempts={screen.attempts}
            onAgain={() => (screen.round.kind === 'test' ? startTest() : startPractice(screen.round.tone as TopicId))}
            onHome={goHome}
          />
        ) : null}
      </div>
    </NarratorContext.Provider>
  )
}
