import { useEffect, useRef, useState } from 'react'
import { LayoutDashboard, ListPlus, Timer, Settings as Cog, Shield, Trash2, Download, Upload, Play, Pause, RotateCcw } from 'lucide-react'
import { useAppData, validate } from './hooks/useAppData'
import { CATEGORIES, type Category } from './types'
import { dayKey, fmt, lastDays, streak, totalFor } from './utils/stats'

type Tab = 'dashboard' | 'tracker' | 'focus' | 'settings'
const NAV = [['dashboard', 'Dashboard', LayoutDashboard], ['tracker', 'Tracker', ListPlus], ['focus', 'Focus', Timer], ['settings', 'Settings', Cog]] as const
const card = 'rounded-2xl bg-white border border-lav-100 p-5 shadow-sm'
const input = 'w-full rounded-xl border border-lav-200 px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-lav-500'
const btn = 'inline-flex items-center gap-2 rounded-xl bg-lav-600 text-white px-4 py-2 font-medium hover:bg-lav-500 transition'

export default function App() {
  const { data, setData, reset } = useAppData()
  const [tab, setTab] = useState<Tab>('dashboard')
  const today = totalFor(data.entries, dayKey())
  const left = data.targetMinutes - today
  const week = lastDays(7).map(d => ({ d, m: totalFor(data.entries, d) }))
  const max = Math.max(data.targetMinutes, ...week.map(w => w.m))

  return (
    <div className="min-h-screen md:flex">
      <nav className="fixed bottom-0 inset-x-0 z-10 flex justify-around bg-white border-t border-lav-100 p-2 md:static md:flex-col md:justify-start md:w-56 md:border-t-0 md:border-r md:p-4 md:gap-1">
        <div className="hidden md:flex items-center gap-2 mb-6 text-lav-600 font-semibold text-lg"><Shield size={22} />ScrollShield</div>
        {NAV.map(([id, label, Icon]) => (
          <button key={id} onClick={() => setTab(id)} aria-current={tab === id} className={`flex flex-col md:flex-row items-center gap-2 rounded-xl px-3 py-2 text-sm ${tab === id ? 'bg-lav-100 text-lav-600' : 'text-ink/70 hover:bg-lav-50'}`}>
            <Icon size={18} />{label}
          </button>
        ))}
      </nav>
      <main className="flex-1 p-5 pb-24 md:p-10 max-w-4xl">
        {tab === 'dashboard' && (
          <section className="space-y-5">
            <h1 className="text-2xl font-semibold">{data.name ? `Hi, ${data.name}` : 'Welcome to ScrollShield'}</h1>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className={card}><p className="text-sm text-ink/60">Today</p><p className="text-2xl font-semibold">{fmt(today)}</p></div>
              <div className={card}><p className="text-sm text-ink/60">{left >= 0 ? 'Remaining' : 'Over target by'}</p><p className="text-2xl font-semibold">{fmt(Math.abs(left))}</p></div>
              <div className={card}><p className="text-sm text-ink/60">Streak (days under {fmt(data.targetMinutes)})</p><p className="text-2xl font-semibold">{streak(data.entries, data.targetMinutes)}</p></div>
            </div>
            <div className={card}>
              <h2 className="font-medium mb-4">Last 7 days</h2>
              {data.entries.length === 0 ? <p className="text-ink/60">Nothing logged yet. Add your first entry in the Tracker — no pressure, just curiosity.</p> : (
                <div className="flex items-end gap-2 h-40">
                  {week.map(w => (
                    <div key={w.d} className="flex-1 flex flex-col items-center gap-1">
                      <div title={fmt(w.m)} className={`w-full rounded-t-lg ${w.m > data.targetMinutes ? 'bg-lav-200' : 'bg-lav-500'}`} style={{ height: `${(w.m / max) * 100}%`, minHeight: w.m ? 4 : 0 }} />
                      <span className="text-xs text-ink/60">{w.d.slice(8)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
        {tab === 'tracker' && <Tracker />}
        {tab === 'focus' && <Focus />}
        {tab === 'settings' && <SettingsPane />}
      </main>
    </div>
  )

  function Tracker() {
    const [app, setApp] = useState(''); const [mins, setMins] = useState(''); const [cat, setCat] = useState<Category>('social'); const [err, setErr] = useState('')
    const add = () => {
      const m = Number(mins)
      if (!app.trim()) return setErr('Enter an app name.')
      if (!Number.isInteger(m) || m < 1 || m > 1440) return setErr('Minutes must be a whole number from 1 to 1440.')
      setErr(''); setApp(''); setMins('')
      setData(d => ({ ...d, entries: [...d.entries, { id: crypto.randomUUID(), date: dayKey(), app: app.trim(), minutes: m, category: cat }] }))
    }
    const todays = data.entries.filter(e => e.date === dayKey())
    return (
      <section className="space-y-5">
        <h1 className="text-2xl font-semibold">Screen-time tracker</h1>
        <div className={`${card} grid sm:grid-cols-4 gap-3 items-end`}>
          <label className="text-sm">App<input className={input} value={app} onChange={e => setApp(e.target.value)} placeholder="e.g. TikTok" /></label>
          <label className="text-sm">Minutes<input className={input} inputMode="numeric" value={mins} onChange={e => setMins(e.target.value)} /></label>
          <label className="text-sm">Category<select className={input} value={cat} onChange={e => setCat(e.target.value as Category)}>{CATEGORIES.map(c => <option key={c}>{c}</option>)}</select></label>
          <button className={btn} onClick={add}>Add entry</button>
          {err && <p role="alert" className="text-sm text-red-600 sm:col-span-4">{err}</p>}
        </div>
        <div className={card}>
          <h2 className="font-medium mb-3">Today · {fmt(today)}</h2>
          {todays.length === 0 ? <p className="text-ink/60">No entries today.</p> : todays.map(e => (
            <div key={e.id} className="flex items-center justify-between py-2 border-b border-lav-50 last:border-0">
              <span>{e.app} <span className="text-xs text-ink/50">· {e.category}</span></span>
              <span className="flex items-center gap-3">{fmt(e.minutes)}
                <button aria-label={`Delete ${e.app}`} onClick={() => setData(d => ({ ...d, entries: d.entries.filter(x => x.id !== e.id) }))}><Trash2 size={16} /></button>
              </span>
            </div>
          ))}
        </div>
      </section>
    )
  }

  function Focus() {
    const [len, setLen] = useState(25); const [left, setLeft] = useState(25 * 60); const [run, setRun] = useState(false); const [done, setDone] = useState(0)
    const end = useRef(0)
    useEffect(() => {
      if (!run) return
      end.current = Date.now() + left * 1000
      const t = setInterval(() => {
        const r = Math.max(0, Math.round((end.current - Date.now()) / 1000))
        setLeft(r)
        if (r === 0) { setRun(false); setDone(n => n + 1) }
      }, 250)
      return () => clearInterval(t)
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [run])
    const set = (m: number) => { setRun(false); setLen(m); setLeft(m * 60) }
    return (
      <section className="space-y-5">
        <h1 className="text-2xl font-semibold">Focus mode</h1>
        <div className={`${card} text-center space-y-4`}>
          <p className="text-6xl font-semibold tabular-nums">{String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}</p>
          <div className="flex justify-center gap-2">
            <button className={btn} onClick={() => setRun(r => !r && left > 0)}>{run ? <><Pause size={16} />Pause</> : <><Play size={16} />{left < len * 60 && left > 0 ? 'Resume' : 'Start'}</>}</button>
            <button className={btn} onClick={() => set(len)}><RotateCcw size={16} />Reset</button>
          </div>
          <div className="flex justify-center gap-2 items-center text-sm">
            <button onClick={() => set(25)} className="underline">25 focus</button><button onClick={() => set(5)} className="underline">5 break</button>
            <input aria-label="Custom minutes" className={`${input} w-20`} type="number" min={1} max={180} value={len} onChange={e => { const v = Math.min(180, Math.max(1, Number(e.target.value) || 1)); set(v) }} />
          </div>
          <p className="text-ink/60">Sessions completed this visit: {done}</p>
        </div>
      </section>
    )
  }

  function SettingsPane() {
    const [msg, setMsg] = useState('')
    const exportJson = () => {
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })); a.download = 'scrollshield-export.json'; a.click()
    }
    const importJson = async (f?: File) => {
      if (!f) return
      try { const p = JSON.parse(await f.text()); if (!validate(p)) throw new Error(); setData(p); setMsg('Import successful.') } catch { setMsg('That file is not a valid ScrollShield export.') }
    }
    return (
      <section className="space-y-5">
        <h1 className="text-2xl font-semibold">Settings</h1>
        <div className={`${card} space-y-3`}>
          <label className="block text-sm">Nickname<input className={input} defaultValue={data.name} maxLength={30} onBlur={e => setData(d => ({ ...d, name: e.target.value.trim() }))} /></label>
          <label className="block text-sm">Daily target (minutes)<input className={input} type="number" min={15} max={1440} defaultValue={data.targetMinutes} onBlur={e => { const v = Number(e.target.value); if (v >= 15 && v <= 1440) setData(d => ({ ...d, targetMinutes: v })); else e.target.value = String(data.targetMinutes) }} /></label>
          <div className="flex flex-wrap gap-2">
            <button className={btn} onClick={exportJson}><Download size={16} />Export JSON</button>
            <label className={`${btn} cursor-pointer`}><Upload size={16} />Import JSON<input type="file" accept="application/json" className="hidden" onChange={e => importJson(e.target.files?.[0])} /></label>
            <button className="rounded-xl border border-red-300 text-red-600 px-4 py-2" onClick={() => { if (confirm('Delete all your data?')) reset() }}>Reset data</button>
          </div>
          {msg && <p role="status" className="text-sm">{msg}</p>}
        </div>
      </section>
    )
  }
}
