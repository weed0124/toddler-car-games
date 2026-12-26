import { SHAPES } from '../data/items.tsx'
import type { Item } from '../types.ts'

/** 그림 하나를 종류(이모지, 도형 엠블럼, 사진)에 맞게 그림 */
export function ItemView({ item }: { item: Item }) {
  switch (item.kind) {
    case 'emoji':
      return <span className="emo">{item.emoji}</span>
    case 'photo':
      return <img className="ph" src={item.src} alt="" draggable={false} />
    case 'badge':
      return (
        <svg className="badge" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="47" fill="#C9D1DC" stroke="#8B96A8" strokeWidth="3" />
          <circle cx="50" cy="50" r="39" fill={item.color} />
          <g fill="#fff">{SHAPES[item.shape]}</g>
        </svg>
      )
  }
}
