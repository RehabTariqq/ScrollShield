import { useEffect, useState } from 'react'
import type { AppData } from '../types'
const KEY = 'scrollshield:v1'
const empty: AppData = { name: '', targetMinutes: 120, entries: [] }
export function validate(x: unknown): x is AppData {
  const d = x as AppData
  return !!d && typeof d.name === 'string' && typeof d.targetMinutes === 'number' && d.targetMinutes > 0 && Array.isArray(d.entries) &&
    d.entries.every(e => typeof e.id === 'string' && typeof e.date === 'string' && typeof e.app === 'string' && typeof e.minutes === 'number' && e.minutes > 0)
}
function load(): AppData {
  try { const raw = localStorage.getItem(KEY); if (raw) { const p = JSON.parse(raw); if (validate(p)) return p } } catch { /* fall through */ }
  return empty
}
export function useAppData() {
  const [data, setData] = useState<AppData>(load)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(data)) } catch { /* storage full or blocked */ } }, [data])
  return { data, setData, reset: () => setData(empty) }
}
