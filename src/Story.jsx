import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import SantaBody from './SantaBody'

export function Morning({ go }) {
  const [waking, setWaking] = useState(false)
  return <>
    <div className="window"><span>🌤️</span></div>
    <div className="bed">🛏️<span>🧸</span><span>🧦</span></div>
    <h1>It's Christmas morning...</h1>
    <p>After a peaceful night, something magical is waiting for you.</p>
    <button className="cta" onClick={() => setWaking(true)}>Wake Up</button>
    {waking && <motion.div className="lid" initial={{ opacity: 0 }} animate={{ opacity: [0, 1, .2, 1] }}
      transition={{ duration: 1.8 }} onAnimationComplete={() => go('santa')} />}
  </>
}

export function Santa({ go, sound }) {
  const [state, set] = useState('intro')
  const [hits, setHits] = useState(0), [time, setTime] = useState(15), [pos, setPos] = useState(50)
  useEffect(() => {
    if (state !== 'play') return
    const a = setInterval(() => setTime(t => t - 1), 1000)
    const b = setInterval(() => setPos(Math.random() * 100), 1000)
    return () => { clearInterval(a); clearInterval(b) }
  }, [state])
  useEffect(() => { if (state === 'play' && time <= 0) set('lost') }, [time, state])
  const start = () => { setHits(0); setTime(15); set('play') }
  const pull = () => { sound(400 + hits * 80); if (hits >= 7) go('burst'); else setHits(hits + 1) }
  return <>
    <div className="room">
      <div className="fire">🔥</div><div className="pine">🎄<small>🎁🎁🎁</small></div>
      <div className="track"><motion.div className="santa" initial={false} animate={{ left: `${state === 'intro' ? 50 : pos}%` }} transition={{ type: 'spring', damping: 18 }}>
        <SantaBody running={state === 'play'} />
        {state === 'play' && <button className="bag" onPointerDown={pull} onKeyDown={e => e.key === 'Enter' && pull()} aria-label="Tarik kantong">💰</button>}
      </motion.div></div>
    </div>
    {state === 'intro' && <><h2>Santa terkejut melihatmu!</h2><p>Ia lari ke pintu. Ketuk kantongnya 8 kali dalam 15 detik.</p><button className="cta" onClick={start}>Kejar Santa</button></>}
    {state === 'play' && <><progress value={hits} max="8" /><p>Sisa waktu: {time} detik</p></>}
    {state === 'lost' && <><h2>Santa lolos!</h2><button className="cta" onClick={start}>Coba lagi</button></>}
  </>
}

export function Burst({ go }) {
  return <>
    <div className="burst">{['🎁','💌','🎁','✉️','🍬','💌','🎁','✉️','🎀','💌'].map((e, i) =>
      <motion.span key={i} initial={{ x: 0, y: 0 }} animate={{ x: Math.cos(i * .63) * 130, y: Math.sin(i * .63) * 100, rotate: i * 72 }} transition={{ duration: 1.2 }}>{e}</motion.span>)}</div>
    <h1>Oh no! Santa's bag!</h1><p>But wait... These aren't ordinary gifts.</p><p>This bag is filled with Christmas wishes!</p>
    <button className="cta" onClick={() => go('cards')}>Buka kartu-kartunya</button>
  </>
}
