import { useEffect, useRef, useState } from 'react'
import { TopBar } from '../components/ui.tsx'
import { ItemView } from '../components/ItemView.tsx'
import { shuffle } from '../lib/random.ts'
import { cheer } from '../lib/sound.ts'
import type { Item, Level } from '../types.ts'

/** 난이도별 카드 쌍 수 */
const PAIRS: Record<Level, number> = { 3: 3, 4: 4, 6: 6, 9: 8 }

type Props = { pool: Item[]; level: Level; onHome: () => void; onDone: () => void }

/** 짝 맞추기: 카드를 두 장씩 뒤집어 같은 그림 찾기 */
export function MemoryGame({ pool, level, onHome, onDone }: Props) {
  const [cards] = useState(() => {
    const items = shuffle(pool).slice(0, PAIRS[level])
    return shuffle([...items, ...items])
  })
  const [open, setOpen] = useState<number[]>([])
  const [matched, setMatched] = useState<string[]>([])
  const locked = useRef(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  function flip(index: number) {
    const card = cards[index]
    if (locked.current || open.includes(index) || matched.includes(card.id)) return
    if (open.length === 0) return setOpen([index])

    const first = cards[open[0]]
    if (first.id === card.id) {
      const nextMatched = [...matched, card.id]
      setMatched(nextMatched)
      setOpen([])
      cheer(card.name)
      if (nextMatched.length === cards.length / 2) timer.current = window.setTimeout(onDone, 1700)
      return
    }
    // 짝이 아니면 잠깐 보여 준 뒤 다시 뒤집음
    setOpen([open[0], index])
    locked.current = true
    timer.current = window.setTimeout(() => {
      setOpen([])
      locked.current = false
    }, 1000)
  }

  return (
    <section className="view">
      <TopBar title="짝 맞추기" onHome={onHome} />
      <div className="cards" data-n={cards.length}>
        {cards.map((card, i) => {
          const done = matched.includes(card.id)
          const up = done || open.includes(i)
          return (
            <button key={i} className={done ? 'card up ok' : up ? 'card up' : 'card'} aria-label={up ? card.name || '사진' : '뒤집힌 카드'} onClick={() => flip(i)}>
              {up ? <ItemView item={card} /> : <span className="q">?</span>}
            </button>
          )
        })}
      </div>
      <p className="note">카드를 두 장씩 뒤집어서 같은 그림을 찾아요</p>
    </section>
  )
}
