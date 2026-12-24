import { createClient } from '@supabase/supabase-js'
const url = import.meta.env.VITE_SUPABASE_URL, key = import.meta.env.VITE_SUPABASE_ANON_KEY
export const demo = !url || !key
const db = demo ? null : createClient(url, key)
const T = 'christmas_ornaments', KEY = 'tow-demo'
const local = () => { try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] } }
const old = o => ({ id: o.id, sender_name: o.sender_name ?? o.name, message: o.message ?? o.msg, ornament_color: o.ornament_color ?? o.color,
  ornament_style: o.ornament_style || 'Polos', position_x: o.position_x ?? o.x, position_y: o.position_y ?? o.y, created_at: o.created_at ?? o.at })

// Memuat 300 harapan terbaru, lalu mendengarkan yang baru
export function watch(add, fail) {
  if (demo) { add(local().map(old)); return () => {} }
  const load = async () => {
    const { data, error } = await db.from(T).select('*').order('created_at', { ascending: false }).limit(300)
    error ? fail() : add(data.reverse())
  }
  load()
  const ch = db.channel('pohon').on('postgres_changes', { event: 'INSERT', schema: 'public', table: T }, p => add([p.new]))
    .subscribe(s => s === 'SUBSCRIBED' && load())
  return () => db.removeChannel(ch)
}
export async function send(row) {
  if (demo) {
    const saved = { ...row, id: String(Date.now()), created_at: new Date().toISOString() }
    localStorage.setItem(KEY, JSON.stringify([...local(), saved]))
    return saved
  }
  const { data, error } = await db.from(T).insert(row).select().single()
  if (error) throw error
  return data
}
