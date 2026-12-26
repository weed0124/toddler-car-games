import { useMemo, useState } from 'react'
import { buildPool } from './data/items.tsx'
import { MatchGame } from './games/MatchGame.tsx'
import { MemoryGame } from './games/MemoryGame.tsx'
import { PlateReader } from './games/PlateReader.tsx'
import { MATCH_GAMES } from './games/rounds.tsx'
import { say, stopSpeaking, unlockSound } from './lib/sound.ts'
import { loadSettings, saveSettings, type Settings as SettingsData } from './lib/store.ts'
import { Done } from './screens/Done.tsx'
import { Home } from './screens/Home.tsx'
import { Settings } from './screens/Settings.tsx'
import type { GameId } from './types.ts'

type Screen =
  | { name: 'home' }
  | { name: 'settings' }
  | { name: 'game'; id: GameId; run: number }
  | { name: 'done'; id: GameId; run: number }

const EMBLEM_NOTE = '예시 엠블럼입니다. 보호자 설정에서 실제 사진을 넣을 수 있어요.'

export default function App() {
  const [screen, setScreen] = useState<Screen>({ name: 'home' })
  const [settings, setSettings] = useState(loadSettings)

  const ctx = useMemo(
    () => ({
      level: settings.level,
      cars: buildPool('cars', settings),
      emblems: buildPool('emblems', settings),
    }),
    [settings],
  )

  function start(id: GameId, run = 0) {
    // 화면을 누른 순간에 소리를 한 번 내 두어야 이후 자동 안내가 나옴 (iPad)
    unlockSound()
    const intro =
      id === 'plate' ? '번호판을 눌러 보세요' : id === 'memory' ? '같은 그림 두 장을 찾아보세요' : MATCH_GAMES[id].intro
    if (intro) say(intro)
    setScreen({ name: 'game', id, run })
  }

  function goHome() {
    stopSpeaking()
    setScreen({ name: 'home' })
  }

  function finish(id: GameId, run: number) {
    say('참 잘했어요! 빵빵!')
    setScreen({ name: 'done', id, run })
  }

  function changeSettings(next: SettingsData) {
    setSettings(next)
    return saveSettings(next)
  }

  switch (screen.name) {
    case 'home':
      return <Home mode={settings.mode} onStart={start} onSettings={() => setScreen({ name: 'settings' })} />

    case 'settings':
      return <Settings settings={settings} onChange={changeSettings} onHome={goHome} />

    case 'done':
      return <Done onAgain={() => start(screen.id, screen.run + 1)} onHome={goHome} />

    case 'game': {
      const { id, run } = screen
      const onDone = () => finish(id, run)
      // key 에 run 을 넣어 "한 번 더"를 누르면 놀이가 처음 상태로 다시 시작됨
      const key = `${id}-${run}`
      if (id === 'plate') return <PlateReader key={key} onHome={goHome} />
      if (id === 'memory') {
        return <MemoryGame key={key} pool={ctx.cars} level={ctx.level} onHome={goHome} onDone={onDone} />
      }
      const usingPhotosOnly = ctx.emblems.every((e) => e.kind === 'photo')
      return (
        <MatchGame
          key={key}
          id={id}
          ctx={ctx}
          note={id === 'emblems' && !usingPhotosOnly ? EMBLEM_NOTE : undefined}
          onHome={goHome}
          onDone={onDone}
        />
      )
    }
  }
}
