import type { ReactNode } from 'react'
import type { Item, ItemGroup } from '../types.ts'
import type { Settings } from '../lib/store.ts'
import { BUNDLED_PHOTOS } from './photos.ts'

// 기본 그림. 사진을 넣기 전에도 놀이할 수 있게 하는 용도.

const vehicle = (name: string, emoji: string): Item => ({ id: `v-${name}`, name, kind: 'emoji', emoji })

export const VEHICLES: Item[] = [
  vehicle('승용차', '🚗'),
  vehicle('버스', '🚌'),
  vehicle('소방차', '🚒'),
  vehicle('경찰차', '🚓'),
  vehicle('구급차', '🚑'),
  vehicle('택시', '🚕'),
  vehicle('트럭', '🚚'),
  vehicle('트랙터', '🚜'),
  vehicle('파란 자동차', '🚙'),
  vehicle('경주차', '🏎️'),
  vehicle('승합차', '🚐'),
  vehicle('큰 트럭', '🚛'),
  vehicle('오토바이', '🏍️'),
  vehicle('스쿠터', '🛵'),
]

// 예시 엠블럼의 도형. 실제 브랜드 로고가 아니라 직접 만든 도형임.
export const SHAPES: Record<string, ReactNode> = {
  star: <polygon points="50,22 57,41 78,42 61,55 67,75 50,63 33,75 39,55 22,42 43,41" />,
  gem: <polygon points="50,22 74,50 50,78 26,50" />,
  hill: <polygon points="50,25 78,72 22,72" />,
  heart: <path d="M50 76C20 54 26 28 42 28c5 0 8 4 8 8 0-4 3-8 8-8 16 0 22 26-8 48Z" />,
  moon: <path d="M62 24A28 28 0 1 0 62 76 22 22 0 1 1 62 24Z" />,
  bolt: <polygon points="56,20 32,54 48,54 42,80 68,44 52,44" />,
  plus: <polygon points="42,24 58,24 58,42 76,42 76,58 58,58 58,76 42,76 42,58 24,58 24,42 42,42" />,
  ring: <circle cx="50" cy="50" r="18" fill="none" stroke="#fff" strokeWidth="10" />,
  square: <rect x="31" y="31" width="38" height="38" rx="4" />,
  arrow: <polygon points="50,22 76,52 60,52 60,78 40,78 40,52 24,52" />,
}

const emblem = (name: string, color: string, shape: string): Item => ({
  id: `e-${shape}-${color}`,
  name,
  kind: 'badge',
  color,
  shape,
})

// 모양은 같고 색만 다른 것(별, 하트)을 넣어 조금 더 헷갈리게 함
export const EMBLEMS: Item[] = [
  emblem('파란 별', '#1F6FD6', 'star'),
  emblem('빨간 별', '#EE5A4F', 'star'),
  emblem('보석', '#C0392B', 'gem'),
  emblem('산', '#22A867', 'hill'),
  emblem('분홍 하트', '#E0559B', 'heart'),
  emblem('초록 하트', '#22A867', 'heart'),
  emblem('달', '#5B4BC4', 'moon'),
  emblem('번개', '#F29F05', 'bolt'),
  emblem('더하기', '#2B3345', 'plus'),
  emblem('동그라미', '#0E9AA7', 'ring'),
  emblem('네모', '#8A5A2B', 'square'),
  emblem('화살표', '#6B7280', 'arrow'),
]

const DEFAULTS: Record<ItemGroup, Item[]> = { cars: VEHICLES, emblems: EMBLEMS }

/**
 * 놀이에 쓸 그림 묶음.
 * 사진은 두 종류: 프로젝트에 포함된 사진(모든 기기 공통)과 보호자 설정에서 넣은 사진(그 기기만).
 * 사진이 보기 개수 이상이면 사진만 쓰고, 모자라면 기본 그림을 섞어서 씀.
 */
export function buildPool(group: ItemGroup, settings: Settings): Item[] {
  const local: Item[] = settings[group].map((p) => ({ id: `local-${p.id}`, name: '', kind: 'photo', src: p.src }))
  const photos = [...BUNDLED_PHOTOS[group], ...local]
  return photos.length >= settings.level ? photos : [...photos, ...DEFAULTS[group]]
}
