/**
 * 뒤에 예비 바퀴를 단 네모난 사륜구동차. 보상 화면에서 도로를 지나감.
 * 특정 차종을 따라 그린 것이 아니라 직접 만든 그림임. 오른쪽을 보고 달림.
 */
export function SpareTireCar({ color }: { color: string }) {
  return (
    <svg className="sparecar" viewBox="0 0 122 70" aria-hidden="true">
      {/* 뒤에 달린 예비 바퀴 */}
      <rect x="14" y="33" width="8" height="5" fill="#8b96a8" />
      <circle cx="11" cy="35" r="10" fill="#1c2230" stroke="#7a859a" strokeWidth="2" />
      <circle cx="11" cy="35" r="4.5" fill="#c9d1dc" />
      {/* 차체 */}
      <path d="M22 12h46l8 16h30a6 6 0 0 1 6 6v16H20V14a2 2 0 0 1 2-2Z" fill={color} />
      <rect x="20" y="9" width="50" height="5" rx="2.5" fill="#2b3345" />
      {/* 창문 */}
      <rect x="26" y="17" width="17" height="12" rx="2" fill="#eaf6ff" />
      <path d="M47 17h18l6 12H47Z" fill="#eaf6ff" />
      {/* 문 손잡이, 전조등, 범퍼 */}
      <rect x="36" y="33" width="7" height="2.5" rx="1" fill="#2b3345" opacity="0.5" />
      <rect x="57" y="33" width="7" height="2.5" rx="1" fill="#2b3345" opacity="0.5" />
      <rect x="106" y="33" width="6" height="6" rx="2" fill="#ffd23f" />
      <rect x="16" y="46" width="100" height="6" rx="3" fill="#8b96a8" />
      {/* 바퀴 */}
      {[38, 94].map((cx) => (
        <g key={cx} className="wheel">
          <circle cx={cx} cy="54" r="12" fill="#1c2230" stroke="#7a859a" strokeWidth="2" />
          <circle cx={cx} cy="54" r="6" fill="#c9d1dc" />
          <path d={`M${cx - 6} 54h12M${cx} 48v12`} stroke="#2b3345" strokeWidth="2" />
        </g>
      ))}
    </svg>
  )
}
