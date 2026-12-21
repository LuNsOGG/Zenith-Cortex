import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { resolve, posix } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const raiz = fileURLToPath(new URL('../', import.meta.url))
const ruta = nombre => resolve(raiz, nombre)
const leer = nombre => readFileSync(ruta(nombre), 'utf8')
const inicio = '<!-- inicio:sesion -->'
const fin = '<!-- fin:sesion -->'
const activos = ['in_progress', 'review', 'blocked']
const perfiles = ['manager','architect','frontend','designer','backend','data','security','devops','qa','documentation']
const exigir = (valor, motivo) => { if (!valor) throw new Error(motivo) }

export function verificarReparto(tareas, roles) {
  const asignadas = []
  for (const tarea of tareas) {
    if (!activos.includes(tarea.status) || (tarea.owner == null && tarea.write_paths == null)) continue
    exigir(roles.includes(tarea.owner) && Array.isArray(tarea.write_paths), tarea.id + ': revisar owner y write_paths')
    for (const ruta of tarea.write_paths) {
      exigir(typeof ruta === 'string' && ruta.trim() === ruta && ruta.length > 0, tarea.id + ': ruta vacía')
      const nombre = posix.normalize(ruta.replaceAll('\\', '/')).toLowerCase().replace(/\/$/, '')
      exigir(nombre && !/^(\.\.?($|\/)|\/)/.test(nombre) && !/[:*?]/.test(nombre), tarea.id + ': usar rutas relativas sin patrones')
      for (const entrada of asignadas) {
        if ((nombre + '/').startsWith(entrada.nombre + '/') || (entrada.nombre + '/').startsWith(nombre + '/')) {
          throw new Error('Rutas solapadas entre ' + entrada.id + ' y ' + tarea.id + ' en ' + nombre)
        }
      }
      asignadas.push({ nombre, id:tarea.id })
    }
  }
}

function revisarPerfiles() {
  const nombres = perfiles.map(p => 'cortex_' + p)
  for (const nombre of nombres) {
    const documento = leer('.codex/agents/' + nombre + '.toml')
    // Comprobación del formato simple elegido para estos perfiles, sin ejecutar sus instrucciones.
    for (const campo of ['name','description','developer_instructions']) {
      const valores = documento.split(/\r?\n/).filter(linea => linea.startsWith(campo + ' = '))
      exigir(valores.length === 1, nombre + ': falta o se repite ' + campo)
      const texto = JSON.parse(valores[0].slice(campo.length + 3))
      exigir(typeof texto === 'string' && texto.trim() && (campo !== 'name' || texto === nombre),
        nombre + ': campo inválido ' + campo)
    }
  }
  return nombres
}

export function resumen(version, tareas) {
  const hechas = tareas.filter(t => t.status === 'done')
  // Al cerrar dos fases el mismo día, el orden de los IDs puede ser distinto al del plan.
  const ultima = hechas.sort((a,b) => a.updated_at.localeCompare(b.updated_at) || a.phase - b.phase).at(-1)
  const ids = new Set(hechas.map(t => t.id))
  const pendientes = tareas.filter(t => activos.includes(t.status))
  const listas = tareas.filter(t => t.status === 'ready' && t.dependencies.every(id => ids.has(id)))
  const linea = t => '- ' + t.id + ' · Etapa ' + (t.stage ?? t.phase) + ' · ' + t.title + ' (' + t.status + ')'
  return [
    '## Versión ' + version,
    '',
    '### Última entrega registrada',
    '',
    ...(ultima ? [linea(ultima), ...ultima.validation.map(e => '  - ' + e)] : ['Sin cierres registrados.']),
    '',
    '### Trabajo en curso, en revisión o bloqueado',
    '',
    ...(pendientes.length ? pendientes.map(linea) : ['Sin tareas abiertas en estos estados.']),
    '',
    '### Siguiente trabajo disponible',
    '',
    ...(listas.length ? listas.map(linea) : ['Sin tareas listas. Revisar el registro y sus dependencias.']),
    '',
    'Una tarea lista requiere que el propietario autorice su etapa.'
  ].join('\n')
}

export function actualizarBloque(documento, texto) {
  const antes = documento.split(inicio)
  const despues = documento.split(fin)
  exigir(antes.length === 2 && despues.length === 2 && antes[1].includes(fin),
    'Traspaso sin delimitadores únicos y ordenados. Se conserva el archivo.')
  const salto = documento.includes('\r\n') ? '\r\n' : '\n'
  return antes[0] + inicio + salto + texto.replaceAll('\n', salto) + salto + fin + despues[1]
}

function situacionGit() {
  if (!existsSync(ruta('.git'))) return 'Copia sin metadatos Git. No se puede comprobar la sincronización.'
  try {
    const git = (...args) => execFileSync('git', args, {cwd:raiz, encoding:'utf8'}).trimEnd()
    const [rama, ...archivos] = git('status','--short','--branch','--untracked-files=all').split(/\r?\n/)
    const sinSeguimiento = archivos.filter(l => l.startsWith('??')).length
    return [rama, archivos.length + ' rutas con cambios locales, ' + sinSeguimiento + ' sin seguimiento.',
      'Comparación local. No se consultó el servidor remoto.'].join('\n')
  } catch {
    return 'No fue posible leer Git. Verificar los cambios locales antes de sincronizar.'
  }
}

function ejecutar() {
  const [accion = 'inicio', ...opciones] = process.argv.slice(2)
  exigir(['inicio','verificar','cierre'].includes(accion) &&
    opciones.every(o => o === '--interfaz') && !(accion === 'inicio' && opciones.length),
    'Uso: node scripts/sesion.mjs [inicio | verificar | cierre] [--interfaz]')
  const version = leer('VERSION').trim()
  const {tasks} = JSON.parse(leer('project/tasks.json'))
  const informe = resumen(version, tasks)
  const original = leer('project/handoff.md')
  const actualizado = actualizarBloque(original, informe)
  if (accion === 'inicio') {
    console.log(informe + '\n\n' + situacionGit())
    if (actualizado !== original) console.log('El bloque del traspaso está pendiente de actualización.')
    console.log('Revisar AGENTS.md, PROJECT_CONTEXT.md, project/status.md y project/handoff.md.')
    return
  }

  const node = (...args) => execFileSync(process.execPath, args, { cwd:raiz, stdio:'inherit' })
  node('scripts/validar-proyecto.mjs')
  const roles = revisarPerfiles()
  verificarReparto(tasks, roles)
  exigir(JSON.parse(leer('frontend/package.json')).version === version, 'Versión de interfaz desactualizada')
  node('--test', ...readdirSync(ruta('tests')).filter(f => f.endsWith('.test.mjs')).map(f => 'tests/' + f))
  if (opciones.includes('--interfaz')) {
    node('frontend/node_modules/typescript/bin/tsc', '--noEmit', '-p', 'frontend')
    node('frontend/scripts/probar-interfaz.mjs', 'Zenith-Cortex.html')
  }
  if (actualizado !== original) {
    exigir(accion === 'cierre', 'Traspaso pendiente. Revisar tareas y ejecutar el cierre.')
    exigir(original === leer('project/handoff.md'), 'El traspaso cambió durante las comprobaciones.')
    exigir(informe === resumen(leer('VERSION').trim(), JSON.parse(leer('project/tasks.json')).tasks),
      'La versión o las tareas cambiaron durante las comprobaciones.')
    writeFileSync(ruta('project/handoff.md'), actualizado, 'utf8')
    console.log('Traspaso actualizado. Se conservaron las notas manuales.')
  }
  console.log('Continuidad verificada · ' + roles.length + ' perfiles · versión ' + version)
  console.log(situacionGit())
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  try { ejecutar() } catch (error) {
    console.error('Sesión sin verificar:', error.message)
    process.exitCode = 1
  }
}
