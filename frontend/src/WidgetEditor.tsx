import { useState } from 'react'
import {
  ArrowDown, ArrowUp, CalendarDays, CalendarRange, ChartNoAxesColumn, Check,
  Columns2, ListChecks, RotateCcw, Rows2
} from 'lucide-react'
import { Dialog } from './ui'

const widgets = {
  daily: { title: 'Tareas de hoy', Icon: ListChecks, options: { priority: 'Por prioridad', time: 'Por hora' } },
  agenda: { title: 'Agenda', Icon: CalendarDays, options: { week: 'Semana', today: 'Solo hoy' } },
  areas: { title: 'Avance por área', Icon: ChartNoAxesColumn, options: { today: 'Hoy', week: 'Esta semana' } },
  upcoming: { title: 'Próximos días', Icon: CalendarRange, options: { short: '3 días', week: '7 días' } }
}
export type WidgetId = keyof typeof widgets
const ids = Object.keys(widgets) as WidgetId[]
export type Dashboard = {
  visible: WidgetId[]
  columns: 1 | 2
  options: { [K in WidgetId]: keyof typeof widgets[K]['options'] }
}
export const initialDashboard: Dashboard = {
  visible: ['daily', 'agenda'],
  columns: 2,
  options: { daily: 'priority', agenda: 'week', areas: 'today', upcoming: 'week' }
}

export function WidgetTitle({ id }: { id: WidgetId }) {
  const { title, Icon } = widgets[id]
  return <h2><Icon/>{title}</h2>
}

function Preview({ draft }: { draft: Dashboard }) {
  return <div className="widget-preview" aria-hidden="true">
    <div className="preview-hero"><span/><i/></div>
    <div className={'widget-grid columns-' + draft.columns}>
      {draft.visible.map(id => {
        const { title, Icon } = widgets[id]
        return <div key={id} className="mini-widget" data-widget={id}>
          <Icon size={16}/>{title}
        </div>
      })}
    </div>
    {!draft.visible.length && <p>Sin widgets</p>}
  </div>
}

export function WidgetEditor({ layout, apply, close }: {
  layout: Dashboard, apply: (next: Dashboard) => void, close: () => void
}) {
  const [draft, setDraft] = useState(layout)
  const [notice, announce] = useState('')
  const { visible, columns, options } = draft
  const ordered = [...visible, ...ids.filter(id => !visible.includes(id))]

  function toggle(id: WidgetId) {
    const show = !visible.includes(id)
    setDraft({ ...draft, visible: show ? [...visible, id] : visible.filter(key => key !== id) })
    announce(widgets[id].title + (show ? ' en la posición ' + (visible.length + 1) : ' fuera del panel'))
  }
  function move(index: number, step: number) {
    const to = index + step
    if (to < 0 || to >= visible.length) return
    const next = [...visible]
    const id = visible[index]
    next[index] = visible[to]
    next[to] = id
    setDraft({ ...draft, visible: next })
    announce(widgets[id].title + ', posición ' + (to + 1) + ' de ' + visible.length)
  }

  return <Dialog title="Personalizar Hoy" close={close}>
    <div className="widget-editor">
      <div className="widget-choices">
        <div className="widget-heading">
          <h3>Widgets</h3>
          <span>{visible.length} de {ids.length} visibles</span>
        </div>
        <ol>
          {ordered.map((id, index) => {
            const { Icon, title, options: choices } = widgets[id]
            const shown = index < visible.length
            return <li key={id} className="widget-choice" data-widget={id}>
              <span className="widget-icon"><Icon size={19} aria-hidden="true"/></span>
              <div className="widget-name">
                <strong>{title}</strong>
                {shown ? <span className="select-wrap">
                  <select aria-label={'Configurar ' + title} value={options[id]}
                    onChange={e => setDraft({ ...draft, options: { ...options, [id]: e.target.value } })}>
                    {Object.entries(choices).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
                  </select>
                </span> : <small>Oculto</small>}
              </div>
              {shown && <>
                <button className="icon-button" aria-disabled={index === 0} onClick={() => move(index, -1)}
                  aria-label={'Subir ' + title} title="Subir"><ArrowUp/></button>
                <button className="icon-button" aria-disabled={index === visible.length - 1} onClick={() => move(index, 1)}
                  aria-label={'Bajar ' + title} title="Bajar"><ArrowDown/></button>
              </>}
              <button className="widget-switch" role="switch" aria-label={title} aria-checked={shown}
                title={(shown ? 'Ocultar ' : 'Mostrar ') + title} onClick={() => toggle(id)}><span/></button>
            </li>
          })}
        </ol>
        <p className="sr-only" role="status">{notice}</p>
      </div>
      <div className="widget-distribution">
        <h3>Distribución en escritorio</h3>
        <div className="segmented" role="group" aria-label="Distribución en escritorio">
          <button aria-pressed={columns === 2} onClick={() => setDraft({ ...draft, columns: 2 })}>
            <Columns2/>Dos columnas
          </button>
          <button aria-pressed={columns === 1} onClick={() => setDraft({ ...draft, columns: 1 })}>
            <Rows2/>Una columna
          </button>
        </div>
        <Preview draft={draft}/>
        <p>En el celular se muestra una columna.</p>
      </div>
    </div>
    <div className="widget-footer">
      <button className="text-button" onClick={() => {
        setDraft(initialDashboard)
        announce('Vista inicial seleccionada. Pulsa Aplicar para confirmar.')
      }}><RotateCcw size={16}/>Restablecer</button>
      <button className="secondary" onClick={close}>Cancelar</button>
      <button className="primary" onClick={() => apply(draft)}><Check/>Aplicar</button>
    </div>
  </Dialog>
}
