import { useState, useEffect } from 'react'
import { AnimatePresence, motion, MotionConfig } from 'framer-motion'
import { music, sfx } from './audio'
import { Morning, Santa, Burst } from './Story'
import Cards from './Cards'
import Tree from './Tree'

export default function App() {
  const [scene, setScene] = useState('morning')
  const [mus, setMus] = useState(true), [fx, setFx] = useState(true), [started, setStarted] = useState(false)
  useEffect(() => { music(started && mus); return () => music(false) }, [started, mus])
  const go = s => { setStarted(true); sfx(fx); setScene(s) }
  const S = { morning: Morning, santa: Santa, burst: Burst, cards: Cards, tree: Tree }[scene]
  return <MotionConfig reducedMotion="user">
    <div className="snow" aria-hidden>{Array.from({ length: 30 }, (_, i) =>
      <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${i * .7}s`, animationDuration: `${8 + i % 7}s` }} />)}</div>
    <nav>
      <button aria-pressed={mus} onClick={() => { setStarted(true); setMus(started ? !mus : true) }}>Musik {mus && started ? 'nyala' : 'mati'}</button>
      <button aria-pressed={fx} onClick={() => setFx(!fx)}>Efek {fx ? 'nyala' : 'mati'}</button>
    </nav>
    <AnimatePresence mode="wait">
      <motion.main key={scene} className={`scene-${scene}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: .7 }}>
        <S go={go} sound={f => sfx(fx, f)} />
      </motion.main>
    </AnimatePresence>
  </MotionConfig>
}
