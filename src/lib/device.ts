// 휴대폰, 태블릿에서 아이가 쓸 때 필요한 기기 설정.

let wakeLock: WakeLockSentinel | null = null

async function keepScreenOn() {
  try {
    if (document.visibilityState === 'visible' && !wakeLock) {
      wakeLock = await navigator.wakeLock.request('screen')
      wakeLock.addEventListener('release', () => (wakeLock = null))
    }
  } catch {
    /* 화면 켜짐 유지 미지원 또는 거부 */
  }
}

export function setupDevice() {
  // 길게 눌렀을 때 뜨는 메뉴(이미지 저장 등) 막기
  document.addEventListener('contextmenu', (e) => e.preventDefault())
  // iPad 두 손가락 확대 막기 (Safari 전용 이벤트)
  document.addEventListener('gesturestart', (e) => e.preventDefault())

  // 놀이 중 화면이 꺼지지 않게 함. 첫 터치 이후와 앱으로 돌아왔을 때 다시 요청
  document.addEventListener('pointerdown', () => void keepScreenOn(), { once: true })
  document.addEventListener('visibilitychange', () => void keepScreenOn())

  // 오프라인에서도 열리도록 서비스 워커 등록 (배포본에서만)
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {})
    })
  }
}
