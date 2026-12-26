// 음성 안내와 효과음. 브라우저 내장 기능만 사용 (녹음 파일 없음).

function koreanVoice(): SpeechSynthesisVoice | undefined {
  return window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('ko'))
}

/** 한국어로 읽어 줌. 음성 기능이 없는 기기에서는 아무 일도 하지 않음 */
export function say(text: string) {
  try {
    const synth = window.speechSynthesis
    synth.cancel()
    const u = new SpeechSynthesisUtterance(text)
    u.lang = 'ko-KR'
    u.rate = 0.9
    const voice = koreanVoice()
    if (voice) u.voice = voice
    synth.speak(u)
  } catch {
    /* 음성 미지원 */
  }
}

export function stopSpeaking() {
  window.clearTimeout(nameTimer)
  try {
    window.speechSynthesis.cancel()
  } catch {
    /* 음성 미지원 */
  }
}

let ctx: AudioContext | undefined

// 실로폰 소리 한 음. 기본음에 높은 배음을 짧게 얹고, 치자마자 빠르게 잦아들게 해서 나무 건반 느낌을 냄
function xylophoneNote(audio: AudioContext, freq: number, at: number, length: number) {
  const partials = [
    { ratio: 1, gain: 0.32, decay: length },
    { ratio: 3, gain: 0.1, decay: length * 0.25 },
  ]
  for (const p of partials) {
    const osc = audio.createOscillator()
    const gain = audio.createGain()
    osc.type = 'sine'
    osc.frequency.value = freq * p.ratio
    osc.connect(gain)
    gain.connect(audio.destination)
    gain.gain.setValueAtTime(0.0001, at)
    gain.gain.exponentialRampToValueAtTime(p.gain, at + 0.005)
    gain.gain.exponentialRampToValueAtTime(0.0001, at + p.decay)
    osc.start(at)
    osc.stop(at + p.decay + 0.02)
  }
}

/** 정답 효과음: 실로폰으로 치는 "딩동댕" (도, 미, 솔) */
export function chime() {
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    const start = ctx.currentTime + 0.02
    xylophoneNote(ctx, 1046.5, start, 0.45)
    xylophoneNote(ctx, 1318.5, start + 0.17, 0.45)
    xylophoneNote(ctx, 1568, start + 0.34, 0.9)
  } catch {
    /* 오디오 미지원 */
  }
}

let nameTimer: number | undefined

/** 정답을 맞혔을 때: 실로폰 딩동댕을 치고, 이름이 있으면 이어서 읽어 줌 */
export function cheer(name: string) {
  chime()
  window.clearTimeout(nameTimer)
  if (name) nameTimer = window.setTimeout(() => say(name), 750)
}

/**
 * iPad(Safari)는 화면을 누른 순간에 시작한 소리만 허용함.
 * 놀이 버튼을 누를 때 한 번 호출해 두면 이후 자동 안내 음성과 효과음이 나옴.
 */
export function unlockSound() {
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    if (!window.speechSynthesis.speaking) window.speechSynthesis.speak(new SpeechSynthesisUtterance(' '))
  } catch {
    /* 미지원 */
  }
}
