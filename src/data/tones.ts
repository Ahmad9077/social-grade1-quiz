import type { TopicId } from './catalog'

export type ToneId = TopicId | 'test'

// Each lesson keeps one colour everywhere it appears. «عملة وطني» keeps unit 2's orange banner;
// unit 3's lessons take the colour of their landmark: the towers' sea blue, the mosque's gold dome,
// the palace's red mud and the aquarium's purple-blue. The mock test takes the flag's green.
export const TONES: Record<ToneId, { tone: string; tint: string; deep: string }> = {
  money: { tone: '#e8871e', tint: '#fdecd6', deep: '#9c5509' },
  towers: { tone: '#1c8fc2', tint: '#daf1fb', deep: '#11638a' },
  mosque: { tone: '#b8892a', tint: '#f7edd4', deep: '#7a5a14' },
  palace: { tone: '#c0492b', tint: '#f9e0d8', deep: '#86301a' },
  center: { tone: '#6a55c9', tint: '#e8e3fa', deep: '#46368f' },
  test: { tone: '#007a3d', tint: '#d9f0e3', deep: '#005229' },
}

export function toneStyle(id: ToneId): Record<string, string> {
  const { tone, tint, deep } = TONES[id]
  return { '--tone': tone, '--tint': tint, '--deep': deep }
}
