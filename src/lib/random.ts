export const rnd = (n: number) => Math.floor(Math.random() * n)

export const pick = <T,>(list: readonly T[]): T => list[rnd(list.length)]

export function shuffle<T>(list: readonly T[]): T[] {
  const a = list.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = rnd(i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
