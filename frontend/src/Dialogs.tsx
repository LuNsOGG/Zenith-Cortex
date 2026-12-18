import { useState, type FormEvent } from 'react'
import { CalendarDays, CircleCheckBig, Search } from 'lucide-react'
import { areas, byTime, displayDate, formatTime, prioridades, type Item, type Profile } from './demo'
import { AreaLabel, Dialog, Empty } from './ui'
import { findModules, ModuleIcon, type ModuleInfo } from './Modules'

type EditorProps = { initial: Item, close: () => void, save: (item: Item) => void }
export function Editor({ initial, close, save }: EditorProps) {
  const [item, setItem] = useState(initial)
  const event = item.type === 'event'
  const title = event ? (item.id ? 'Editar evento' : 'Nuevo evento') : (item.id ? 'Editar tarea' : 'Nueva tarea')
  const invalidTime = event && !!item.start && !!item.end && item.end <= item.start
  function submit(e: FormEvent) {
    e.preventDefault()
    if (!item.title.trim() || invalidTime) return
    save({ ...item, title: item.title.trim(), id: item.id || crypto.randomUUID() })
  }
  return <Dialog title={title} close={close}>
    <form onSubmit={submit}>
      <label className="field">Título
        <input required autoComplete="off" maxLength={100} placeholder={event ? 'Nombre del evento' : '¿Qué tienes pendiente?'}
          data-initial-focus value={item.title} onChange={e => setItem({ ...item, title: e.target.value })}/>
      </label>
      <div className="form-grid">
        <label className="field">Área
          <span className="select-wrap"><select value={item.area}
            onChange={e => setItem({ ...item, area: e.target.value as Item['area'] })}>
            {areas.map(a => <option key={a}>{a}</option>)}
          </select></span>
        </label>
        {!event && <label className="field">Prioridad
          <span className="select-wrap"><select value={item.priority}
            onChange={e => setItem({ ...item, priority: e.target.value as Item['priority'] })}>
            {prioridades.map(p => <option key={p}>{p}</option>)}
          </select></span>
        </label>}
        <label className="field">Fecha
          <input required type="date" min="1900-01-01" max="2100-12-31"
            value={item.date} onChange={e => setItem({ ...item, date:e.target.value })}/>
        </label>
        <label className="field">{event ? 'Inicio' : 'Hora opcional'}
          <input type="time" required={event} value={item.start} onChange={e => setItem({ ...item, start:e.target.value })}/>
        </label>
        {event && <label className="field">Fin
          <input type="time" required aria-invalid={invalidTime} value={item.end} onChange={e => setItem({ ...item, end:e.target.value })}/>
        </label>}
      </div>
      {invalidTime && <p role="alert">El fin debe ser posterior al inicio.</p>}
      <p className="hint">Solo para esta demo. Usa datos de ejemplo.</p>
      <div className="flex flex-wrap justify-end gap-3">
        <button type="button" className="secondary" onClick={close}>Cancelar</button>
        <button type="submit" className="primary" disabled={!item.title.trim() || invalidTime}>
          {item.id ? 'Guardar cambios' : event ? 'Crear evento' : 'Crear tarea'}
        </button>
      </div>
    </form>
  </Dialog>
}

function normalized(text: string) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
}
export function Finder({ alerts, items, today, now, edit, close, clock, openModule }: {
  alerts: boolean, items: Item[], today: string, now: string, edit: (item: Item) => void, close: () => void,
  clock: Profile['clock'], openModule: (item: ModuleInfo) => void
}) {
  const [search, setSearch] = useState('')
  const modules = !alerts && search.trim() ? findModules(search) : []
  const matches = items.filter(item => alerts ?
    item.date === today && !item.done && (item.type === 'task' || item.end > now)
    : normalized(item.title + ' ' + item.area).includes(normalized(search)))
    .sort((a,b) => a.date.localeCompare(b.date) || byTime(a,b))
  return <Dialog title={alerts ? 'Recordatorios de hoy' : 'Buscar'} close={close}>
    {!alerts && <label className="search-input"><Search size={19}/>
      <input aria-label="Buscar módulos, tareas o eventos" data-initial-focus type="search" autoComplete="off"
        placeholder="Módulos, tareas o eventos" value={search} onChange={e => setSearch(e.target.value)}
        onKeyDown={e => {
          if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
          e.preventDefault()
          if (modules[0]) openModule(modules[0])
          else if (matches[0]) edit(matches[0])
        }}/></label>}
    <div className="results">
      {modules.map(module => <button key={module.id} onClick={() => openModule(module)}>
        <ModuleIcon item={module}/>
        <span><span className="item-title">{module.title}</span>
          <span className="item-meta">Módulo · {module.links.length ? 'En la demo' : 'En diseño'}</span>
        </span>
      </button>)}
      {matches.map(item => <button key={item.id} onClick={() => edit(item)}>
        {item.type === 'event' ? <CalendarDays size={19}/> : <CircleCheckBig size={19}/>}
        <span>
          <span className="item-title">{item.title}</span>
          <span className="item-meta">
            {item.date === today ? 'Hoy' : displayDate(item.date, { day:'numeric', month:'short' })}
            {item.start && ' · ' + formatTime(item.start,clock)}{item.done && ' · Completada'}
          </span>
        </span>
        <AreaLabel area={item.area} iconOnly/>
      </button>)}
      {!matches.length && !modules.length && <Empty title={alerts ? 'Todo al día' : 'Sin coincidencias'}/>}
    </div>
  </Dialog>
}
