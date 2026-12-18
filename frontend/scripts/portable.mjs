import { readFile, writeFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { resolve } from 'node:path'
import { build } from 'vite'

// En modo biblioteca Vite incrusta los recursos. Un script clásico funciona también en file://.
const root = fileURLToPath(new URL('../', import.meta.url))
const result = await build({
  root,
  configLoader: 'runner',
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    lib: { entry: resolve(root, 'src/main.tsx'), name: 'ZenithCortex', formats: ['iife'] },
    write: false,
    cssMinify: true,
    rollupOptions: { output: { inlineDynamicImports: true } }
  }
})
const output = [result].flat().flatMap(build => build.output)
const js = output.find(item => item.type === 'chunk')?.code
const css = output.find(item => item.fileName.endsWith('.css'))?.source
if (!js || !css || output.length !== 2 || !css.includes('data:font/woff2') || css.includes('data:image/')) {
  throw new Error('Revisar recursos del paquete portátil antes de escribir el HTML.')
}
const leer = ruta => readFile(resolve(root, ruta), 'utf8')
const licencias = await Promise.all([
  ['React', 'react/LICENSE'], ['React DOM', 'react-dom/LICENSE'], ['Lucide', 'lucide-react/LICENSE'],
  ['Space Grotesk', '@fontsource-variable/space-grotesk/LICENSE'], ['Inter', '@fontsource-variable/inter/LICENSE'],
  ['Tailwind CSS', 'tailwindcss/LICENSE']
].map(async ([nombre, ruta]) => nombre + '\n' + await leer('node_modules/' + ruta)))
const html = (await leer('index.html'))
  .replace('</head>', () => '<style>' + css + '</style>\n  </head>')
  .replace('<script type="module" src="/src/main.tsx"></script>',
    () => '<script>' + js.replace(/<\/script/gi, '<\\/script') + '</script>')
  .concat('\n<!--\n', licencias.join('\n\n').replaceAll('--', '—'), '\n-->\n')
const destino = resolve(root, 'dist/index.html')
await mkdir(resolve(root, 'dist'), { recursive: true })
await writeFile(destino, html)
console.log('Vista local lista en ' + destino)
