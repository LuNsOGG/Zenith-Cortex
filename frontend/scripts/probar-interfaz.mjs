import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { chromium } from 'playwright-core'
import { dashboard } from './probar-widgets.mjs'

const url = process.argv[2] ? pathToFileURL(resolve(process.argv[2])) : new URL('../dist/index.html', import.meta.url)
const source = await readFile(url, 'utf8')
const catalog = JSON.parse(await readFile(new URL('../src/catalog.json', import.meta.url), 'utf8'))
assert.doesNotMatch(source, /data:image\/|<img\b|<script[^>]+src=|<link[^>]+stylesheet/i)
const channel = process.env.ZENITH_BROWSER || 'chrome'
const browser = await chromium.launch({ channel, headless: true })
const viewports = [[360, 800], [768, 1024], [1440, 900], [1366, 768], [320, 680], [1024, 768]]
const button = (page, name) => page.getByRole('button', { name, exact: true })
const nav = (page, label) => page.locator('.nav-item:visible').and(button(page, label))

async function layout(page, width) {
  await page.evaluate(() => document.fonts.ready)
  const report = await page.evaluate(() => ({
    width: document.documentElement.scrollWidth,
    controls: [...document.querySelectorAll('button, input, select')].filter(el =>
      el.getClientRects().length && !el.getAttribute('aria-label') && !el.textContent.trim()
      && !el.labels?.length).map(el => el.outerHTML.slice(0,100)),
    fonts: [...document.fonts].filter(font => font.status === 'loaded').map(font => font.family),
    page: document.title
  }))
  assert.equal(report.width, width, 'Desbordamiento en ' + report.page + ' a ' + width)
  assert.deepEqual(report.controls, [], 'Controles sin nombre en ' + report.page)
  assert(report.fonts.includes('Grotesk') && report.fonts.includes('Inter'), 'Faltan fuentes locales')
}

async function navigation(page, width) {
  await page.keyboard.press('Tab')
  assert(await page.locator('.skip:focus-visible').count(), 'Falta acceso rápido al contenido')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  assert(await page.evaluate(() => document.activeElement.matches('button:focus-visible') &&
    parseFloat(getComputedStyle(document.activeElement).outlineWidth) >= 2), 'Falta foco visible')
  for (const name of ['Tareas','Calendario','Módulos','Configuración','Hoy']) {
    const link = nav(page, name)
    if (width < 900) await link.tap()
    else {
      await link.focus()
      await page.keyboard.press('Enter')
    }
    await page.waitForFunction(name => document.title.startsWith(name + ' ·'), name)
    assert.equal(await link.getAttribute('aria-current'), 'page')
    assert.equal(await page.locator('.nav-item:visible[aria-current=page]').count(), 1)
    await layout(page, width)
  }
  if (width > 1080) {
    await button(page, 'Contraer menú').click()
    await layout(page, width)
    assert(await button(page, 'Entrenamiento').locator('svg').isVisible())
    await button(page, 'Expandir menú').click()
  }
  console.log('TEST-004 OK · ' + width + ' px · 5 vistas, enlaces activos, controles, teclado y ancho')
}

async function modulesPage(page, width) {
  const dialog = page.getByRole('dialog')
  const entries = page.locator('.module-card')
  const open = async name => {
    await button(page, 'Explorar ' + name).click()
    await page.getByRole('dialog', {name, exact:true}).waitFor()
  }
  await nav(page, 'Módulos').click()
  assert.equal(await entries.count(), 13)
  for (const item of catalog) {
    await open(item.title)
    assert.equal(await dialog.locator('.module-sections strong').count(), item.sections.length)
    assert.equal(await dialog.evaluate(el => el.scrollWidth <= el.clientWidth), true, item.title)
    if (!item.links.length) assert((await dialog.innerText()).includes('En diseño'))
    await page.keyboard.press('Escape')
    await dialog.waitFor({state:'hidden'})
  }
  await button(page, 'En la demo').click()
  assert.equal(await entries.count(), 3)
  await button(page, 'En diseño').click()
  assert.equal(await entries.count(), 10)
  const group = page.getByLabel('Grupo de módulos')
  await group.selectOption('Ingeniería')
  assert.equal(await entries.count(), 3)
  const search = page.getByRole('searchbox', {name:'Buscar módulos'})
  await search.fill('filamentos')
  assert.equal(await entries.count(), 1)
  await open('Impresión 3D')
  await button(dialog,'Cerrar').click()
  await search.fill('ejemplo sin resultado')
  await button(page,'Mostrar todos los módulos').click()
  assert.equal(await entries.count(), 13)
  await open('Planificación')
  await button(dialog, 'Abrir Calendario').click()
  await page.locator('.monthly').waitFor()
  await page.goBack()
  await page.locator('.directory').waitFor()
  await page.keyboard.press('Control+k')
  await dialog.getByRole('searchbox').fill('nutricion')
  await page.keyboard.press('Enter')
  await page.getByRole('dialog',{name:'Nutrición'}).waitFor()
  await page.keyboard.press('Escape')
  if (width > 900) {
    for (const name of ['Entrenamiento','Nutrición','Impresión 3D']) {
      await button(page,name).click()
      await page.getByRole('dialog',{name,exact:true}).waitFor()
      await page.keyboard.press('Escape')
    }
    await button(page,'Tareas por área').click()
    await button(dialog,'Tareas de Universidad').click()
    assert.equal(await page.getByLabel('Filtrar por área').inputValue(),'Universidad')
  }
  await nav(page,'Hoy').click()
  console.log('TEST-038 OK · ' + width + ' px · 13 fichas, filtros, búsqueda, enlaces y regreso')
}

async function demo(page, width) {
  const progress = page.getByRole('progressbar')
  const current = () => progress.getAttribute('aria-valuenow')
  const dialog = page.getByRole('dialog')
  const demoMode = async label => {
    await button(page, 'Modo demo').click()
    await button(dialog, label).click()
  }
  assert.equal(await current(), '43')
  await page.getByRole('checkbox', { name: 'Revisar el diseño del PCB' }).click()
  assert.equal(await current(), '57')
  await button(page, 'Completadas (4)').click()
  await page.getByRole('checkbox', { name: 'Revisar el diseño del PCB' }).click()
  assert.equal(await current(), '43')
  await button(page,'Nueva tarea').click()
  await dialog.getByLabel('Título').fill('Comprobar órbita de prueba')
  await dialog.getByLabel('Prioridad').selectOption('Alta')
  await button(dialog, 'Crear tarea').click()
  assert.equal(await current(), '38')
  await page.keyboard.press('Control+k')
  await dialog.getByRole('searchbox').fill('orbita de prueba')
  await dialog.getByRole('button', { name:/Comprobar órbita/ }).click()
  await dialog.getByLabel('Título').fill('Revisión de prueba')
  await button(dialog, 'Guardar cambios').click()
  await button(page, 'Editar Revisión de prueba').waitFor()
  await button(page, 'Nuevo evento').click()
  await dialog.getByLabel('Título').fill('Cita de prueba')
  await dialog.getByLabel('Inicio').fill('14:00')
  await dialog.getByLabel('Fin').fill('13:00')
  assert(await button(dialog, 'Crear evento').isDisabled())
  await dialog.getByLabel('Fin').fill('14:40')
  await button(dialog, 'Crear evento').click()
  await page.getByText('Cita de prueba', { exact: true }).waitFor()
  await button(page, 'Ver calendario').click()
  await page.getByText('Cita de prueba', { exact: true }).waitFor()
  await button(page, 'Mes siguiente').click()
  await page.locator('.monthly').getByText('Hoy', { exact:true }).click()
  await button(page, 'Editar Revisión de prueba').waitFor()
  await nav(page,'Tareas').click()
  await page.getByLabel('Filtrar por área').selectOption('Personal')
  await button(page,'Editar Revisión de prueba').waitFor()
  await button(page,'Completadas').click()
  assert.equal(await button(page,'Editar Revisión de prueba').count(), 0)
  await nav(page,'Configuración').click()
  await button(page,'Claro').click()
  await button(page,'4:00 pm').click()
  const name = page.getByLabel('Nombre para el saludo')
  assert.equal(await name.inputValue(), 'Luis')
  await name.fill('Vega')
  await nav(page,'Hoy').click()
  await page.locator('.app.light h1').getByText('Vega').waitFor()
  await layout(page, width)
  await button(page, 'Recordatorios').click()
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'hidden' })
  await demoMode('Día vacío')
  assert.equal(await current(), '0')
  assert.equal(await page.locator('.task-row,.event-row').count(), 0)
  await demoMode('Cargando')
  await button(page,'Volver a la demo').click()
  await demoMode('Error de carga')
  await button(page,'Reintentar').click()
  assert.equal(await current(), '38')
  await page.reload()
  await page.locator('.app.dark').waitFor()
  assert.equal(await page.locator('h1 span').innerText(), 'Luis')
  assert.equal(await current(), '43')
  assert.equal(await button(page,'Editar Revisión de prueba').count(), 0)
  assert.equal(await page.evaluate(() => localStorage.length), 0)
  console.log('TEST-005 OK · ' + width + ' px · datos de ejemplo, cambios temporales y cuatro escenarios')
}

try {
  for (const [width, height] of viewports) {
    const page = await browser.newPage({ viewport: { width, height }, hasTouch: width < 900, offline: true })
    page.setDefaultTimeout(4000)
    const issues = []
    page.on('pageerror', error => issues.push(error.message))
    page.on('request', req => { if (!req.url().startsWith('file:') && !req.url().startsWith('data:')) issues.push(req.url()) })
    await page.goto(url.href)
    assert.equal(await page.locator('h1 span').innerText(), 'Luis')
    assert.equal(await page.locator('.avatar').textContent(), 'L')
    await navigation(page, width)
    if ([320, 360, 768, 1440].includes(width)) await modulesPage(page, width)
    if ([360, 768, 1440].includes(width)) await demo(page, width)
    await dashboard(page, width, { button, nav, layout })
    assert.deepEqual(issues, [], 'Errores o solicitudes de red')
    await page.close()
  }
} finally {
  await browser.close()
}
