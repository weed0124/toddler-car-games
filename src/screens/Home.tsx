import { useRef, useState, type ReactNode } from 'react'
import { Road } from '../components/ui.tsx'
import { ItemView } from '../components/ItemView.tsx'
import { EMBLEMS } from '../data/items.tsx'
import type { GameId } from '../types.ts'

type Tile = { id: GameId; title: string; color: string; pic: ReactNode }

const TILES: Tile[] = [
  { id: 'plate', title: '번호판 읽기', color: 'var(--num)', pic: <span className="miniplate">12가</span> },
  {
    id: 'plateFind',
    title: '글자 찾기',
    color: 'var(--num)',
    pic: (
      <>
        <span className="miniplate number">3</span>
        <span className="small">?</span>
      </>
    ),
  },
  {
    id: 'plateSame',
    title: '같은 번호판',
    color: 'var(--num)',
    pic: (
      <>
        <span className="miniplate tiny">12가</span>
        <span className="miniplate tiny">12가</span>
      </>
    ),
  },
  { id: 'cars', title: '같은 자동차', color: 'var(--go)', pic: '🚌' },
  { id: 'shadow', title: '그림자 찾기', color: 'var(--go)', pic: <span className="shadow">🚒</span> },
  { id: 'odd', title: '다른 하나 찾기', color: 'var(--go)', pic: <span className="small">🚗🚗🚕</span> },
  {
    id: 'memory',
    title: '짝 맞추기',
    color: 'var(--lane)',
    pic: (
      <>
        <span className="minicard">?</span>
        <span className="minicard up">🚓</span>
      </>
    ),
  },
  { id: 'emblems', title: '같은 엠블럼', color: 'var(--stop)', pic: <ItemView item={EMBLEMS[0]} /> },
]

const HOLD_MS = 1000

type Props = { onStart: (id: GameId) => void; onSettings: () => void }

export function Home({ onStart, onSettings }: Props) {
  const [pressing, setPressing] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  // 보호자 설정은 1초 동안 꾹 눌러야 열림 (아이가 실수로 들어가는 것 방지)
  function holdStart() {
    setPressing(true)
    timer.current = window.setTimeout(() => {
      setPressing(false)
      onSettings()
    }, HOLD_MS)
  }
  function holdEnd() {
    setPressing(false)
    window.clearTimeout(timer.current)
  }

  return (
    <section className="view home">
      <h1>빵빵 놀이터</h1>
      <div className="menu">
        {TILES.map((t) => (
          <button key={t.id} style={{ borderTopColor: t.color }} onClick={() => onStart(t.id)}>
            <span className="pic">{t.pic}</span>
            <span className="t">{t.title}</span>
          </button>
        ))}
      </div>
      <button
        className={pressing ? 'hold pressing' : 'hold'}
        onPointerDown={holdStart}
        onPointerUp={holdEnd}
        onPointerLeave={holdEnd}
        onPointerCancel={holdEnd}
        // 키보드(Enter, Space)로는 바로 열림
        onClick={(e) => e.detail === 0 && onSettings()}
      >
        보호자 설정 (1초 동안 꾹 누르기)
      </button>
      <Road>🚗</Road>
    </section>
  )
}
