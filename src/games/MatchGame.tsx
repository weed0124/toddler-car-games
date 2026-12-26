import { useEffect, useRef, useState } from 'react'
import { ROUNDS, Stars, TopBar } from '../components/ui.tsx'
import { shuffle } from '../lib/random.ts'
import { cheer, say } from '../lib/sound.ts'
import type { MatchGameId } from '../types.ts'
import { MATCH_GAMES, type Option, type Round, type RoundContext } from './rounds.tsx'

type Props = { id: MatchGameId; ctx: RoundContext; note?: string; onHome: () => void; onDone: () => void }

/** 보기 위치를 매번 섞음 */
const prepare = (round: Round): Round => (round.keepOrder ? round : { ...round, options: shuffle(round.options) })

export function MatchGame({ id, ctx, note, onHome, onDone }: Props) {
  const def = MATCH_GAMES[id]
  const [solved, setSolved] = useState(0)
  const [round, setRound] = useState(() => prepare(def.makeRound(ctx)))
  const [okKey, setOkKey] = useState<string | null>(null)
  const [wrong, setWrong] = useState({ key: '', count: 0 })
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  useEffect(() => {
    if (round.speak) say(round.speak)
  }, [round])

  function choose(option: Option) {
    if (okKey) return // 정답을 맞힌 뒤 다음 문제로 넘어가는 동안에는 입력을 받지 않음
    if (!option.ok) {
      // 틀려도 감점 없이 살짝 흔들리기만 함
      setWrong((w) => ({ key: option.key, count: w.count + 1 }))
      say('다시 찾아볼까?')
      return
    }
    const next = solved + 1
    setOkKey(option.key)
    setSolved(next)
    cheer(option.name)
    timer.current = window.setTimeout(() => {
      if (next >= ROUNDS) return onDone()
      setOkKey(null)
      setRound(prepare(def.makeRound(ctx)))
    }, 1800)
  }

  // 문제 칸이 없는 놀이와 번호판 글자 줄은 가로 화면에서도 위아래로 배치
  const stacked = round.target === null || round.layout === 'strip'

  return (
    <section className="view">
      <TopBar title={def.title} onHome={onHome} action={<Stars count={solved} />} />
      <div className={stacked ? 'play stack' : 'play'}>
        <div className={round.target === null ? 'target labelonly' : 'target'}>
          <span className="lbl">{def.label}</span>
          {round.target !== null && <div className="tbox">{round.target}</div>}
        </div>
        <div className={`choices ${round.layout}`} data-n={round.options.length}>
          {round.options.map((o) => (
            <button
              // 같은 보기를 다시 틀리면 key 가 바뀌어 흔들림 효과가 다시 재생됨
              key={o.key + (wrong.key === o.key ? `-${wrong.count}` : '')}
              className={o.key === okKey ? 'opt ok' : wrong.key === o.key ? 'opt no' : 'opt'}
              aria-label={o.name || '보기'}
              onClick={() => choose(o)}
            >
              {o.node}
            </button>
          ))}
        </div>
      </div>
      {note && <p className="note">{note}</p>}
    </section>
  )
}
