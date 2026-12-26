import { useState } from 'react'
import { TopBar } from '../components/ui.tsx'
import { HANGUL_INDEX, charName, randomPlate } from '../lib/plate.ts'
import { pick } from '../lib/random.ts'
import { say } from '../lib/sound.ts'

const CARS = ['🚗', '🚙', '🚕', '🚌', '🚚', '🚓']
const newCar = () => ({ chars: randomPlate(), emoji: pick(CARS) })

/** 번호판 읽기: 글자를 누르면 크게 보여 주고 소리로 읽어 줌. 정답이 없는 탐색 놀이 */
export function PlateReader({ onHome }: { onHome: () => void }) {
  const [car, setCar] = useState(newCar)
  const [active, setActive] = useState<number | null>(null)
  const [taps, setTaps] = useState(0)

  const isHangul = active === HANGUL_INDEX
  const kind = active === null ? '' : isHangul ? ' hangul' : ' number'

  function tap(index: number) {
    setActive(index)
    setTaps((t) => t + 1)
    say(charName(car.chars[index], index))
  }

  function next() {
    setCar(newCar())
    setActive(null)
  }

  return (
    <section className="view">
      <TopBar
        title="번호판 읽기"
        onHome={onHome}
        action={
          <button className="next" onClick={next}>
            다른 자동차
          </button>
        }
      />
      <div className="reader">
        {/* key 가 바뀔 때마다 커지는 효과가 다시 재생됨 */}
        <div className={`bigchar${kind}`} key={taps}>
          <b>{active === null ? '?' : car.chars[active]}</b>
          <i>{active === null ? '글자를 눌러요' : isHangul ? '한글' : '숫자'}</i>
        </div>
        <div className="platecol">
          <div className="carpic" aria-hidden="true">
            {car.emoji}
          </div>
          <div className="plate" aria-label="자동차 번호판">
            {car.chars.map((c, i) => (
              <button
                key={i}
                className={[i === HANGUL_INDEX ? 'h' : '', i === active ? 'lit' : ''].join(' ').trim() || undefined}
                aria-label={charName(c, i)}
                onClick={() => tap(i)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
