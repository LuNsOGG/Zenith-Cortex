# Zenith-Cortex

**Zenith Cortex** es un proyecto de gestión personal privada para organizar tareas, calendario y actividades desde la laptop, el celular y la tablet. La meta es que una Raspberry Pi 4 mantenga el servicio y los datos disponibles con la laptop apagada.

**Versión 0.2.0 · Fase 2 · API local y persistencia de prueba.**

La [API local](backend/README.md) permite crear y consultar tareas y eventos ficticios en PostgreSQL. Se comprobó que los datos sobreviven al reinicio. La interfaz portátil 0.1.2 conserva su panel personalizable y sus ejemplos en memoria. La conexión entre interfaz y API queda pendiente.

Según el [plan vigente](project/roadmap.md), sigue **TASK-007 · Sesión del propietario y preferencias**. Después se conectarán las tareas, el calendario y el panel antes de probar la nube privada en la Raspberry Pi 4. Los módulos opcionales se desarrollarán tras el piloto en el orden que Luis elija.

## Probar la API en la laptop

Con el [entorno preparado](backend/README.md), desde la raíz en `[LAPTOP / POWERSHELL]`, ejecuta una prueba aislada con datos ficticios.

```powershell
.\backend\.venv\Scripts\python.exe -B .\backend\local.py probar
```

Para usar la API de desarrollo, cambia `probar` por `servir`. Solo escucha en la laptop y todavía carece de sesión de usuario. La guía del backend explica el arranque, los ejemplos y cómo detenerla.

## Abrir la demostración

Haz doble clic en [Zenith-Cortex.html](Zenith-Cortex.html) en la raíz del proyecto. El archivo incluye todo lo necesario para abrirlo en Chrome o Edge sin conexión a Internet.

En **Hoy**, pulsa **Personalizar** junto a **Nuevo evento**. En pantallas pequeñas busca el icono de controles deslizantes. También puedes entrar desde **Configuración → Personalizar Hoy**.

1. Activa los widgets que te interesen. Usa las flechas para cambiar su orden y la lista debajo de cada nombre para ajustar el contenido.
2. Elige una o dos columnas para escritorio y pulsa **Aplicar**. El celular conserva el orden en una sola columna.
3. Para recuperar la distribución original elige **Restablecer** y después **Aplicar**. Las tareas y citas que hayas editado se mantienen.

Abre **Módulos** para explorar las trece áreas. Puedes buscar «Hevy», «recetas» o «filamentos». Las fichas **En la demo** tienen vistas que puedes abrir. Las fichas **En diseño** describen propuestas opcionales. Sus números de fase corresponden al plan original de la demo.

Prueba a completar una tarea para ver el cambio en el indicador orbital. Puedes crear una cita, buscarla con `Ctrl + K` y abrir el calendario. El botón **Demo** permite alternar entre actividad, día vacío, carga y error.

Los datos son ficticios y los cambios duran hasta recargar o cerrar la pestaña. El [frontend](frontend/README.md) contiene el código fuente y las instrucciones de compilación.

## Continuar en otro chat o equipo

Abrir la raíz en Codex y pedir «Continúa con Zenith Cortex». [AGENTS.md](AGENTS.md) dirige la lectura del [contexto permanente](PROJECT_CONTEXT.md) y el [traspaso de sesión](project/handoff.md). En `[LAPTOP / POWERSHELL]` se puede comprobar la situación con `node scripts/sesion.mjs inicio`. El resumen y las instrucciones se guardan junto al código.

Para continuar en otra máquina se necesita una copia actualizada de las fuentes, incluidos los [perfiles de desarrollo](project/agents.md). Consultar el [flujo de trabajo](project/workflow.md), las [decisiones](project/decisions.md) y el [mapa de módulos](project/modules.md). El HTML portátil por sí solo sirve para revisar la demo.

## Por dónde empezar

1. Consulta el [estado del proyecto](project/status.md) y el [plan por versiones](project/roadmap.md).
2. Revisa la [arquitectura](docs/architecture/README.md), los [requisitos](docs/requirements/README.md) y los [controles de seguridad](docs/security/README.md).
3. Selecciona una [tarea](project/tasks.json) dentro de la fase autorizada y comprueba sus [pruebas de aceptación](tests/README.md). Las [reglas de trabajo](AGENTS.md) aplican a todo el repositorio.

La primera entrega de uso diario reunirá acceso personal, panel de hoy, tareas, calendario local y preferencias. Se desarrollará en la laptop y se probará en ARM64 antes de usar datos reales. El núcleo funcionará sin cuentas externas ni IA. Zenit, agentes y MCP quedan para una evaluación posterior a la versión estable.

## Mapa del repositorio

| Área | Contenido |
| --- | --- |
| [frontend](frontend/README.md) · [diseño](docs/design/README.md) | Interfaz web, navegación y criterios de diseño |
| [backend](backend/README.md) | API, reglas de negocio y persistencia |
| [integrations](integrations/README.md) · [automation](automation/README.md) | Conexiones opcionales y tareas programadas futuras |
| [infrastructure](infrastructure/README.md) · [despliegue](docs/deployment/README.md) | Entornos, acceso privado, respaldos y recuperación |
| [project](project/status.md) | Estado, tareas y entregas |
| [scripts](scripts/validar-proyecto.mjs) · [tests](tests/README.md) | Comprobaciones locales y catálogo de pruebas |
| [VERSION](VERSION) · [CHANGELOG.md](CHANGELOG.md) | Versión de trabajo e historial |

## Comprobación local

Desde la raíz, con Node.js y Git disponibles en la laptop, ejecuta lo siguiente. La comprobación es de solo lectura y no requiere instalar paquetes, crear un `.env` ni conectarse a la Raspberry Pi.

```powershell
node scripts/validar-proyecto.mjs
```

El comando comprueba la organización y las referencias del proyecto. Las [pruebas del producto](tests/README.md) se ejecutan por separado. La [plantilla de configuración](.env.example) solo contiene valores de ejemplo.
