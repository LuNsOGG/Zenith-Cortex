import { ChevronRight } from 'lucide-react'
import { areas, asDate, byTime, daysFrom, displayDate, formatTime, shift, weekStart } from './demo'
import { AreaLabel, Empty, areaClass } from './ui'
import { WidgetTitle } from './WidgetEditor'
import type { ViewProps } from './Pages'

type SummaryProps = Pick<ViewProps, 'items' | 'today'>

export function AreaProgress({ items, today, weekly }: SummaryProps & { weekly: boolean }) {
  const start = weekly ? weekStart(today) : today
  const end = weekly ? shift(start, 6) : today
  const tasks = items.filter(i => i.type === 'task' && start <= i.date && i.date <= end)
  return <section className="panel area-progress">
    <div className="panel-head">
      <WidgetTitle id="areas"/>
      <span>{weekly ? 'Esta semana' : 'Hoy'}</span>
    </div>
    {!tasks.length ? <Empty title="Sin tareas en este periodo"/> : <>
      <p>Tareas completadas</p>
      {areas.map(area => {
        const group = tasks.filter(t => t.area === area)
        if (!group.length) return null
        const done = group.filter(t => t.done).length
        return <div key={area} className={'area-count ' + areaClass(area)}>
          <AreaLabel area={area}/>
          <span>{done} de {group.length}</span>
          <div aria-hidden="true"><span style={{ width: done * 100 / group.length + '%' }}/></div>
        </div>
      })}
    </>}
  </section>
}

export function Upcoming({ items, today, days, clock, calendar }: SummaryProps & {
  days: number, clock: ViewProps['clock'], calendar: (date: string) => void
}) {
  const schedule = daysFrom(shift(today, 1), days).map(date => ({
    date, entries: items.filter(i => i.date === date && !i.done).sort(byTime)
  })).filter(day => day.entries.length)
  return <section className="panel upcoming">
    <div className="panel-head">
      <WidgetTitle id="upcoming"/>
      <span>{days} días</span>
    </div>
    {schedule.map(({ date, entries }) => {
      const first = entries[0]
      return <button key={date} onClick={() => calendar(date)} className="day-link"
        aria-label={'Ver ' + displayDate(date) + ' en Calendario, ' + first.title + (entries.length > 1 ? ' y ' + (entries.length - 1) + ' más' : '')}>
        <span className="date-stamp">
          {displayDate(date, { weekday: 'short' }).slice(0, 3)}
          <strong>{asDate(date).getUTCDate()}</strong>
        </span>
        <span>
          <span className="item-title">{first.title}</span>
          <span className="item-meta">
            {formatTime(first.start, clock)} · {first.type === 'task' ? 'Tarea' : 'Evento'}
            {entries.length > 1 && <span>y {entries.length - 1} más</span>}
          </span>
        </span>
        <ChevronRight size={18}/>
      </button>
    })}
    {!schedule.length && <Empty title="Sin actividades próximas"/>}
  </section>
}
