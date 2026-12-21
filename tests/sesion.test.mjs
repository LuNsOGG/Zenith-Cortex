import test from 'node:test'
import assert from 'node:assert/strict'
import { actualizarBloque, resumen, verificarReparto } from '../scripts/sesion.mjs'

const roles = ['cortex_frontend', 'cortex_qa']
const tarea = (id, owner, write_paths) => ({ id, owner, write_paths, status: 'in_progress' })

test('detecta carpetas anidadas y rutas equivalentes en Windows', () => {
  const a = tarea('A', roles[0], ['frontend/src'])
  const b = tarea('B', roles[1], ['Frontend\\src\\./Hoy.tsx'])
  assert.throws(() => verificarReparto([a,b], roles), /solapadas/)
  assert.throws(() => verificarReparto([b,a], roles), /solapadas/)
  assert.doesNotThrow(() => verificarReparto([a,{...b, write_paths:['frontend/src-test']}], roles))
  assert.doesNotThrow(() => verificarReparto([a,{...b, write_paths:[]}], roles))
})

test('rechaza encargos sin perfil o fuera del proyecto', () => {
  assert.throws(() => verificarReparto([tarea('A', 'otro', [])], roles), /owner/)
  for (const ruta of ['../algo', 'C:\\equipo', '/tmp', '.', '**/*.tsx']) {
    assert.throws(() => verificarReparto([tarea('A', roles[0], [ruta])], roles), /relativas/)
  }
})

test('conserva notas y saltos de línea, incluso al repetir un cierre', () => {
  const antes = 'Nota\r\n<!-- inicio:sesion -->\r\nestado\r\n<!-- fin:sesion -->\r\nPendiente'
  const nuevo = actualizarBloque(antes, 'A\nB')
  assert.equal(nuevo, antes.replace('estado','A\r\nB'))
  assert.equal(actualizarBloque(nuevo,'A\nB'),nuevo)
  assert.throws(() => actualizarBloque(antes+antes, 'X'), /delimitadores/)
  assert.throws(() => actualizarBloque('notas', 'X'), /delimitadores/)
})

test('si coinciden las fechas de cierre, muestra la fase más avanzada', () => {
  const cierre = { status:'done', updated_at:'2026-12-20', validation:[] }
  const documento = resumen('0.2.0', [
    { ...cierre, id:'TASK-006', phase:2, title:'API local' },
    { ...cierre, id:'TASK-030', phase:1, title:'Plan' }
  ])
  assert.match(documento,/TASK-006/)
  assert.doesNotMatch(documento,/TASK-030/)
})

test('expone bloqueos y nunca ofrece tareas con dependencias pendientes', () => {
  const documento = resumen('0.1.1', [
    { id:'TASK-001', status:'blocked', phase:1, title:'Revisión pendiente' },
    { id:'TASK-002', status:'ready', stage:'1.2', title:'Panel', dependencies:['TASK-001'] },
    { id:'TASK-003', status:'ready', phase:1, title:'Revisión local', dependencies:[] }
  ])
  assert.match(documento,/Revisión pendiente/)
  assert.doesNotMatch(documento,/TASK-002/)
  assert.match(documento,/TASK-003/)
})
