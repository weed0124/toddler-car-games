import type { ReactNode } from 'react'
import { ItemView } from '../components/ItemView.tsx'
import { VEHICLES } from '../data/items.tsx'
import { drawFrom } from '../lib/deck.ts'
import { HANGUL_INDEX, charName, plateText, randomHangul, randomPlate, similarPlate } from '../lib/plate.ts'
import { rnd, shuffle } from '../lib/random.ts'
import type { Item, Level, MatchGameId } from '../types.ts'

// "문제 하나 보여 주고 보기 중에서 고르기" 형식의 놀이 정의.
// 놀이마다 다른 것은 문제를 만드는 makeRound 함수뿐이고, 화면과 진행은 MatchGame 이 공통으로 처리함.
// 새 놀이를 추가하려면 여기에 정의를 하나 더 넣고 types.ts 의 GameId 와 Home 의 타일만 추가하면 됨.

export type Option = { key: string; node: ReactNode; name: string; ok: boolean }

export type Round = {
  /** 위쪽 문제 칸에 보여 줄 것. null 이면 문제 칸에 안내 문구만 표시 */
  target: ReactNode | null
  options: Option[]
  /** grid: 그림 격자, list: 번호판처럼 가로로 긴 보기, strip: 번호판 글자 한 줄 */
  layout: 'grid' | 'list' | 'strip'
  /** true 면 보기 순서를 섞지 않음 */
  keepOrder?: boolean
  /** 문제가 나올 때 읽어 줄 말 */
  speak?: string
}

export type RoundContext = { level: Level; cars: Item[]; emblems: Item[] }

export type MatchDef = {
  title: string
  /** 놀이를 시작할 때 읽어 줄 말 */
  intro: string
  /** 문제 칸 안내 문구 */
  label: string
  makeRound: (ctx: RoundContext) => Round
}

/** 같은 그림 찾기: 정답 1개 + 나머지는 묶음에서 무작위로 고른 다른 그림 */
function sameRound(key: string, pool: Item[], level: Level, wrapTarget?: (node: ReactNode) => ReactNode): Round {
  const answer = drawFrom(key, pool)
  const count = Math.min(level, pool.length)
  const others = shuffle(pool.filter((p) => p.id !== answer.id)).slice(0, count - 1)
  const target = <ItemView item={answer} />
  return {
    target: wrapTarget ? wrapTarget(target) : target,
    layout: 'grid',
    options: [answer, ...others].map((it) => ({
      key: it.id,
      node: <ItemView item={it} />,
      name: it.name,
      ok: it.id === answer.id,
    })),
  }
}

const plateNode = (chars: string[]) => <span className="pl">{plateText(chars)}</span>

export const MATCH_GAMES: Record<MatchGameId, MatchDef> = {
  cars: {
    title: '같은 자동차 찾기',
    intro: '똑같은 자동차를 찾아보세요',
    label: '이거랑 똑같은 건?',
    makeRound: (ctx) => sameRound('cars', ctx.cars, ctx.level),
  },

  emblems: {
    title: '같은 엠블럼 찾기',
    intro: '똑같은 모양을 찾아보세요',
    label: '이거랑 똑같은 건?',
    makeRound: (ctx) => sameRound('emblems', ctx.emblems, ctx.level),
  },

  // 사진은 그림자로 만들면 네모로만 보여서 기본 그림만 사용
  shadow: {
    title: '그림자 찾기',
    intro: '누구 그림자일까요?',
    label: '누구 그림자일까?',
    makeRound: (ctx) => sameRound('shadow', VEHICLES, ctx.level, (node) => <span className="shadow">{node}</span>),
  },

  odd: {
    title: '다른 하나 찾기',
    intro: '하나만 달라요. 찾아보세요',
    label: '하나만 달라요. 어디 있을까?',
    makeRound(ctx) {
      const [common, odd] = shuffle(ctx.cars)
      const options: Option[] = [{ key: 'odd', node: <ItemView item={odd} />, name: odd.name, ok: true }]
      for (let i = 1; i < ctx.level; i++) {
        options.push({ key: `same-${i}`, node: <ItemView item={common} />, name: common.name, ok: false })
      }
      return { target: null, layout: 'grid', options }
    },
  },

  plateSame: {
    title: '같은 번호판 찾기',
    intro: '똑같은 번호판을 찾아보세요',
    label: '이거랑 똑같은 번호판은?',
    makeRound(ctx) {
      const count = ctx.level === 9 ? 8 : ctx.level
      const answer = randomPlate()
      const seen = new Set([plateText(answer)])
      const options: Option[] = [{ key: plateText(answer), node: plateNode(answer), name: '', ok: true }]
      while (options.length < count) {
        // 보기 6개부터는 정답과 한 글자만 다른 번호판을 보기로 냄
        const other = ctx.level >= 6 ? similarPlate(answer) : randomPlate()
        const text = plateText(other)
        if (seen.has(text)) continue
        seen.add(text)
        options.push({ key: text, node: plateNode(other), name: '', ok: false })
      }
      return { target: plateNode(answer), layout: 'list', options }
    },
  },

  plateFind: {
    title: '글자 찾기',
    intro: '',
    label: '이 글자를 찾아요',
    makeRound() {
      // 정답이 하나뿐이도록 숫자는 서로 다른 6개를 사용
      const digits = shuffle('0123456789'.split(''))
      const chars = [digits[0], digits[1], randomHangul(), digits[2], digits[3], digits[4], digits[5]]
      const answerIndex = rnd(chars.length)
      const isHangul = answerIndex === HANGUL_INDEX
      return {
        target: <span className={isHangul ? 'ch hangul' : 'ch number'}>{chars[answerIndex]}</span>,
        layout: 'strip',
        keepOrder: true,
        speak: `${charName(chars[answerIndex], answerIndex)}, 어디 있을까?`,
        options: chars.map((c, i) => ({
          key: `${i}-${c}`,
          node: <span className="ch">{c}</span>,
          name: charName(c, i),
          ok: i === answerIndex,
        })),
      }
    },
  },
}
