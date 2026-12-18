import assert from 'node:assert/strict'
import test from 'node:test'
import { validarTrazabilidad } from '../scripts/validar-proyecto.mjs'

// Las pruebas cambian solo copias en memoria. Ningún caso escribe en project/.
const requisitos = `| ID | Requisito | Prioridad | Criterio | Estado | Prueba |
| --- | --- | --- | --- | --- | --- |
| FR-001 | Ejemplo | P0 | Resultado observable | Pendiente | TEST-001 |`

const pruebas = `| ID | Entorno | Procedimiento |
| --- | --- | --- |
| TEST-001 | Local | Comprobar ejemplo |`

function tarea(id, datos = {}) {
  return {
    id,
    phase: 0,
    title: 'Ejemplo',
    description: 'Caso aislado',
    module: 'project',
    priority: 'P0',
    status: 'backlog',
    dependencies: [],
    requirement_ids: ['FR-001'],
    acceptance_criteria: ['Resultado observable'],
    validation: [],
    updated_at: '2026-12-18',
    ...datos
  }
}

function validar(tasks, catalogo = requisitos, casos = pruebas) {
  return validarTrazabilidad({ schema_version: 1, tasks }, catalogo, casos)
}

test('admite el cierre con evidencia y desbloquea una dependencia cumplida', () => {
  const tareas = [
    tarea('TASK-001', { status: 'done', validation: ['TEST-001 · Ejemplo comprobado en local'] }),
    tarea('TASK-002', { status: 'ready', dependencies: ['TASK-001'] })
  ]
  assert.deepEqual(validar(tareas, requisitos.replace('Pendiente', 'Verificado')),
    { tareas: 2, requisitos: 1, pruebas: 1 })
})

test('detecta identificadores de tarea y de requisito duplicados', () => {
  const primera = tarea('TASK-001')
  assert.throws(() => validar([primera, primera]), /duplicado/)
  assert.throws(() => validar([primera], requisitos + '\n' + requisitos), /duplicado/)
})

test('detecta referencias inexistentes entre tareas, requisitos y pruebas', () => {
  assert.throws(() => validar([tarea('TASK-001', { requirement_ids: ['SEC-999'] })]), /requisito desconocido/)
  assert.throws(() => validar([tarea('TASK-001', { dependencies: ['TASK-999'] })]), /dependencia desconocida/)
  assert.throws(() => validar([tarea('TASK-001')], requisitos.replace('TEST-001', 'TEST-999')), /prueba desconocida/)
})

test('detecta requisitos sin tarea y pruebas sin requisito', () => {
  assert.throws(() => validar([]), /Requisito sin tarea/)
  const extras = pruebas + '\n| TEST-002 | Local | Sin asignar |'
  assert.throws(() => validar([tarea('TASK-001')], requisitos, extras), /Prueba sin requisito/)
})

test('detecta ciclos aun si el trabajo no ha empezado', () => {
  const tareas = [
    tarea('TASK-001', { dependencies: ['TASK-002'] }),
    tarea('TASK-002', { dependencies: ['TASK-001'] })
  ]
  assert.throws(() => validar(tareas), /Ciclo/)
})

test('rechaza trabajo listo con una dependencia pendiente', () => {
  const segunda = tarea('TASK-002', { status: 'ready', dependencies: ['TASK-001'] })
  assert.throws(() => validar([tarea('TASK-001'), segunda]), /dependencia pendiente/)
})

test('impide registrar cierres o verificaciones sin referencias de evidencia', () => {
  assert.throws(() => validar([tarea('TASK-001', { status: 'done' })]), /cierre sin evidencia/)
  assert.throws(() => validar([tarea('TASK-001')], requisitos.replace('Pendiente', 'Verificado')), /falta evidencia/)
})

test('rechaza estados, fechas y criterios inválidos', () => {
  assert.throws(() => validar([tarea('TASK-001', { status: 'desconocido' })]), /estado o prioridad/)
  assert.throws(() => validar([tarea('TASK-001', { updated_at: '2026-02-30' })]), /fecha inválida/)
  assert.throws(() => validar([tarea('TASK-001', { acceptance_criteria: [] })]), /faltan requisitos o criterios/)
})
