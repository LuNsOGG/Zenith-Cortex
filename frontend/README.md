# Interfaz

La [versión de trabajo](../VERSION) usa React, TypeScript, Vite y Tailwind CSS. Para verla solo hace falta abrir [Zenith-Cortex.html](../Zenith-Cortex.html) en la raíz. Este directorio contiene el proyecto de desarrollo.

El manifiesto sigue la versión del proyecto. La demo portátil conserva la entrega visual 0.1.2. Sus tareas, citas y preferencias permanecen en memoria aunque se arranque la [API local](../backend/README.md). La futura conexión seguirá el [contrato del núcleo](../docs/architecture/README.md).

## Desarrollo local

En `[LAPTOP / POWERSHELL]`, desde `frontend`, con Node.js y pnpm disponibles, se puede instalar el conjunto de versiones fijadas y arrancar la vista de desarrollo.

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

Se usaron Node.js 24.24.0 y pnpm 11.25.0. La vista de desarrollo escucha en `127.0.0.1`. El [archivo de entrada de Vite](index.html) requiere el servidor de desarrollo. El HTML de la raíz funciona por sí solo.

## Compilación y revisión

En `[LAPTOP / POWERSHELL]` desde la misma carpeta, ejecutar los siguientes comandos para verificar tipos, construir y probar el resultado.

```powershell
pnpm build
pnpm test
```

La [compilación](scripts/portable.mjs) escribe `dist/index.html` con fuentes, estilos, código y licencias integrados. Conserva los demás archivos de la carpeta. La copia portátil de la raíz se preparó a partir de ese resultado. Para otra revisión se puede conservar la nueva compilación con un nombre diferente.

Las [pruebas de interfaz](scripts/probar-interfaz.mjs) usan Playwright con Chrome instalado en la laptop. Se puede elegir Edge mediante la variable `ZENITH_BROWSER=msedge`. Para probar exactamente la entrega desde esta carpeta se usa `node scripts/probar-interfaz.mjs ../Zenith-Cortex.html`.

## Organización

- [Aplicación](src/main.tsx), [panel diario](src/Today.tsx), [vistas secundarias](src/Pages.tsx) y [ventanas](src/Dialogs.tsx).
- [Editor de widgets](src/WidgetEditor.tsx), [resúmenes de Planificación](src/Summaries.tsx) y [distribución adaptable](src/widgets.css). La aplicación conserva la selección aplicada mientras dure la demo. El editor mantiene un borrador separado.
- [Directorio de módulos](src/Modules.tsx), [catálogo de funciones](src/catalog.json) y [reglas visuales](src/modules.css). El buscador global y el directorio consultan los mismos datos.
- [Componentes compartidos](src/ui.tsx), [estilos](src/style.css) y [adaptación a pantallas](src/responsive.css).
- [Datos locales](src/demo.ts), [decisión de empaquetado](../docs/decisions/0003-demo-portatil.md) y [criterios de diseño](../docs/design/README.md).

Ver [criterios de diseño](../docs/design/README.md) y los escenarios TEST-004, TEST-005, TEST-038 y TEST-040 en [pruebas](../tests/README.md). El mismo comando de navegador ejecuta la [prueba de widgets](scripts/probar-widgets.mjs).
