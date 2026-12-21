import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Bell, FlaskConical, Globe2, ListFilter, PanelLeft, Search } from 'lucide-react'
import { areas, demoData, displayName, formatTime, localClock, type Area, type Item, type Mode, type Profile } from './demo'
import { AreaLabel, Brand, Dialog, pages, routes, type Page } from './ui'
import { CalendarPage, ScenarioPicker, SettingsPage, TasksPage, type ViewProps } from './Pages'
import { Editor, Finder } from './Dialogs'
import { Today } from './Today'
import { initialDashboard, WidgetEditor } from './WidgetEditor'
import { ModuleIcon, ModuleSheet, ModulesPage, quickLinks, type ModuleInfo } from './Modules'
import './style.css'

type Overlay = 'search' | 'alerts' | 'demo' | 'areas' | 'widgets' | Item | { module: ModuleInfo } | null
function currentPage(): Page {
  return pages.find(p => p === location.hash.slice(1)) ?? 'hoy'
}

function LocalTime({ clock }: { clock: Profile['clock'] }) {
  const [current, setCurrent] = useState(localClock)
  useEffect(() => {
    const timer = setInterval(() => setCurrent(localClock()), 1000)
    return () => clearInterval(timer)
  }, [])
  const time = formatTime(current.time, clock).split(' ')
  return <div className="clock">
    <div className="clock-label"><Globe2 size={15}/> Ciudad de México</div>
    <time>{time[0]}<span>:{current.seconds}</span>{time[1] && <small> {time[1]}</small>}</time>
  </div>
}

function App() {
  const [page, setPage] = useState(currentPage)
  const [compact, setCompact] = useState(false)
  const [clock, setClock] = useState(localClock)
  const { date: today, time: now } = clock
  const [items, setItems] = useState(() => demoData(today))
  const [blank, setBlank] = useState<Item[]>([])
  const [mode, setMode] = useState<Mode>('normal')
  const [selected, select] = useState(today)
  const [area, setArea] = useState<Area | ''>('')
  const [overlay, setOverlay] = useState<Overlay>(null)
  const [layout, setLayout] = useState(initialDashboard)
  const [profile, change] = useState<Profile>({ name: displayName, theme: 'dark', clock: '24' })
  const [message, setMessage] = useState('')
  const visible = mode === 'empty' ? blank : items
  const dailyTasks = visible.filter(i => i.type === 'task' && i.date === today)
  const pending = visible.filter(i => i.type === 'task' && !i.done)
  const name = profile.name.trim() || displayName

  useEffect(() => {
    const timer = setInterval(() => setClock(localClock()), 15000)
    const onHash = () => { setOverlay(null); setArea(''); setPage(currentPage()) }
    const shortcuts = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOverlay(open => open ?? 'search')
      }
    }
    window.addEventListener('hashchange', onHash)
    document.addEventListener('keydown', shortcuts)
    return () => {
      clearInterval(timer)
      window.removeEventListener('hashchange', onHash)
      document.removeEventListener('keydown', shortcuts)
    }
  }, [])
  useEffect(() => {
    document.title = routes[page].name + ' · Zenith Cortex'
    window.scrollTo(0, 0)
  }, [page])
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(''), 2300)
    return () => clearTimeout(timer)
  }, [message])

  function navigate(next: Page, filter: Area | '' = '') {
    setOverlay(null)
    setArea(filter)
    setPage(next)
    if (location.hash !== '#' + next) history.pushState(null, '', '#' + next)
    window.scrollTo(0, 0)
  }
  const openModule = (module: ModuleInfo) => setOverlay({ module })
  const close = () => setOverlay(null)
  const customize = () => setOverlay('widgets')
  function onMode(next: Mode) {
    setMode(next)
    close()
    navigate('hoy')
  }
  function save(item: Item) {
    const update = mode === 'empty' ? setBlank : setItems
    const exists = visible.some(other => other.id === item.id)
    update(previous => exists ? previous.map(other => other.id === item.id ? item : other) : [...previous, item])
    if (page === 'calendario' || item.type === 'event') select(item.date)
    setMessage(exists ? 'Cambios guardados en la demo' : item.type === 'task' ? 'Tarea creada' : 'Evento creado')
    close()
  }
  const view: ViewProps = {
    today, now, items: visible, clock: profile.clock, edit: setOverlay, toggle: item => save({ ...item, done: !item.done }),
    create: (type, date, area = 'Personal') => setOverlay({
      id:'', title:'', date, type, done:false, priority:'Media', area,
      start:type === 'event' ? '10:00' : '', end:type === 'event' ? '11:00' : ''
    })
  }
  function pageButton(key: Page, mobile = false) {
    const { icon: Icon, name: label } = routes[key]
    return <button key={key} className="nav-item" aria-current={page === key ? 'page' : undefined}
      aria-label={label} title={label} onClick={() => navigate(key)}>
      <Icon aria-hidden="true"/><span>{mobile && key === 'configuracion' ? 'Ajustes' : label}</span>
      {key === 'tareas' && !!pending.length && <span className="counter">{pending.length}</span>}
    </button>
  }

  return <div className={'app ' + profile.theme + (compact ? ' compact' : '')}>
    <a className="skip" href="#contenido" onClick={e => { e.preventDefault(); document.getElementById('contenido')?.focus() }}>Saltar al contenido</a>
    <aside className="sidebar">
      <Brand/>
      <nav aria-label="Navegación principal">
        <p className="nav-caption">Principal</p>
        {pages.filter(key => key !== 'configuracion').map(key => pageButton(key))}
      </nav>
      <nav aria-label="Accesos rápidos" className="areas">
        <p className="nav-caption">Acceso rápido</p>
        {quickLinks.map(item => <button key={item.id} className="nav-item" title={item.title} aria-label={item.title}
          aria-haspopup="dialog" onClick={() => openModule(item)}>
          <ModuleIcon item={item}/><span>{item.title}</span>
        </button>)}
        <button className="nav-item" aria-label="Tareas por área" title="Tareas por área"
          aria-haspopup="dialog" onClick={() => setOverlay('areas')}>
          <ListFilter/><span>Tareas por área</span>
        </button>
      </nav>
      <div className="side-bottom">
        <LocalTime clock={profile.clock}/>
        {pageButton('configuracion')}
      </div>
    </aside>
    <div className={'workspace ' + (page === 'hoy' ? 'home' : '')}>
      <div className="sky" aria-hidden="true"/>
      <div className="container-main">
        <header className="topline">
          <div className="section-title">
            <button className="icon-button" aria-label={compact ? 'Expandir menú' : 'Contraer menú'}
              aria-expanded={!compact} onClick={() => setCompact(!compact)}><PanelLeft/></button>
            <span>{routes[page].name}</span>
          </div>
          <div className="small-brand"><Brand/></div>
          <button className="demo-button" onClick={() => setOverlay('demo')} aria-label="Modo demo">
            <FlaskConical size={14}/><span>Demo</span>
          </button>
          <div className="tools">
            <button className="search-button" aria-label="Buscar" onClick={() => setOverlay('search')}>
              <Search size={18}/><span>Buscar</span><kbd>Ctrl K</kbd>
            </button>
            <button className="bell" aria-label="Recordatorios" onClick={() => setOverlay('alerts')}>
              <Bell size={20}/>{dailyTasks.some(i => !i.done) && <i/>}
            </button>
            <button className="avatar" aria-label="Preferencias del perfil" onClick={() => navigate('configuracion')}>
              {name.slice(0,1).toUpperCase()}
            </button>
          </div>
        </header>
        <main id="contenido" tabIndex={-1}>
          {page === 'hoy' && <Today {...view} name={name} mode={mode} onMode={onMode} layout={layout} customize={customize}
            allTasks={() => navigate('tareas')} calendar={date => { select(date); navigate('calendario') }}/>}
          {page === 'tareas' && <TasksPage {...view} area={area} setArea={setArea}/>}
          {page === 'calendario' && <CalendarPage {...view} selected={selected} select={select}/>}
          {page === 'modulos' && <ModulesPage open={openModule}/>}
          {page === 'configuracion' && <SettingsPage profile={profile} change={change} mode={mode} onMode={onMode} customize={customize}/>}
        </main>
      </div>
    </div>
    <nav className="mobile-bar" aria-label="Navegación móvil">{pages.map(key => pageButton(key, true))}</nav>
    {overlay === 'widgets' && <WidgetEditor layout={layout} close={close} apply={next => {
      setLayout(next)
      setMessage('Vista aplicada. Se reinicia al recargar.')
      close()
    }}/>}
    {overlay === 'areas' && <Dialog title="Tareas por área" close={close}>
      <div className="area-choices">
        {areas.map(key => <button key={key} aria-label={'Tareas de ' + key}
          onClick={() => navigate('tareas', key)}><AreaLabel area={key}/></button>)}
      </div>
    </Dialog>}
    {overlay === 'demo' && <Dialog title="Modo demo" close={close}>
      <p className="hint">Datos de ejemplo. Los cambios duran hasta que recargues la página. Elige una vista para el panel de hoy.</p>
      <ScenarioPicker mode={mode} onChange={onMode}/>
    </Dialog>}
    {(overlay === 'search' || overlay === 'alerts') && <Finder alerts={overlay === 'alerts'} {...view} close={close} openModule={openModule}/>}
    {overlay && typeof overlay === 'object' && ('module' in overlay
      ? <ModuleSheet item={overlay.module} navigate={navigate} close={close}/>
      : <Editor initial={overlay} close={close} save={save}/>)}
    <div role="status" className={'toast' + (message ? ' show' : '')}>{message}</div>
  </div>
}

createRoot(document.getElementById('root')!).render(<App/>)
