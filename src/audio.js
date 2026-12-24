// Musik & efek dibuat dengan WebAudio, tanpa file aset. Melodi: Silent Night (domain publik).
let ctx, timer, i = 0
const notes = [392,440,392,330,0,392,440,392,330,0,587,587,494,0,523,523,392,0]
function tone(f, dur, vol, type = 'sine') {
  ctx ||= new (window.AudioContext || window.webkitAudioContext)()
  ctx.resume()
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime
  o.type = type; o.frequency.value = f
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur)
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dur)
}
export function music(on) {
  clearInterval(timer)
  if (on) timer = setInterval(() => { const f = notes[i++ % notes.length]; if (f) tone(f, 1.2, 0.07) }, 620)
}
export const sfx = (on, f = 880) => on && tone(f, 0.25, 0.12, 'triangle')
