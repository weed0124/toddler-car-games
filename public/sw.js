// 오프라인 지원용 서비스 워커.
// 화면(HTML)은 네트워크 우선, 그 외 같은 출처의 파일(JS, CSS, 글꼴, 그림)은 캐시 우선.
const CACHE = 'toddler-car-games-v1'

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return

  const store = (res) => {
    if (res.ok) {
      const copy = res.clone()
      caches.open(CACHE).then((c) => c.put(req, copy))
    }
    return res
  }

  if (req.mode === 'navigate') {
    event.respondWith(fetch(req).then(store).catch(() => caches.match(req).then((hit) => hit || caches.match('./'))))
    return
  }
  event.respondWith(caches.match(req).then((hit) => hit || fetch(req).then(store)))
})
