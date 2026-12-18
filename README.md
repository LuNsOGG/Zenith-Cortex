# Zenith-Cortex

**Zenith Cortex** es un proyecto de gestión personal privada para organizar tareas, calendario y actividades desde la laptop, el celular y la tablet. La meta es que una Raspberry Pi 4 mantenga el servicio y los datos disponibles con la laptop apagada.

**Versión 0.1.0 · Fase 1 · Interfaz local en revisión.**

## Abrir la demostración

Haz doble clic en [Zenith-Cortex.html](Zenith-Cortex.html) en la raíz del proyecto. El archivo incluye todo lo necesario para abrirlo en Chrome o Edge sin conexión a Internet.

Prueba a completar una tarea para ver el cambio en el indicador orbital. Puedes crear una cita, buscarla con `Ctrl + K` y abrir el calendario. El botón **Demo** permite alternar entre actividad, día vacío, carga y error.

Los datos son ficticios y los cambios duran hasta recargar o cerrar la pestaña. El [frontend](frontend/README.md) contiene el código fuente y las instrucciones de compilación.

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

El comando comprueba la organización y las referencias del proyecto. Las pruebas del producto, del servidor y de restauración se documentarán por separado cuando se ejecuten. La [plantilla de configuración](.env.example) solo contiene valores de ejemplo.
