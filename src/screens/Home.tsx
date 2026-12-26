import { useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Road } from '../components/ui.tsx'
import { ItemView } from '../components/ItemView.tsx'
import { EMBLEMS } from '../data/items.tsx'
import type { GameId, Mode } from '../types.ts'

// group: learn 은 한글, 숫자, 관찰력을 익히는 교육용. play 는 아이가 좋아하는 놀이용
type Tile = { id: GameId; group: Exclude<Mode, 'all'>; title: string; color: string; pic: ReactNode }

const TILES: Tile[] = [
  { id: 'plate', group: 'learn', title: '번호판 읽기', color: 'var(--num)', pic: <span className="miniplate">12가</span> },
  {
    id: 'plateFind', group: 'learn',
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
    id: 'plateSame', group: 'learn',
    title: '같은 번호판',
    color: 'var(--num)',
    pic: (
      <>
        <span className="miniplate tiny">12가</span>
        <span className="miniplate tiny">12가</span>
      </>
    ),
  },
  { id: 'cars', group: 'play', title: '같은 자동차', color: 'var(--go)', pic: '🚌' },
  { id: 'shadow', group: 'learn', title: '그림자 찾기', color: 'var(--go)', pic: <span className="shadow">🚒</span> },
  { id: 'odd', group: 'play', title: '다른 하나 찾기', color: 'var(--go)', pic: <span className="small">🚗🚗🚕</span> },
  {
    id: 'memory', group: 'play',
    title: '짝 맞추기',
    color: 'var(--lane)',
    pic: (
      <>
        <span className="minicard">?</span>
        <span className="minicard up">🚓</span>
      </>
    ),
  },
  { id: 'emblems', group: 'play', title: '같은 엠블럼', color: 'var(--stop)', pic: <ItemView item={EMBLEMS[0]} /> },
]

// 보호자 설정은 제목을 2.5초 동안 꾹 눌러야 열림. 화면에 버튼이나 안내를 두지 않아 아이가 실수로 들어가기 어려움
const HOLD_MS = 2500

type Props = { mode: Mode; onStart: (id: GameId) => void; onSettings: () => void }

export function Home({ mode, onStart, onSettings }: Props) {
  const [pressing, setPressing] = useState(false)
  const timer = useRef<number | undefined>(undefined)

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

  const tiles = TILES.filter((t) => mode === 'all' || t.group === mode)

  return (
    <section className="view home">
      <h1>
        <button
          className={pressing ? 'title pressing' : 'title'}
          style={{ '--hold': `${HOLD_MS}ms` } as CSSProperties}
          aria-label="빵빵 놀이터. 길게 누르면 보호자 설정"
          onPointerDown={holdStart}
          onPointerUp={holdEnd}
          onPointerLeave={holdEnd}
          onPointerCancel={holdEnd}
          // 키보드(Enter, Space)로는 바로 열림
          onClick={(e) => e.detail === 0 && onSettings()}
        >
          빵빵 놀이터
        </button>
      </h1>
      <div className="menu" data-n={tiles.length}>
        {tiles.map((t) => (
          <button key={t.id} style={{ borderTopColor: t.color }} onClick={() => onStart(t.id)}>
            <span className="pic">{t.pic}</span>
            <span className="t">{t.title}</span>
          </button>
        ))}
      </div>
      <Road>🚗</Road>
    </section>
  )
}
