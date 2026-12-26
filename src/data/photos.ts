import type { Item, ItemGroup } from '../types.ts'

// 프로젝트에 포함된 사진. src/assets/photos 폴더에 파일을 넣으면 빌드할 때 자동으로 목록에 들어감.
// 배포본에 함께 들어가므로 모든 기기에서 똑같이 나오고, 브라우저 데이터를 지워도 사라지지 않음.

const files: Record<ItemGroup, Record<string, string>> = {
  cars: import.meta.glob('../assets/photos/cars/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
  emblems: import.meta.glob('../assets/photos/emblems/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
    eager: true,
    query: '?url',
    import: 'default',
  }),
}

/**
 * 파일 이름에서 읽어 줄 이름을 만듦.
 * "03_2021 지프 랭글러 언리미티드 (2).jpg" -> "2021 지프 랭글러 언리미티드"
 * 맨 앞의 "숫자_"(정렬용)와 맨 뒤의 "(숫자)"(같은 이름 구분용), 확장자만 뗌.
 * 연식이나 "F-150", "디펜더 110" 같은 모델명의 숫자는 그대로 둠.
 */
export function nameFromFile(path: string): string {
  const file = path.split('/').pop() ?? ''
  return file
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+_/, '')
    .replace(/\s*\(\d+\)$/, '')
    .normalize('NFC')
    .trim()
}

function toItems(group: ItemGroup): Item[] {
  return Object.entries(files[group])
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, src]) => ({ id: `file-${path}`, name: nameFromFile(path), kind: 'photo', src }))
}

export const BUNDLED_PHOTOS: Record<ItemGroup, Item[]> = { cars: toItems('cars'), emblems: toItems('emblems') }
