/** 놀이에 나오는 그림 하나. 기본 그림(이모지, 도형 엠블럼) 또는 사진 */
export type Item =
  | { id: string; name: string; kind: 'emoji'; emoji: string }
  | { id: string; name: string; kind: 'badge'; color: string; shape: string }
  | { id: string; name: string; kind: 'photo'; src: string }

export type ItemGroup = 'cars' | 'emblems'

/** 난이도. 한 문제에 나오는 보기 개수 */
export type Level = 3 | 4 | 6 | 9
export const LEVELS: Level[] = [3, 4, 6, 9]

/** 첫 화면에 보여 줄 놀이 묶음. learn: 교육용, play: 놀이용, all: 전체 */
export type Mode = 'all' | 'learn' | 'play'
export const MODES: { id: Mode; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'learn', label: '교육용' },
  { id: 'play', label: '놀이용' },
]

export type GameId = 'plate' | 'plateFind' | 'plateSame' | 'cars' | 'shadow' | 'odd' | 'memory' | 'emblems'
export type MatchGameId = Exclude<GameId, 'plate' | 'memory'>
