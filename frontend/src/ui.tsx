import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import {
  Boxes, CalendarDays, Check, CircleCheckBig, Clock3, Dumbbell, Flag, GraduationCap,
  LayoutDashboard, LayoutGrid, Settings2, UserRound, X, type LucideIcon
} from 'lucide-react'
import { areas, formatTime, type Area, type Item, type Profile } from './demo'

export const routes = {
  hoy: { name: 'Hoy', icon: LayoutDashboard },
  tareas: { name: 'Tareas', icon: CircleCheckBig },
  calendario: { name: 'Calendario', icon: CalendarDays },
  modulos: { name: 'Módulos', icon: LayoutGrid },
  configuracion: { name: 'Configuración', icon: Settings2 }
}
export type Page = keyof typeof routes
export const pages = Object.keys(routes) as Page[]
const areaIcon: Record<Area, LucideIcon> = {
  Universidad: GraduationCap, Proyectos: Boxes, Entrenamiento: Dumbbell, Personal: UserRound
}
export const areaClass = (area: Area) => 'area-' + areas.indexOf(area)
export function AreaLabel({ area, iconOnly = false }: {area: Area, iconOnly?: boolean}) {
  const Icon = areaIcon[area]
  return <span className={'area-label ' + areaClass(area)}>
    <Icon aria-hidden="true" />{!iconOnly && area}
  </span>
}

export function Brand() {
  const gradient = useId()
  return <span className="brand">
    <svg width="52" height="48" viewBox="0 0 54 50" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={gradient} x1="6" y1="8" x2="34" y2="46" gradientUnits="userSpaceOnUse">
          <stop stopColor="#f5efff"/><stop offset=".55" stopColor="#c4a3ff"/><stop offset="1" stopColor="#7a42ff"/>
        </linearGradient>
      </defs>
      <path d="M6 44 28 3l16 34-15-9-10 8 9-21Z" fill={'url(#' + gradient + ')'}/>
      <path d="M40 17C59 12 52 22 32 33S-1 47 4 38c1-2 5-5 9-7"
        stroke={'url(#' + gradient + ')'} strokeWidth="2.6" strokeLinecap="round"/>
      <path d="m42 3 1.2 4.2L47 9l-3.8 1.3L42 15l-1.4-4.7L37 9l3.6-1.8Z" fill="#e0ccff"/>
    </svg>
    <span className="brand-type">ZENITH<span>CORTEX</span></span>
  </span>
}

export function Dialog({ title, children, close }: {
  title: string, children: ReactNode, close: () => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  // Cerrar antes de desmontar permite al navegador devolver el foco al botón de origen.
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    dialog.querySelector<HTMLElement>('[data-initial-focus]')?.focus()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={event => {
    event.preventDefault()
    close()
  }} onClick={event => { if (event.target === ref.current) close() }}>
    <div className="dialog-inner">
      <div className="flex items-center justify-between gap-3">
        <h2 id="dialog-title">{title}</h2>
        <button className="icon-button" onClick={close} aria-label="Cerrar"><X/></button>
      </div>
      {children}
    </div>
  </dialog>
}

export type ItemActions = {
  clock: Profile['clock']
  edit: (item: Item) => void
  toggle: (item: Item) => void
}

export function TaskRow({ item, clock, edit, toggle, date }: ItemActions & {item: Item, date?: string}) {
  return <div className={'task-row ' + (item.done ? 'completed' : '')}>
    <button className="check-target" role="checkbox" aria-checked={item.done}
      aria-label={item.title} onClick={() => toggle(item)}>
      <span>{item.done && <Check size={15} strokeWidth={3}/>}</span>
    </button>
    <button className="task-body" aria-label={'Editar ' + item.title} onClick={() => edit(item)}>
      <span className="item-title">{item.title}</span>
      <span className="item-meta">
        <AreaLabel area={item.area}/>
        {(date || item.start) && <span className="due"><Clock3/>{date && date + (item.start ? ' · ' : '')}
          {item.start && formatTime(item.start, clock)}</span>}
      </span>
      <span className={'priority ' + item.priority} title={'Prioridad ' + item.priority}>
        <Flag size={16} aria-label={'Prioridad ' + item.priority} />
      </span>
    </button>
  </div>
}

export function EventRow({ item, clock, edit, current }: Pick<ItemActions, 'clock'|'edit'> & { item: Item, current?: boolean }) {
  const start = formatTime(item.start, clock)
  return <button className={'event-row ' + areaClass(item.area)} onClick={() => edit(item)}
    aria-label={item.title + ', ' + start + ' a ' + formatTime(item.end, clock) + ', editar evento'}>
    <span className="event-time">{start}<small>{formatTime(item.end, clock)}</small></span>
    <span className="event-copy">
      <span className="item-title">{item.title}</span>
      <span className="item-meta">{item.area}
        {current && <span className="live">En curso</span>}
      </span>
    </span>
    <AreaLabel area={item.area} iconOnly/>
  </button>
}

export function Empty({ title, description }: {title: string, description?: string}) {
  return <div className="empty">
    <CircleCheckBig aria-hidden="true" size={28}/>
    <p>{title}</p>{description && <small>{description}</small>}
  </div>
}
