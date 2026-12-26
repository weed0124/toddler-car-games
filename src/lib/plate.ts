import { pick, rnd } from './random.ts'

// 번호판. 실제 자가용 번호판 형식(숫자 2자리 + 한글 + 숫자 4자리)을 따름.
// 한글은 실제 자가용 번호판에 쓰이는 글자이고 모두 받침이 없음.
export const HANGUL = '가나다라마거너더러머버서어저고노도로모보소오조구누두루무부수우주'.split('')
const NUMBER_NAMES = ['영', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구']

/** 번호판에서 한글이 들어가는 자리 */
export const HANGUL_INDEX = 2
export const PLATE_LENGTH = 7

export const randomDigit = () => String(rnd(10))
export const randomHangul = () => pick(HANGUL)

export function randomPlate(): string[] {
  return Array.from({ length: PLATE_LENGTH }, (_, i) => (i === HANGUL_INDEX ? randomHangul() : randomDigit()))
}

/** 화면 표시용: "12가 3456" */
export const plateText = (chars: readonly string[]) => `${chars.slice(0, 3).join('')} ${chars.slice(3).join('')}`

/** 소리로 읽을 이름: 숫자는 "삼", 한글은 글자 그대로 */
export const charName = (ch: string, index: number) => (index === HANGUL_INDEX ? ch : NUMBER_NAMES[Number(ch)])

/** 한 글자만 다른 번호판 (어려운 난이도의 헷갈리는 보기용) */
export function similarPlate(chars: readonly string[]): string[] {
  const copy = chars.slice()
  const i = rnd(PLATE_LENGTH)
  do {
    copy[i] = i === HANGUL_INDEX ? randomHangul() : randomDigit()
  } while (copy[i] === chars[i])
  return copy
}
