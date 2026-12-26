import type { ItemGroup, Level, Mode } from '../types.ts'
import { LEVELS, MODES } from '../types.ts'

// 보호자 설정 저장. 이 기기의 브라우저(localStorage)에만 보관함.

export type Photo = { id: string; src: string }
export type Settings = { level: Level; mode: Mode } & Record<ItemGroup, Photo[]>

// 시제품과 같은 키를 써서, 이미 넣어 둔 사진이 있으면 그대로 불러옴
const KEY = 'bbang.v1'
const DEFAULTS: Settings = { level: 6, mode: 'all', cars: [], emblems: [] }

export function loadSettings(): Settings {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Settings> | null
    if (!saved) return DEFAULTS
    return {
      level: LEVELS.includes(saved.level as Level) ? (saved.level as Level) : DEFAULTS.level,
      mode: MODES.some((m) => m.id === saved.mode) ? (saved.mode as Mode) : DEFAULTS.mode,
      cars: Array.isArray(saved.cars) ? saved.cars : [],
      emblems: Array.isArray(saved.emblems) ? saved.emblems : [],
    }
  } catch {
    return DEFAULTS
  }
}

/** 저장에 성공하면 true. 저장 공간이 모자라면 false */
export function saveSettings(settings: Settings): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(settings))
    return true
  } catch {
    return false
  }
}

/** 사진을 긴 변 480px JPEG로 줄여서 저장 용량을 아낌 */
export function shrinkPhoto(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('read failed'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('decode failed'))
      img.onload = () => {
        const k = Math.min(1, 480 / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * k)
        canvas.height = Math.round(img.height * k)
        const g = canvas.getContext('2d')
        if (!g) return reject(new Error('no canvas'))
        g.fillStyle = '#fff'
        g.fillRect(0, 0, canvas.width, canvas.height)
        g.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.8))
      }
      img.src = reader.result as string
    }
    reader.readAsDataURL(file)
  })
}

export const newPhotoId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`
