import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // 상대 경로로 빌드: 도메인 루트가 아닌 하위 경로(GitHub Pages 등)에 올려도 동작
  base: './',
  // host: true 로 같은 와이파이의 휴대폰, 태블릿에서 개발 서버 접속 가능
  server: { host: true },
  preview: { host: true },
})
