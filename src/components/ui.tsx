import type { ReactNode } from 'react'

export const ROUNDS = 5

export function TopBar({ title, onHome, action }: { title: string; onHome: () => void; action?: ReactNode }) {
  return (
    <div className="top">
      <button className="back" onClick={onHome}>
        처음으로
      </button>
      <h2>{title}</h2>
      {action}
    </div>
  )
}

export function Stars({ count }: { count: number }) {
  return (
    <div className="stars" aria-label={`${ROUNDS}개 중 ${count}개 맞힘`}>
      {Array.from({ length: ROUNDS }, (_, i) => (
        <span key={i} className={i < count ? 'got' : undefined} />
      ))}
    </div>
  )
}

/** 화면 아래 도로. children 으로 넘긴 자동차가 왼쪽에서 오른쪽으로 지나감 */
export function Road({ children, parade }: { children: ReactNode; parade?: boolean }) {
  return (
    <div className={parade ? 'road parade' : 'road'} aria-hidden="true">
      <span>{children}</span>
    </div>
  )
}
