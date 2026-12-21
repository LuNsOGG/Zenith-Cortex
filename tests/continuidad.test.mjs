import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const leer = ruta => readFileSync(new URL('../' + ruta, import.meta.url), 'utf8')
const { tasks } = JSON.parse(leer('project/tasks.json'))
const catalogo = JSON.parse(leer('frontend/src/catalog.json'))

test('el mapa distingue el núcleo de las propuestas y conserva las fichas de la demo', () => {
  const mapa = leer('project/modules.md')
  const filas = mapa.split(/\r?\n/).filter(linea => /^\| [^|]+ \| .* \| \d+\.\d+ \| [24] · .+ \|$/.test(linea))
  const nucleo = ['hoy', 'planificacion', 'configuracion']
  assert.equal(catalogo.length, 13)
  assert.equal(catalogo.length, filas.length)
  assert.equal(new Set(catalogo.map(item => item.id)).size, catalogo.length)
  for (const item of catalogo) {
    const submodulos = item.sections.map(([titulo]) => titulo).join(' · ')
    const plan = nucleo.includes(item.id) ? '2 · Núcleo' : '4 · Bajo demanda'
    assert.ok(filas.includes(['',item.title,item.group,submodulos,item.stage,plan,''].join(' | ').trim()), item.id)
    assert.ok(item.sections.every(([titulo, texto]) => titulo && texto))
    assert.ok(item.links.every(key => ['hoy','tareas','calendario','configuracion'].includes(key)))
  }
})

const buscar = id => tasks.find(t => t.id === id)
const plan = leer('project/roadmap.md').split('\n')

test('la API sigue al panel y el piloto depende del núcleo, sin ampliaciones obligatorias', () => {
  assert.ok(buscar('TASK-022').dependencies.includes('TASK-021'))
  const pasos = ['TASK-022', 'TASK-006', 'TASK-007', 'TASK-008', 'TASK-009', 'TASK-010',
    'TASK-011', 'TASK-012', 'TASK-013', 'TASK-014']
  for (const [indice, id] of pasos.entries()) {
    const tarea = buscar(id)
    assert.equal(tarea.phase, indice === 0 ? 1 : indice <= 5 ? 2 : 3, id)
    if (indice) assert.ok(tarea.dependencies.includes(pasos[indice - 1]), id)
    assert.ok(tarea.dependencies.every(dep => buscar(dep).phase <= tarea.phase), id)
  }
  for (const [etapa, id] of [['1.2', 'TASK-022'], ['2', 'TASK-006'], ['3', 'TASK-014']]) {
    assert.ok(plan.some(fila => fila.startsWith('| ' + etapa + ' ·') && fila.includes(id)), id)
  }
})

test('las antiguas revisiones se eligen de forma independiente tras el piloto', () => {
  for (let numero = 23; numero <= 29; numero++) {
    const tarea = buscar('TASK-0' + numero)
    const clave = '1.' + (numero - 20)
    assert.equal(tarea.phase, 4)
    assert.equal(tarea.demo_stage, clave)
    assert.deepEqual(tarea.dependencies, ['TASK-014'], tarea.id)
    assert.ok(plan.some(fila => fila.includes('| ' + clave + ' | ' + tarea.id + ' |')), tarea.id)
    assert.ok(catalogo.some(item => item.stage === clave && !item.links.length), clave)
  }
})

test('la guía usa los colores reales de los dos temas', () => {
  const guia = leer('docs/design/README.md')
  const estilos = leer('frontend/src/style.css')
  const filas = [...guia.matchAll(/\| `(--[\w-]+)` \| `(#[a-f0-9]+)` \| `(#[a-f0-9]+)` \|/g)]
  assert.ok(filas.length >= 8)
  const [oscuro, claro] = estilos.replaceAll(':white;', ':#ffffff;').split('.app.light {')
  for (const [, nombre, base, alterno] of filas) {
    assert.ok(oscuro.includes(nombre + ':' + base + ';'), nombre)
    assert.ok(claro.includes(nombre + ':' + alterno + ';'), nombre)
  }
})
