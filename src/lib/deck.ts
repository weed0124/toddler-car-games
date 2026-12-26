import type { Item } from '../types.ts'
import { shuffle } from './random.ts'

// 정답 뽑기. 그림을 섞어 둔 묶음에서 하나씩 꺼내서,
// 묶음이 다 떨어질 때까지 같은 정답이 다시 나오지 않게 함 (아이가 답을 외우는 것 방지).
const decks = new Map<string, Item[]>()
const lastDrawn = new Map<string, string>()

export function drawFrom(key: string, pool: readonly Item[]): Item {
  const ids = new Set(pool.map((p) => p.id))
  let deck = (decks.get(key) ?? []).filter((d) => ids.has(d.id))
  if (deck.length === 0) {
    deck = shuffle(pool)
    // 묶음을 새로 섞었을 때 직전 정답이 바로 다시 나오지 않게 함
    if (deck.length > 1 && deck[deck.length - 1].id === lastDrawn.get(key)) deck.unshift(deck.pop()!)
  }
  const item = deck.pop()!
  decks.set(key, deck)
  lastDrawn.set(key, item.id)
  return item
}
