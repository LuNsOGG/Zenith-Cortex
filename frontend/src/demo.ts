// Fuente de demostración aislada. Las ediciones viven solo en la pestaña actual.
export const areas = ['Universidad', 'Proyectos', 'Entrenamiento', 'Personal'] as const
export const prioridades = ['Alta', 'Media', 'Baja'] as const
export type Area = typeof areas[number]
export type Priority = typeof prioridades[number]
export type Mode = 'normal' | 'empty' | 'loading' | 'error'
export type Item = {
  id: string
  type: 'task' | 'event'
  title: string
  area: Area
  date: string
  start: string
  end: string
  done: boolean
  priority: Priority
}
export type Profile = { name: string, theme: 'dark' | 'light', clock: '24' | '12' }

export const displayName = 'Luis'
export const timeZone = 'America/Mexico_City'
export const pad = (n: number) => String(n).padStart(2, '0')
export function localClock() {
  const values = new Intl.DateTimeFormat('en-GB', {
    timeZone, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit'
  }).formatToParts(new Date())
  const field = (t: string) => values.find(part => part.type === t)!.value
  return {
    date: [field('year'), field('month'), field('day')].join('-'),
    time: field('hour') + ':' + field('minute'),
    seconds: field('second')
  }
}
export const asDate = (iso: string) => new Date(iso + 'T12:00:00Z')
export function shift(iso: string, days: number) {
  const d = asDate(iso)
  d.setUTCDate(d.getUTCDate() + days)
  return d.toISOString().slice(0, 10)
}
export const weekStart = (iso: string) => shift(iso, -((asDate(iso).getUTCDay() + 6) % 7))
export const daysFrom = (iso: string, n: number) => Array.from({ length: n }, (_, i) => shift(iso, i))
export const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
export function displayDate(iso: string, options: Intl.DateTimeFormatOptions = { dateStyle: 'full' }) {
  return capitalize(asDate(iso).toLocaleDateString('es-MX', { ...options, timeZone: 'UTC' }))
}
export function formatTime(time: string, clock: Profile['clock']) {
  if (!time) return 'Sin hora'
  if (clock === '24') return time
  const hour = Number(time.slice(0, 2))
  return (hour % 12 || 12) + time.slice(2) + (hour >= 12 ? ' pm' : ' am')
}
export const byTime = (a: Item, b: Item) => (a.start || '24:00').localeCompare(b.start || '24:00')
export const byPriority = (a: Item, b: Item) =>
  Number(a.done) - Number(b.done) || a.date.localeCompare(b.date)
  || prioridades.indexOf(a.priority) - prioridades.indexOf(b.priority) || byTime(a, b)

export function demoData(today: string): Item[] {
  const data: Item[] = []
  function add(day: number, title: string, area: Area, start: string, end = '', priority: Priority = 'Media', done = false) {
    data.push({ id: 'demo-' + data.length, date: shift(today, day), title, area, start, end, done,
      priority, type: end ? 'event' : 'task' })
  }
  add(0, 'Entregar reporte de aerodinámica', 'Universidad', '14:00', '', 'Alta')
  add(0, 'Revisar el diseño del PCB', 'Proyectos', '16:30', '', 'Alta')
  add(0, 'Planificar rutina de fuerza', 'Entrenamiento', '18:00')
  add(0, 'Organizar apuntes de vuelo', 'Personal', '20:00', '', 'Baja')
  add(0, 'Confirmar horario de laboratorio', 'Universidad', '08:00', '', 'Media', true)
  add(0, 'Registrar medidas de la pieza', 'Proyectos', '09:30', '', 'Alta', true)
  add(0, 'Preparar la mochila', 'Personal', '07:30', '', 'Baja', true)
  add(0, 'Dinámica de vuelo', 'Universidad', '10:00', '11:30')
  add(0, 'Revisión de prototipo', 'Proyectos', '15:00', '16:00')
  add(0, 'Sesión de gimnasio', 'Entrenamiento', '18:30', '20:00')
  add(0, 'Lectura personal', 'Personal', '21:00', '21:45')
  add(1, 'Preparar presentación de sistemas', 'Universidad', '11:30', '', 'Alta')
  add(1, 'Diseñar soporte de sensores', 'Proyectos', '17:00')
  add(1, 'Pruebas en laboratorio', 'Proyectos', '09:00', '11:00')
  add(1, 'Carrera en el parque', 'Entrenamiento', '17:30', '18:15')
  add(2, 'Planificar la próxima semana', 'Personal', '17:00', '17:30')
  add(4, 'Seminario de propulsión', 'Universidad', '11:00', '12:30')
  add(6, 'Revisión del plan de vuelo', 'Personal', '16:00', '17:00')
  add(-1, 'Mecánica orbital', 'Universidad', '09:00', '10:30')
  add(-2, 'Entrenamiento de resistencia', 'Entrenamiento', '18:00', '19:00')
  add(-3, 'Entrega de prototipo', 'Proyectos', '16:00', '17:00')
  return data
}
