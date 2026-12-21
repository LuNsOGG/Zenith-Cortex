import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const raiz = fileURLToPath(new URL('../', import.meta.url))
const leer = ruta => readFileSync(resolve(raiz, ruta), 'utf8')
const git = (...args) => execFileSync('git', args, { cwd: raiz, encoding: 'utf8' })
const prioridades = ['P0', 'P1', 'P2']
const estados = ['backlog', 'ready', 'in_progress', 'blocked', 'review', 'done']
const texto = valor => typeof valor === 'string' && valor.trim().length > 0

function exigir(condicion, mensaje) {
  if (!condicion) throw new Error(mensaje)
}

// Cada fila del catálogo usa el ID como primera celda y la prueba como última.
function filas(markdown, patron, columnas) {
  const tabla = new Map()
  let enCatalogo = false
  for (const linea of markdown.split(/\r?\n/)) {
    if (!linea.startsWith('|')) {
      enCatalogo = false
      continue
    }
    const celdas = linea.split('|').slice(1, -1).map(c => c.trim())
    const [id, ...campos] = celdas
    if (id === 'ID') {
      enCatalogo = true
      continue
    }
    if (!enCatalogo || /^-+$/.test(id)) continue
    exigir(patron.test(id) && celdas.length === columnas && campos.every(texto),
      'Fila de catálogo inválida: ' + linea)
    exigir(!tabla.has(id), 'ID duplicado: ' + id)
    tabla.set(id, campos)
  }
  exigir(tabla.size > 0, 'Catálogo vacío')
  return tabla
}

export function validarTrazabilidad(registro, requisitosMd, pruebasMd) {
  const requisitos = filas(requisitosMd, /^(FR|NFR|SEC|INT)-\d{3}$/, 6)
  const pruebas = filas(pruebasMd, /^TEST-\d{3}$/, 3)
  const pruebasPorRequisito = new Map()
  const asociadas = new Set()
  for (const [id, [, prioridad, , estado, referencias]] of requisitos) {
    exigir(prioridades.includes(prioridad), id + ': prioridad inválida')
    exigir(['Pendiente', 'Verificado', 'Aplazado'].includes(estado), id + ': estado inválido')
    const ids = referencias.split(',').map(s => s.trim())
    for (const ref of ids) {
      exigir(pruebas.has(ref), id + ': prueba desconocida ' + ref)
      asociadas.add(ref)
    }
    pruebasPorRequisito.set(id, ids)
  }
  for (const id of pruebas.keys()) exigir(asociadas.has(id), 'Prueba sin requisito: ' + id)

  exigir(registro.schema_version === 1 && Array.isArray(registro.tasks), 'Formato de tareas inválido')
  const tareas = new Map()
  const cubiertos = new Set()
  const evidencias = new Set()
  for (const tarea of registro.tasks) {
    const { id, phase, status, priority, updated_at } = tarea
    exigir(/^TASK-\d{3}$/.test(id) && !tareas.has(id), 'ID de tarea inválido o duplicado: ' + id)
    exigir(Number.isInteger(phase) && phase >= 0, id + ': fase inválida')
    exigir(estados.includes(status) && prioridades.includes(priority), id + ': estado o prioridad inválidos')
    exigir([tarea.title, tarea.description, tarea.module].every(texto), id + ': faltan campos de texto')
    exigir(/^\d{4}-\d{2}-\d{2}$/.test(updated_at) && Number.isFinite(Date.parse(updated_at)) &&
      new Date(updated_at).toISOString().slice(0, 10) === updated_at, id + ': fecha inválida')
    for (const campo of ['dependencies', 'requirement_ids', 'acceptance_criteria', 'validation']) {
      const lista = tarea[campo]
      exigir(Array.isArray(lista) && lista.every(texto) && new Set(lista).size === lista.length,
        id + ': lista inválida en ' + campo)
    }
    exigir(tarea.requirement_ids.length && tarea.acceptance_criteria.length, id + ': faltan requisitos o criterios')
    for (const ref of tarea.requirement_ids) {
      exigir(requisitos.has(ref), id + ': requisito desconocido ' + ref)
      cubiertos.add(ref)
    }
    if (status === 'done') {
      const casos = new Set(tarea.requirement_ids.flatMap(ref => pruebasPorRequisito.get(ref)))
      const evidencia = tarea.validation.join(' ').match(/\bTEST-\d{3}\b/g) ?? []
      exigir(evidencia.length > 0 && evidencia.every(ref => casos.has(ref)),
        id + ': cierre sin evidencia de una prueba asociada')
      for (const requisito of tarea.requirement_ids) {
        for (const prueba of pruebasPorRequisito.get(requisito)) {
          if (evidencia.includes(prueba)) evidencias.add(requisito + '/' + prueba)
        }
      }
    }
    tareas.set(id, tarea)
  }
  for (const [id, [, , , estado]] of requisitos) {
    exigir(cubiertos.has(id), 'Requisito sin tarea: ' + id)
    if (estado === 'Verificado') {
      for (const prueba of pruebasPorRequisito.get(id)) {
        exigir(evidencias.has(id + '/' + prueba), id + ': falta evidencia de ' + prueba)
      }
    }
  }

  const visitadas = new Set()
  const enCurso = new Set()
  function visitar(id) {
    if (visitadas.has(id)) return
    exigir(!enCurso.has(id), 'Ciclo en las dependencias de ' + id)
    enCurso.add(id)
    const tarea = tareas.get(id)
    for (const dep of tarea.dependencies) {
      exigir(tareas.has(dep), id + ': dependencia desconocida ' + dep)
      visitar(dep)
      if (['ready', 'in_progress', 'review', 'done'].includes(tarea.status)) {
        exigir(tareas.get(dep).status === 'done', id + ': dependencia pendiente ' + dep)
      }
    }
    enCurso.delete(id)
    visitadas.add(id)
  }
  for (const id of tareas.keys()) visitar(id)
  return { tareas: tareas.size, requisitos: requisitos.size, pruebas: pruebas.size }
}

function validarDocumentos() {
  const version = leer('VERSION').trim()
  exigir(/^\d+\.\d+\.\d+$/.test(version), 'VERSION inválida')
  for (const ruta of ['README.md', 'CHANGELOG.md', 'project/status.md', 'project/roadmap.md']) {
    exigir(leer(ruta).includes(version), ruta + ': falta la versión ' + version)
  }
  const docs = git('ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', '*.md')
    .split('\0').filter(Boolean)
  let enlaces = 0
  for (const ruta of docs) {
    for (const [, destino] of leer(ruta).matchAll(/\]\(([^)\s]+)\)/g)) {
      if (/^(?:[a-z]+:|#)/i.test(destino)) continue
      const archivo = decodeURIComponent(destino.split('#')[0])
      exigir(existsSync(resolve(raiz, dirname(ruta), archivo)), ruta + ': enlace roto ' + destino)
      enlaces++
    }
  }
  console.log('TEST-001 OK · versión ' + version + ', ' + docs.length + ' documentos y ' + enlaces + ' enlaces locales')
}

function validarExclusiones() {
  // Git evalúa nombres ficticios. No se crean muestras ni se leen secretos.
  const privadas = ['.env', 'frontend/.env.local', 'secrets/ejemplo.json', 'demo.key',
    'exports/ejemplo.csv', 'pgdata/PG_VERSION', 'backups/copia.sql.gz', 'local.db',
    'backend/logs/app.log', 'frontend/node_modules/demo/index.js', 'backend/.venv/pyvenv.cfg',
    'local/postgres/desarrollo/PG_VERSION', 'local/postgres/prueba-ejemplo/prueba-reinicio.json',
    'local/postgresql-17.12-4/edb.zip']
  const publicas = ['.env.example', 'AGENTS.md', 'project/tasks.json', 'docs/security/README.md',
    'frontend/README.md', 'backend/README.md', 'scripts/validar-proyecto.mjs', 'tests/README.md',
    'backend/requirements.txt', 'backend/migrations/versions/0001_planning.py', 'backend/local.py']
  const ignoradas = new Set(git('check-ignore', '--no-index', '--', ...privadas, ...publicas).split(/\r?\n/))
  for (const ruta of privadas) exigir(ignoradas.has(ruta), 'Git no excluye ' + ruta)
  for (const ruta of publicas) {
    exigir(!ignoradas.has(ruta) && existsSync(resolve(raiz, ruta)), 'Falta o está excluido ' + ruta)
  }
  console.log('TEST-003 OK · ' + privadas.length + ' rutas privadas y ' + publicas.length + ' rutas versionables')
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try {
    validarDocumentos()
    const resultado = validarTrazabilidad(
      JSON.parse(leer('project/tasks.json')),
      leer('docs/requirements/README.md') + '\n' + leer('docs/security/README.md'),
      leer('tests/README.md')
    )
    console.log('TEST-002 OK · ' + resultado.tareas + ' tareas, ' + resultado.requisitos +
      ' requisitos y ' + resultado.pruebas + ' casos de prueba')
    validarExclusiones()
  } catch (error) {
    console.error('Verificación fallida:', error.message)
    process.exitCode = 1
  }
}
