import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { demo, watch, send } from './db'
const colors = { Merah: '#c0283a', Emas: '#e9b44c', Perak: '#aeb9c4', Hijau: '#3f9d63' }
const styles = { Polos: '', Garis: '≋', Bintang: '★' }
const spot = () => { const y = 110 + Math.random() * 270; return { position_x: 200 + (Math.random() * 2 - 1) * (y - 60) * .38, position_y: y } }
const deco = Array.from({ length: 24 }, (_, i) => { const y = 100 + i * 12; return { x: 200 + Math.sin(i * 2.4) * (y - 60) * .4, y, c: Object.values(colors)[i % 4] } })
const blank = { sender_name: '', message: '', language: 'Indonesia', ornament_color: 'Merah', ornament_style: 'Polos' }

export default function Tree({ sound }) {
  const [list, setList] = useState([]), [edit, setEdit] = useState(false), [sel, setSel] = useState(null)
  const [f, setF] = useState(blank), [trap, setTrap] = useState(''), [busy, setBusy] = useState(false), [note, setNote] = useState(''), [fresh, setFresh] = useState(null)
  const add = rows => setList(old => [...new Map([...old, ...rows].map(o => [o.id, o])).values()])
  useEffect(() => watch(add, () => setNote('Harapan belum bisa dimuat. Periksa koneksi lalu muat ulang halaman.')), [])
  const field = (k, max) => ({ value: f[k], maxLength: max, onChange: e => setF({ ...f, [k]: e.target.value }) })
  const pick = (k, label, opts) => <label>{label}<select {...field(k)}>{opts.map(o => <option key={o}>{o}</option>)}</select></label>

  const hang = async e => {
    e.preventDefault()
    if (trap || busy) return
    if (!f.sender_name.trim() || !f.message.trim()) return setNote('Isi nama dan pesan dulu.')
    let last = 0; try { last = +localStorage.getItem('tow-last') } catch {}
    if (Date.now() - last < 30000) return setNote('Tunggu 30 detik sebelum mengirim lagi.')
    setBusy(true); setNote('Menggantung...')
    try {
      const saved = await send({ ...f, sender_name: f.sender_name.trim(), message: f.message.trim(), ...spot() })
      try { localStorage.setItem('tow-last', Date.now()) } catch {}
      setFresh(saved.id); add([saved]); setEdit(false); setF(blank); sound(1046)
      setNote(demo ? 'DEMO: tersimpan di perangkat ini saja.' : 'Your Christmas wish is now part of the tree!')
    } catch { setNote('Gagal mengirim. Coba lagi sebentar, atau ubah pesanmu.') }
    setBusy(false)
  }

  return <>
    <h2>Every Christmas wish deserves a place.</h2><p>Leave your message and become part of our Christmas story.</p>
    {demo && <p className="note">Mode DEMO: Supabase belum dikonfigurasi.</p>}
    <svg viewBox="0 0 400 450" className="tree" role="group" aria-label="Pohon harapan">
      <rect x="180" y="390" width="40" height="45" fill="#4a2c1a" />
      {[[50,190,80],[110,270,115],[180,335,145],[250,400,170]].map(([t,b,w]) => <path key={t} d={`M200 ${t} L${200+w} ${b} Q200 ${b+25} ${200-w} ${b}Z`} fill="#1f5c3f" stroke="#143d2b" strokeWidth="4" />)}
      <text x="200" y="68" fontSize="54" textAnchor="middle" fill="#ffd773">★</text>
      {deco.map((d, i) => <circle key={i} className={i % 2 ? 'blink' : ''} style={{ animationDelay: `${i / 5}s` }} cx={d.x} cy={d.y} r={i % 2 ? 3 : 7} fill={i % 2 ? '#fff3b0' : d.c} />)}
      {list.map(o => <motion.g key={o.id} initial={o.id === fresh ? { x: 200 - o.position_x, y: 440 - o.position_y, scale: 3 } : { scale: 0 }}
        animate={{ x: 0, y: 0, scale: 1 }} transition={{ duration: 1.4 }}>
        <g className="swing" tabIndex="0" role="button" aria-label={`Harapan dari ${o.sender_name}`} onClick={() => setSel(o)} onKeyDown={e => e.key === 'Enter' && setSel(o)}>
          <circle cx={o.position_x} cy={o.position_y} r="22" fill="transparent" />
          <circle cx={o.position_x} cy={o.position_y} r="13" fill={colors[o.ornament_color]} stroke="#fff" strokeWidth="2" />
          <text x={o.position_x} y={o.position_y + 6} textAnchor="middle" fontSize="17" fill="#fff">{styles[o.ornament_style]}</text></g></motion.g>)}
    </svg>
    {!list.length && <p>Pohon ini masih menunggu harapan pertama.</p>}
    {note && <p role="status" className="note">{note}</p>}
    <p className="letter-note">💌 Anda dapat melihat surat ucapan dari orang lain.<br />Ketuk bola Natal di pohon untuk membacanya.</p>
    <button className="cta" onClick={() => { setEdit(true); setNote('') }}>Create Your Christmas Ornament</button>
    {(edit || sel) && <div className="modal">{sel ? <div className="paper letter">
      <h3>{sel.sender_name}</h3><p>{sel.message}</p><small>{new Date(sel.created_at).toLocaleDateString('id-ID', { dateStyle: 'long' })}</small>
      <button className="cta" onClick={() => setSel(null)}>Tutup</button></div>
    : <form className="paper" onSubmit={hang}>
      <div className="preview" style={{ background: colors[f.ornament_color] }}>{styles[f.ornament_style]} {f.sender_name || 'Namamu'}</div>
      <label>Nama<input {...field('sender_name', 40)} /></label>
      <label>Pesan ({f.message.length}/180)<textarea {...field('message', 180)} /></label>
      {pick('language', 'Bahasa', ['Indonesia', 'English'])}
      {pick('ornament_color', 'Warna', Object.keys(colors))}
      {pick('ornament_style', 'Desain', Object.keys(styles))}
      <input className="trap" tabIndex="-1" autoComplete="off" aria-hidden value={trap} onChange={e => setTrap(e.target.value)} />
      {note && <p role="alert">{note}</p>}
      <button className="cta" disabled={busy}>Hang My Ornament</button><button type="button" onClick={() => setEdit(false)}>Batal</button></form>}</div>}
  </>
}
