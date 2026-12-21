import { useState } from 'react'
import {
  CalendarPlus, Check, ChevronLeft, ChevronRight, FlaskConical, Moon, Plus, SlidersHorizontal, Sun, UserRound
} from 'lucide-react'
import { areas, asDate, byPriority, byTime, daysFrom, displayDate, displayName, formatTime, shift, timeZone, weekStart,
  type Area, type Item, type Mode, type Profile } from './demo'
import { areaClass, Empty, EventRow, TaskRow, type ItemActions } from './ui'

export type ViewProps = ItemActions & {
  today: string
  now: string
  items: Item[]
  create: (type: Item['type'], date: string, area?: Area) => void
}

const shortDate = (d: string) => displayDate(d, { day: 'numeric', month: 'short' })
export function TasksPage({ today, items, create, area, setArea, ...actions }: ViewProps & {
  area: Area | '', setArea: (filter: Area | '') => void
}) {
  const [filter, setFilter] = useState('Pendientes')
  const tasks = items.filter(i => i.type === 'task' && (!area || i.area === area)).sort(byPriority)
  const list = tasks.filter(t => filter === 'Todas' || (filter === 'Completadas' ? t.done : !t.done))
  return <section>
    <div className="page-title">
      <h1>Tareas</h1>
      <button className="primary" onClick={() => create('task', today, area || undefined)}><Plus/>Nueva tarea</button>
    </div>
    <div className="panel">
      <div className="filters">
        <div className="segmented" role="group" aria-label="Estado de las tareas">
          {['Pendientes', 'Completadas', 'Todas'].map(opt => <button key={opt}
            aria-pressed={filter === opt} onClick={() => setFilter(opt)}>{opt}</button>)}
        </div>
        <label className="select-wrap">
          <select aria-label="Filtrar por área" value={area} onChange={e => setArea(e.target.value as Area | '')}>
            <option value="">Todas las áreas</option>
            {areas.map(a => <option key={a}>{a}</option>)}
          </select>
        </label>
      </div>
      <div className="task-list wide">
        {list.map(t => <TaskRow key={t.id} item={t} {...actions}
          date={t.date === today ? 'Hoy' : t.date === shift(today, 1) ? 'Mañana' : shortDate(t.date)}/>)}
        {!list.length && <Empty title="Sin tareas en esta vista" description="Prueba con otra área o estado."/>}
      </div>
    </div>
  </section>
}

export function CalendarPage({ today, now, items, create, selected, select, ...actions }: ViewProps & {
  selected: string, select: (d: string) => void
}) {
  const first = selected.slice(0, 7) + '-01'
  const cells = daysFrom(weekStart(first), 42)
  const nextMonth = (delta: number) => {
    const d = asDate(first)
    d.setUTCMonth(d.getUTCMonth() + delta)
    select(d.toISOString().slice(0,10))
  }
  const dayItems = items.filter(i => i.date === selected).sort((a,b) => Number(a.done) - Number(b.done) || byTime(a,b))
  return <section>
    <div className="page-title">
      <h1>Calendario</h1>
      <button className="primary" onClick={() => create('event', selected)}><CalendarPlus/>Nuevo evento</button>
    </div>
    <div className="panel-grid">
      <div className="panel monthly">
        <div className="panel-head">
          <h2 aria-live="polite">{displayDate(first, { month: 'long', year: 'numeric' })}</h2>
          <div className="flex items-center gap-1">
            <button className="icon-button" aria-label="Mes anterior" onClick={() => nextMonth(-1)}><ChevronLeft/></button>
            <button className="text-button" onClick={() => select(today)}>Hoy</button>
            <button className="icon-button" aria-label="Mes siguiente" onClick={() => nextMonth(1)}><ChevronRight/></button>
          </div>
        </div>
        <div className="month-grid">
          {['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'].map(d => <span key={d}>{d}</span>)}
          {cells.map(d => {
            const group = items.filter(i => i.date === d && !i.done)
            return <button key={d} onClick={() => select(d)} aria-pressed={d === selected}
              aria-label={displayDate(d) + ', ' + group.length + ' actividades'}
              aria-current={d === today ? 'date' : undefined}
              className={d.slice(0,7) !== first.slice(0,7) ? 'other-month' : ''}>
              {asDate(d).getUTCDate()}
              <span className="dots" aria-hidden="true">{group.slice(0, 4).map(i =>
                <i key={i.id} className={areaClass(i.area)}/>)}</span>
            </button>
          })}
        </div>
      </div>
      <section className="panel">
        <div className="panel-head">
          <h2>{displayDate(selected, { weekday: 'long', day: 'numeric', month: 'short' })}</h2>
          <button className="icon-button" aria-label="Agregar tarea a este día" onClick={() => create('task', selected)}><Plus/></button>
        </div>
        {dayItems.map(i => i.type === 'task' ? <TaskRow key={i.id} item={i} {...actions}/>
          : <EventRow key={i.id} item={i} {...actions} current={selected === today && i.start <= now && now < i.end}/>)}
        {!dayItems.length && <Empty title="Día libre" description="No hay actividades para esta fecha."/>}
      </section>
    </div>
  </section>
}

export const scenarios: Record<Mode, string> = {
  normal: 'Día con actividad', empty: 'Día vacío', loading: 'Cargando', error: 'Error de carga'
}
export function ScenarioPicker({ mode, onChange }: { mode: Mode, onChange: (mode: Mode) => void }) {
  return <div className="scenario-list">
    {(Object.keys(scenarios) as Mode[]).map(key => <button key={key} onClick={() => onChange(key)}
      aria-pressed={mode === key}>{scenarios[key]}{mode === key && <Check size={18}/>}</button>)}
  </div>
}

export function SettingsPage({ profile, change, mode, onMode, customize }: {
  profile: Profile, change: (p: Profile) => void, mode: Mode, onMode: (mode: Mode) => void, customize: () => void
}) {
  return <section>
    <div className="page-title"><h1>Configuración</h1></div>
    <div className="panel-grid settings">
      <section className="panel">
        <h2><UserRound/>Preferencias</h2>
        <label className="field">Nombre para el saludo
          <input maxLength={24} placeholder={displayName} value={profile.name} autoComplete="off"
            onChange={e => change({ ...profile, name:e.target.value })}/>
        </label>
        <div className="setting">
          <span>Tema</span>
          <div className="segmented">
            <button aria-pressed={profile.theme === 'dark'} onClick={() => change({ ...profile, theme: 'dark' })}><Moon/>Oscuro</button>
            <button aria-pressed={profile.theme === 'light'} onClick={() => change({ ...profile, theme: 'light' })}><Sun/>Claro</button>
          </div>
        </div>
        <div className="setting">
          <span>Formato de hora</span>
          <div className="segmented">
            {(['24','12'] as const).map(clock => <button key={clock} aria-pressed={profile.clock === clock}
              onClick={() => change({ ...profile, clock })}>{formatTime('16:00', clock)}</button>)}
          </div>
        </div>
        <div className="setting"><span>Zona horaria</span><span>{timeZone}</span></div>
        <div className="setting">
          <span>Widgets</span>
          <button className="text-button" aria-haspopup="dialog" onClick={customize}><SlidersHorizontal size={16}/>Personalizar Hoy</button>
        </div>
      </section>
      <section className="panel">
        <h2><FlaskConical/>Modo demo</h2>
        <p className="hint">Elige un escenario para verlo en Hoy. Los datos son ficticios y los cambios duran hasta que recargues la página.</p>
        <ScenarioPicker mode={mode} onChange={onMode}/>
      </section>
    </div>
  </section>
}
