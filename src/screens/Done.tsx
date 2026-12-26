import { useState } from 'react'
import { SpareTireCar } from '../components/SpareTireCar.tsx'
import { ROUNDS, Road, Stars } from '../components/ui.tsx'
import { shuffle } from '../lib/random.ts'

const COLORS = ['#ee5a4f', '#f2b705', '#22a867', '#1f6fd6', '#f28c28', '#8e5bd0']

/** 놀이를 끝냈을 때의 보상 화면. 뒤에 예비 바퀴를 단 자동차 세 대가 매번 다른 색으로 도로를 지나감 */
export function Done({ onAgain, onHome }: { onAgain: () => void; onHome: () => void }) {
  const [colors] = useState(() => shuffle(COLORS).slice(0, 3))
  return (
    <section className="view done">
      <div className="cheer" aria-hidden="true">
        🎉
      </div>
      <h2>참 잘했어요!</h2>
      <Stars count={ROUNDS} />
      <div className="row">
        <button className="next big" onClick={onAgain}>
          한 번 더
        </button>
        <button className="back big" onClick={onHome}>
          처음으로
        </button>
      </div>
      <Road parade>
        {colors.map((c) => (
          <SpareTireCar key={c} color={c} />
        ))}
      </Road>
    </section>
  )
}
