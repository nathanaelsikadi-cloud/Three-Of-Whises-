import { useState } from 'react'
import cards from './cardData'
const cats = ['Semua', ...new Set(cards.map(c => c.cat))]
export default function Cards({ go, sound }) {
  const [cat, setCat] = useState('Semua'), [open, setOpen] = useState({})
  const n = Object.keys(open).length
  return <>
    <h2>Kartu harapan</h2><p>Ketuk kartu untuk membukanya.</p>
    <div className="tabs">{cats.map(c => <button key={c} aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>)}</div>
    <div className="grid">{cards.map((c, i) => (cat === 'Semua' || c.cat === cat) &&
      <button key={i} className={`card d${i % 4} ${open[i] ? 'open' : ''}`} onClick={() => { sound(660); setOpen({ ...open, [i]: 1 }) }}>
        <span className="inner"><span className="front" aria-hidden={!!open[i]}>{['❄️','⭐','🔔','🕯️'][i % 4]}<b>{c.cat}</b></span>
        <span className="back" aria-hidden={!open[i]}>{c.text}</span></span></button>)}</div>
    <button className="cta sticky" disabled={!n} onClick={() => go('tree')}>{n ? `Lihat pohon harapan (${n} kartu dibuka)` : 'Buka satu kartu dulu'}</button>
  </>
}
