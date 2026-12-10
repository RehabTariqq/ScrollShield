import type { Entry } from '../types'
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
export const totalFor = (entries: Entry[], date: string) => entries.filter(e => e.date === date).reduce((s, e) => s + e.minutes, 0)
export function lastDays(n: number) {
  return Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (n - 1 - i)); return dayKey(d) })
}
export function streak(entries: Entry[], target: number) {
  let count = 0
  for (const day of lastDays(60).reverse()) {
    if (!entries.some(e => e.date === day)) { if (count === 0 && day === dayKey()) continue; break }
    if (totalFor(entries, day) <= target) count++; else break
  }
  return count
}
export const fmt = (m: number) => (m >= 60 ? `${Math.floor(m / 60)}h ${m % 60}m` : `${m}m`)
