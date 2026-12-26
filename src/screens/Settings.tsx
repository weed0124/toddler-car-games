import { useState, type ChangeEvent } from 'react'
import { TopBar } from '../components/ui.tsx'
import { BUNDLED_PHOTOS } from '../data/photos.ts'
import { newPhotoId, shrinkPhoto, type Settings as SettingsData } from '../lib/store.ts'
import { LEVELS, MODES, type ItemGroup } from '../types.ts'

type Props = {
  settings: SettingsData
  /** 저장에 성공하면 true */
  onChange: (next: SettingsData) => boolean
  onHome: () => void
}

const GROUPS: { group: ItemGroup; title: string }[] = [
  { group: 'cars', title: '자동차 사진' },
  { group: 'emblems', title: '엠블럼 사진' },
]

export function Settings({ settings, onChange, onHome }: Props) {
  const [message, setMessage] = useState('')

  function apply(next: SettingsData, extra = '') {
    const saved = onChange(next)
    setMessage(
      saved ? extra : '이 기기에 저장하지 못했습니다. 화면을 닫으면 사진이 사라질 수 있습니다. 사진 수를 줄여 보세요.',
    )
  }

  async function addPhotos(group: ItemGroup, e: ChangeEvent<HTMLInputElement>) {
    const input = e.target
    const added = []
    let failed = 0
    for (const file of Array.from(input.files ?? [])) {
      try {
        added.push({ id: newPhotoId(), src: await shrinkPhoto(file) })
      } catch {
        failed++
      }
    }
    input.value = ''
    apply(
      { ...settings, [group]: [...settings[group], ...added] },
      failed ? `사진 ${failed}장은 읽지 못했습니다. JPG나 PNG 사진으로 다시 넣어 보세요.` : '',
    )
  }

  function info(group: ItemGroup) {
    const count = settings[group].length + BUNDLED_PHOTOS[group].length
    if (count === 0) return '아직 넣은 사진이 없어서 기본 그림으로 놀이합니다.'
    if (count >= settings.level) return `사진 ${count}장. 사진만으로 놀이합니다.`
    return `사진 ${count}장. ${settings.level}장 이상이면 사진만으로 놀이하고, 그 전에는 기본 그림과 섞여 나옵니다.`
  }

  return (
    <section className="view settings">
      <TopBar title="보호자 설정" onHome={onHome} />
      <div className="box">
        <h3>첫 화면에 보여 줄 놀이</h3>
        <div className="levels">
          {MODES.map((m) => (
            <button key={m.id} aria-pressed={settings.mode === m.id} onClick={() => apply({ ...settings, mode: m.id })}>
              {m.label}
            </button>
          ))}
        </div>
        <p>교육용: 번호판 읽기, 글자 찾기, 같은 번호판, 그림자 찾기</p>
        <p>놀이용: 같은 자동차, 다른 하나 찾기, 짝 맞추기, 같은 엠블럼</p>
        <p>이 화면은 첫 화면의 "빵빵 놀이터" 제목을 2.5초 동안 꾹 누르면 열립니다.</p>
      </div>
      <div className="box">
        <h3>난이도 (보기 개수)</h3>
        <div className="levels">
          {LEVELS.map((n) => (
            <button key={n} aria-pressed={settings.level === n} onClick={() => apply({ ...settings, level: n })}>
              {n}개
            </button>
          ))}
        </div>
        <p>
          모든 놀이에 적용됩니다. 짝 맞추기는 순서대로 3, 4, 6, 8쌍입니다. 같은 번호판 찾기는 6개부터 한 글자만 다른
          번호판이 보기로 나옵니다.
        </p>
        <p>
          문제와 보기, 보기 위치는 매번 무작위로 바뀝니다. 한 번 나온 정답은 나머지 그림이 모두 나올 때까지 다시 나오지
          않습니다.
        </p>
      </div>
      {GROUPS.map(({ group, title }) => (
        <div className="box" key={group}>
          <h3>{title}</h3>
          <label className="addbtn">
            사진 추가
            <input type="file" accept="image/*" multiple onChange={(e) => void addPhotos(group, e)} />
          </label>
          <div className="thumbs">
            {settings[group].map((p) => (
              <div key={p.id}>
                <img src={p.src} alt="" />
                <button
                  aria-label="사진 삭제"
                  onClick={() => apply({ ...settings, [group]: settings[group].filter((q) => q.id !== p.id) })}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
          <p>{info(group)}</p>
          {BUNDLED_PHOTOS[group].length > 0 && (
            <p>이 중 {BUNDLED_PHOTOS[group].length}장은 앱에 포함된 사진이라 모든 기기에 똑같이 나옵니다.</p>
          )}
        </div>
      ))}
      {message && (
        <p className="warn" role="status">
          {message}
        </p>
      )}
      <p className="fine">
        여기서 넣은 사진은 이 기기의 이 브라우저에만 저장되고, 브라우저의 사이트 데이터를 지우면 함께 지워집니다. 모든
        기기에서 계속 쓸 사진은 프로젝트의 사진 폴더에 넣어 배포하세요. 그림자 찾기는 기본 그림으로만 진행합니다.
      </p>
    </section>
  )
}
