import { useState } from 'react'
import {
  Box, Boxes, BriefcaseBusiness, CalendarRange, Cpu, Dumbbell, GraduationCap,
  LayoutDashboard, Plane, Salad, Search, Settings2, Target, Wallet, type LucideIcon
} from 'lucide-react'
import catalog from './catalog.json'
import { areas, type Area } from './demo'
import { Dialog, routes, type Page } from './ui'

export type ModuleInfo = typeof catalog[number]
type Navigate = (page: Page, area?: Area) => void
const icons: Record<string, LucideIcon> = {
  hoy: LayoutDashboard, planificacion: CalendarRange, configuracion: Settings2,
  entrenamiento: Dumbbell, nutricion: Salad, universidad: GraduationCap,
  trabajo: BriefcaseBusiness, ingenieria: Boxes, 'impresion-3d': Box,
  aviacion: Plane, finanzas: Wallet, objetivos: Target, homelab: Cpu
}
const groups = [...new Set(catalog.map(m => m.group))]
const shortcuts = ['entrenamiento', 'nutricion', 'impresion-3d']
export const quickLinks = shortcuts.map(id => catalog.find(m => m.id === id)!)
export function ModuleIcon({ item }: {item: ModuleInfo}) {
  const Icon = icons[item.id]
  return <span className={'module-icon module-' + item.id} aria-hidden="true"><Icon/></span>
}
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
export function findModules(query: string) {
  const key = normalize(query)
  return catalog.filter(item => normalize([
    item.title, item.summary, item.group, ...item.sections.flat()
  ].join(' ')).includes(key))
}

const filters = ['Todos', 'En la demo', 'En diseño']
export function ModulesPage({ open }: {open: (entry: ModuleInfo) => void}) {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState('')
  const [filter, setFilter] = useState(0)
  const result = findModules(query).filter(m =>
    (!group || group === m.group) && (!filter || Boolean(m.links.length) === (filter === 1)))
  return <section className="directory">
    <div className="page-title">
      <h1>Módulos</h1>
      <label className="search-input">
        <Search size={19}/>
        <input type="search" aria-label="Buscar módulos" autoComplete="off" value={query}
          onChange={e => setQuery(e.target.value)} placeholder="Buscar módulos o funciones"/>
      </label>
    </div>
    <div className="catalog-filters">
      <div className="segmented" role="group" aria-label="Disponibilidad">
        {filters.map((title,i) => <button key={title} aria-pressed={filter === i} onClick={() => setFilter(i)}>{title}</button>)}
      </div>
      <p aria-live="polite">{result.length} de {catalog.length} módulos</p>
      <span className="select-wrap">
        <select aria-label="Grupo de módulos" value={group} onChange={e => setGroup(e.target.value)}>
          <option value="">Todos los grupos</option>
          {groups.map(g => <option key={g}>{g}</option>)}
        </select>
      </span>
    </div>
    <div className="module-grid">
      {result.map(item => <button className="panel module-card" key={item.id}
        aria-label={'Explorar ' + item.title} aria-haspopup="dialog" onClick={() => open(item)}>
        <span className="module-top">
          <ModuleIcon item={item}/>
          <span className={item.links.length ? 'availability live-demo' : 'availability'}>
            {item.links.length ? 'En la demo' : 'En diseño'}
          </span>
        </span>
        <strong>{item.title}</strong>
        <span className="description">{item.summary}</span>
      </button>)}
    </div>
    {!result.length && <div className="panel empty">
      <Search size={25}/><p>Sin coincidencias</p>
      <button className="secondary" onClick={() => { setFilter(0); setGroup(''); setQuery('') }}>Mostrar todos los módulos</button>
    </div>}
  </section>
}

export function ModuleSheet({ item, navigate, close }: {
  item: ModuleInfo, navigate: Navigate, close: () => void
}) {
  const area = areas.find(a => a === item.area)
  return <Dialog title={item.title} close={close}>
    <div className="module-intro">
      <ModuleIcon item={item}/>
      <div><b>{item.group}</b>
        <p>{item.links.length ? 'Disponible en la demo' : 'En diseño · Fase ' + item.stage}</p>
      </div>
    </div>
    <div className="module-sections">
      <h3>{item.links.length ? 'Funciones y próximos pasos' : 'Funciones previstas'}</h3>
      {item.sections.map(([title, text]) => <div key={title}>
        <strong>{title}</strong>
        <p>{text}</p>
      </div>)}
    </div>
    <div className="module-actions">
      {item.links.map((key, index) => {
        const page = key as Page
        return <button key={page} className={index ? 'secondary' : 'primary'}
          onClick={() => navigate(page)}>Abrir {routes[page].name}</button>
      })}
      {area && <button className="secondary" onClick={() => navigate('tareas', area)}>Ver tareas de {area}</button>}
      {!item.links.length && <button className="text-button" onClick={() => navigate('modulos')}>Todos los módulos</button>}
    </div>
  </Dialog>
}
