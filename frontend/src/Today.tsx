import { useState } from 'react'
import { CalendarDays, CalendarPlus, CheckCheck, ChevronDown, CircleAlert, ListChecks, Plus, RotateCcw } from 'lucide-react'
import { asDate, byPriority, byTime, daysFrom, displayDate, weekStart, type Mode } from './demo'
import type { ViewProps } from './Pages'
import { Empty, EventRow, TaskRow } from './ui'

type TodayProps = ViewProps & {
  name: string
  mode: Mode
  onMode: (mode: Mode) => void
  allTasks: () => void
  calendar: (date: string) => void
}

function Progress({ completed, total }: { completed: number, total: number }) {
  const pct = total ? Math.round(completed * 100 / total) : 0
  return <div className="progress" role="progressbar" aria-label="Progreso diario"
    aria-valuenow={pct} aria-valuetext={completed + ' de ' + total + ' tareas completadas'}>
    <div className="orbit-plane" aria-hidden="true">
      <span className="satellite first"/><span className="satellite second"/>
    </div>
    <div className="dial">
      <svg viewBox="0 0 240 240" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="arc" x1="0" y1="0" x2="0.85" y2="1">
            <stop stopColor="#e4c1ff"/><stop offset=".42" stopColor="#b992ff"/><stop offset="1" stopColor="#8041ff"/>
          </linearGradient>
        </defs>
        <g transform="translate(120 120)">
          <circle r="116" stroke="currentColor" opacity=".24"/>
          <circle r="116" stroke="currentColor" strokeWidth="2" pathLength="360"
            strokeDasharray="24 66" transform="rotate(-13)" opacity=".86"/>
          {Array.from({length: 96}, (_, i) =>
            <path key={i} d={i%4 ? 'M0 -103V-107' : 'M0 -101V-109'} transform={'rotate(' + i * 3.75 + ')'}
              stroke="currentColor" strokeWidth={i%4 ? 1 : 1.5} opacity={i * 100 / 96 <= pct ? .91 : .38}/>)}
          <circle r="91" stroke="var(--track)" strokeWidth="9"/>
          {pct > 0 && <g className="arc">
            <circle r="91" stroke="url(#arc)" strokeWidth="9" strokeLinecap="round" pathLength="100"
              strokeDasharray={pct + ' 100'} transform="rotate(-90)"/>
            <circle r="4" cy="-91" style={{ transform: 'rotate(' + pct * 3.6 + 'deg)' }} fill="#f5eaff"/>
          </g>}
          <circle r="79" stroke="currentColor" opacity=".22"/>
        </g>
      </svg>
      <div className="progress-copy">
        <span>Progreso</span>
        <strong>{pct}<small>%</small></strong>
        <span>{completed} de {total} tareas</span>
      </div>
    </div>
  </div>
}

export function Today({ name, today, now, items, mode, onMode, allTasks, calendar, create, ...actions }: TodayProps) {
  const [selected, select] = useState(today)
  const [expanded, expand] = useState(false)
  const tasks = items.filter(i => i.type === 'task' && i.date === today).sort(byPriority)
  const pending = tasks.filter(t => !t.done)
  const completed = tasks.filter(t => t.done)
  const agenda = items.filter(i => i.type === 'event').sort(byTime)
  const dailyEvents = agenda.filter(i => i.date === today)
  const events = agenda.filter(i => i.date === selected)
  const hour = Number(now.slice(0, 2))
  const greeting = hour < 5 || hour >= 19 ? 'Buenas noches' : hour < 12 ? 'Buenos días' : 'Buenas tardes'
  const available = mode === 'normal' || mode === 'empty'
  return <>
    <section className="hero">
      <div className="hero-content">
      <p className="day-label"><CalendarDays size={16}/>{displayDate(today)}</p>
      <h1>{greeting}, <span>{name}</span></h1>
      {available && <>
        <p className="summary" aria-live="polite">{pending.length || dailyEvents.length ?
          <>Tienes <b>{pending.length}&nbsp;{pending.length === 1 ? 'tarea pendiente' : 'tareas pendientes'}</b> y <b>{dailyEvents.length}&nbsp;{dailyEvents.length === 1 ? 'evento' : 'eventos'}</b> hoy.</>
          : 'Tu agenda está libre. Disfruta el día.'}</p>
        <div className="hero-actions">
          <button className="primary" onClick={() => create('task', today)}><Plus/>Nueva tarea</button>
          <button className="secondary" onClick={() => create('event', today)}><CalendarPlus/>Nuevo evento</button>
        </div>
      </>}
      </div>
      {available && <Progress completed={completed.length} total={tasks.length}/>}
    </section>

    {mode === 'loading' && <section role="status" className="panel state-panel">
      <div className="loader"/><h2>Cargando tu día…</h2>
      <p>Simulación de carga</p>
      <button className="secondary" onClick={() => onMode('normal')}>Volver a la demo</button>
    </section>}
    {mode === 'error' && <section role="alert" className="panel state-panel">
      <CircleAlert size={36}/><h2>No se pudo cargar tu día</h2>
      <p>Este error forma parte de la demostración.</p>
      <button className="primary" onClick={() => onMode('normal')}><RotateCcw/>Reintentar</button>
    </section>}
    {available && <div className="panel-grid dashboard">
      <section className="panel daily">
        <div className="panel-head">
          <h2><ListChecks/>Tareas de hoy</h2>
          <button className="text-button" onClick={allTasks}>Ver todas</button>
        </div>
        <div className="task-list">
          {pending.map(t => <TaskRow key={t.id} item={t} {...actions}/>)}
          {!pending.length && <Empty title={completed.length ? '¡Todo listo por hoy!' : 'Sin tareas para hoy'}
            description={completed.length ? undefined : 'Agrega una tarea para organizar tu día.'}/>}
        </div>
        {!!completed.length && <>
          <button className="completed-toggle" aria-expanded={expanded} onClick={() => expand(!expanded)}>
            <CheckCheck size={19}/>Completadas ({completed.length})<ChevronDown size={18}/>
          </button>
          {expanded && <div className="task-list">
            {completed.map(t => <TaskRow key={t.id} item={t} {...actions}/>)}
          </div>}
        </>}
      </section>
      <section className="panel agenda">
        <div className="panel-head">
          <h2><CalendarDays/>Agenda</h2>
          <button className="text-button" onClick={() => calendar(selected)}>Ver calendario</button>
        </div>
        <div className="week" role="group" aria-label="Días de la semana">
          {daysFrom(weekStart(today), 7).map(date => <button
            key={date} aria-label={displayDate(date)} onClick={() => select(date)}
            aria-pressed={date === selected} aria-current={date === today ? 'date' : undefined}>
            <span>{displayDate(date, { weekday:'short' }).slice(0,3)}</span>
            <strong>{asDate(date).getUTCDate()}</strong>
            {agenda.some(i => i.date === date) && <i/>}
          </button>)}
        </div>
        <div className="event-list" aria-live="polite">
          {events.map(i => <EventRow key={i.id} item={i} {...actions} current={selected === today && i.start <= now && now < i.end}/>)}
          {!events.length && <Empty title="No hay eventos este día"/>}
          {selected !== today && <button className="text-button day-add" onClick={() => create('event', selected)}>
            <Plus size={16}/>Nuevo evento para el {displayDate(selected, { day: 'numeric', month: 'long' })}</button>}
        </div>
      </section>
    </div>}
  </>
}
