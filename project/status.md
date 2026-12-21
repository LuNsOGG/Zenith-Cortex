# Estado de Zenith Cortex

**Corte** 2026-12-20 · **Versión de trabajo** 0.2.0 · **Fase 2 en curso · Base local completada**

La [API de la laptop](../backend/README.md) conserva tareas y eventos ficticios en PostgreSQL. La copia portátil [Zenith-Cortex.html](../Zenith-Cortex.html) sigue en 0.1.2 y funciona sin servidor. Los cambios de la demostración se mantienen solo en la pestaña actual.

## Plan vigente · 2026-12-20

- **Siguiente trabajo disponible**. TASK-007, objetivo 0.3.0. Al autorizarse, definir el alta del propietario y la pertenencia de los registros. Proteger las operaciones con una sesión, probar su cierre, guardar preferencias y comprobar la activación reversible de un módulo ficticio.
- **Después**. TASK-008 conectará las tareas a React. En 0.4.0 se conectarán calendario, Hoy y widgets. El piloto de fase 3 se preparará para una Raspberry Pi 4 con acceso privado, uso sin laptop y recuperación probada.
- **Bajo demanda**. [ADR-005](../docs/decisions/0005-nucleo-y-modulos.md) sustituye el orden anterior. Las propuestas 1.3 a 1.9 pasan a fase 4 tras el piloto. No hay un primer módulo comprometido.
- **Continuidad**. Sin bloqueos para la siguiente entrega. Los cambios de las etapas 1.1 y 1.2, el plan y 0.2.0 están en la laptop, pendientes de confirmar y sincronizar sobre `8089fb2`. Se conserva el trabajo previo.

## Evidencia de la fase 2 · 0.2.0

- **TASK-006**. Se integraron el esquema y las migraciones de Cortex Data, los contratos y rutas de Cortex Backend y los casos de Cortex QA. Los tres perfiles trabajaron en paralelo en esta sesión. El [contrato del núcleo](../docs/architecture/README.md) y [ADR-006](../docs/decisions/0006-api-local.md) documentan responsabilidades, fechas locales y procedencia. Se comprobó TypeScript sin emitir archivos.
- **TEST-006 · NFR-006**. Windows x64, Python 3.12.16 y PostgreSQL portátil 17.12. Alembic aplicó `0001_planning` en una instancia vacía y confirmó la correspondencia con los modelos. Tras reiniciar PostgreSQL y repetir la migración, dos lecturas HTTP desde procesos distintos coincidieron en recuentos y huellas de todos los campos de 102 tareas y 3 eventos. La evidencia local de la última ejecución está en `local/postgres/prueba-e42f527b0b1a/prueba-reinicio.json`. Es la primera migración, sin esquema anterior.
- **TEST-007 · SEC-011**. Pasaron las 53 pruebas del backend, con altas, fechas límite, cruce de año, rechazo de títulos, campos, intervalos, tamaños y lotes inválidos. Se comprobó que ambas colecciones permanecían intactas y que un fallo SQL en la segunda escritura revertía la primera.
- **Arranque**. El primer arranque de PostgreSQL buscó la regla de acceso en el directorio equivocado. Se corrigió el directorio de trabajo y se repitió desde cero. Una consulta entre dos sesiones restringidas agotó el tiempo. La prueba local conjunta de PowerShell y `servir` verificó el estado de la API, creó una tarea y una cita en una instancia aislada y las recuperó tras cerrar y volver a iniciar ambos servicios. Las instancias se conservaron fuera de Git. Los servicios quedaron detenidos.
- **Entorno**. La primera prueba de `servir` dejó un archivo `postmaster.pid` en su directorio aislado tras la interrupción. Se confirmó con `pg_ctl status` que el proceso ya estaba detenido. Se ajustó el cierre de Uvicorn y las dos ejecuciones posteriores terminaron normalmente. El directorio de desarrollo habitual quedó sin inicializar. Las dependencias, el paquete portátil y las instancias de prueba ocupan en conjunto unos 956 MB fuera de Git.
- **Límites**. Solo altas y consultas de laboratorio. Sin sesión de usuario, datos personales, edición desde React, pruebas de red entre dispositivos, restauración ni despliegue. La Raspberry Pi y las cuentas externas permanecen fuera de esta entrega.

## Evidencia del cambio de plan tras 0.1.2

- **Alcance de TASK-030**. Solo planificación y comprobaciones de continuidad. La API, el servidor y los módulos opcionales estaban pendientes al cerrar esa tarea.
- **TEST-039**. Se contrastaron catálogo, mapa, plan y dependencias. El validador local confirmó la trazabilidad de 30 tareas, 63 requisitos y 49 casos. Sin bloqueos para retomar la planificación. TEST-048 y TEST-049 describen las futuras comprobaciones de producto y aún no se han ejecutado.

## Evidencia de la etapa 1.2

- **TASK-022 · FR-012**. En Hoy y Configuración se pueden ordenar, ocultar y configurar cuatro widgets. El saludo y la gráfica orbital siguen en la cabecera. La vista inicial conserva Tareas de hoy y Agenda. Ver [opciones y periodos](../docs/design/README.md).
- **TEST-040**. Chrome y Edge abrieron la entrega de la raíz sin conexión a 320, 360, 768, 1024, 1366 y 1440 px. Se comprobaron ambos temas, teclado y toque simulado, foco al cerrar, columnas, orden, opciones, cancelación, día vacío y recuperación desde cero widgets visibles. Se compararon todas las tareas y las actividades del día en Calendario, incluidas una tarea y una cita creadas durante la prueba. La recarga recuperó el estado inicial sin guardar preferencias en el navegador.
- La [prueba del panel](../frontend/scripts/probar-widgets.mjs) fija el reloj en el 31 de diciembre de 2026 para comprobar el avance semanal y el enlace al día siguiente al cambiar de año. La demo sigue usando la hora de Ciudad de México. También pasaron los casos de navegación, escenarios y módulos de la [prueba general](../frontend/scripts/probar-interfaz.mjs).
- TypeScript y Vite completaron la compilación. El HTML de la raíz coincide con el generado. Se conservan las copias de la versión anterior en `local/entregas/0.1.1/`. El primer arranque de Edge falló en el entorno restringido. La repetición con perfil temporal fuera de ese entorno completó las pruebas sin red.
- **Límites y continuidad**. Sin bloqueos locales. Falta la revisión de Luis y la comprobación en dispositivos físicos. No se conectaron servicios ni se accedió a la Raspberry Pi. Los cambios de las etapas 1.1 y 1.2 siguen sin confirmar y sin sincronizar sobre la revisión local `8089fb2`.
- **Plan original**. La revisión de Entrenamiento prevista después de la demo se aplazó por acuerdo de Luis. TASK-023 permanece en reserva para la fase 4.

## Evidencia de la etapa 1.1

- El [mapa](modules.md) organiza trece módulos. Hoy, Planificación y Configuración abren vistas funcionales de demostración. Los diez restantes son fichas de alcance. Se mantienen los filtros de tareas por área y los escenarios de la demo.
- Se verificaron tipos de TypeScript y compilación de Vite. Chrome y Edge recorrieron cinco vistas sin conexión en ventanas de 320, 360, 768, 1024, 1366 y 1440 px. Se probaron las fichas a 320, 360, 768 y 1440 px, incluidos consulta, filtros, búsqueda y retorno. Las pruebas de cambio de datos en memoria cubrieron 360, 768 y 1440 px.
- Se revisaron los diez TOML de [especialistas](agents.md) con un analizador de formato. No se ha probado una delegación real entre clientes ni una segunda máquina. El flujo admite una única sesión cuando no hay delegación disponible.
- Consultar [handoff.md](handoff.md) para identificar la siguiente tarea y [workflow.md](workflow.md) para preparar el cambio de equipo. Al cerrar la etapa, la referencia local de Git `8089fb2` incluía trabajo intermedio. Comparar los archivos pendientes antes de dar por sincronizado el cierre.
- Siguen pendientes las pruebas en dispositivos físicos, las conexiones externas, la API y la Raspberry Pi. La siguiente revisión del panel deberá conservar el diseño aprobado, el nombre del saludo y el uso sin conexión.

## Evidencia de la interfaz inicial 0.1.0

- **Entrega local**. Se probó la copia de la raíz directamente mediante `file://` en Chrome y Edge sin red en las sesiones de prueba. El nombre y la inicial se comprobaron al abrir y el saludo se volvió a comprobar después de recargar.
- **TASK-004** completada. Se recorrieron Hoy, Tareas, Calendario y Configuración en ventanas de 320, 360, 768, 1024, 1366 y 1440 px. Se comprobaron el foco, la navegación y el ancho del contenido.
- **TASK-005** aprobada por Luis. El botón Demo permite probar actividad, día vacío, carga y error. Se comprobó el indicador orbital con cambios de tareas, la edición de ejemplos, los eventos, los filtros y el reinicio al recargar.
- El propietario pidió una interfaz espacial sin imágenes de fondo y un saludo personalizado. El ajuste utiliza una gráfica de progreso, retícula y luz violeta. El nombre de pila se usa en el saludo y la inicial del perfil. Las tareas y citas siguen siendo ficticias.
- La revisión del propietario confirmó la identidad visual y amplió el alcance antes de la fase 2. Las pruebas de tamaño y tacto fueron simuladas en la laptop.

## Evidencia de la fase 0

| Caso | Resultado local del 2026-12-18 |
| --- | --- |
| TEST-001 | Versión y enlaces locales comprobados. Se conservó el texto original del README y se revisó el alcance del piloto |
| TEST-002 | 49 requisitos, 20 tareas y 35 casos relacionados. Pasaron las 8 pruebas de regresión del validador con Node.js 24.24.0 |
| TEST-003 | Git ignoró las 11 rutas privadas de ejemplo y mantuvo visibles las 8 rutas versionables de control |

En 0.0.1 solo se verificaron los requisitos NFR-001 a NFR-003. Los casos de interfaz se incorporaron en 0.1.0. La relación entre una tarea y un caso de prueba indica cómo evaluarla, sin implicar que ya esté implementada.

## Alcance actual

La interfaz de referencia usa datos temporales. La próxima fase se realizará en la laptop. La instalación en la Raspberry Pi, las conexiones a cuentas y los cambios de red requieren autorización aparte. La IA y los agentes quedan fuera del producto hasta después de la versión estable y solo se reevaluarán a petición del propietario.

## Punto de partida

| Fuente | Resultado |
| --- | --- |
| Lectura local de Git | Rama inicial `main`, remoto `origin` configurado hacia GitHub, commit inicial `db8b7f9` y un único archivo versionado, `README.md`. Sin cambios locales previos |
| Herramientas locales | Git y Node.js disponibles en la laptop. No se instalaron dependencias |
| Infraestructura descrita por el propietario | Raspberry Pi 4, ARM64, 8 GB de RAM, microSD de 32 GB y Raspberry Pi OS Lite de 64 bits. SSH por clave y UFW reportados como configurados |
| Sin verificación en esta fase | Privacidad y estado remoto de GitHub, configuración efectiva de SSH y red, reserva DHCP, Tailscale, Docker Compose, PostgreSQL, capacidad actual y respaldos |

## Seguimiento

[El registro de tareas](tasks.json) es la fuente de estado de cada trabajo. La [hoja de ruta](roadmap.md) define qué se pretende demostrar antes de cambiar de fase. Cada tarea contiene su fase, área, prioridad, dependencias, requisitos, criterios, evidencia y fecha de actualización. La fecha se expresa como `AAAA-MM-DD` en la zona del proyecto.

En `validation` se añade una entrada por comprobación con el ID `TEST-XXX`, fecha, entorno y resultado observado. Al marcar un requisito como `Verificado`, todas sus pruebas deben tener evidencia de cierre en las tareas asociadas. Los catálogos usan tablas Markdown cuya primera columna es `ID`. Separar varias pruebas de un requisito con comas.

| Estado | Significado |
| --- | --- |
| `backlog` | Trabajo previsto o candidato que todavía no se ha seleccionado |
| `ready` | Dependencias resueltas. Para iniciar debe estar dentro del alcance autorizado |
| `in_progress` | Trabajo iniciado |
| `blocked` | Existe un impedimento que debe quedar documentado |
| `review` | Pendiente de revisión o de una comprobación final |
| `done` | Criterios satisfechos con evidencia registrada en `validation` |

## Próximas decisiones

- **Al conectar cada vista del núcleo** revisar la composición, la navegación y el panel con [los criterios visuales](../docs/design/README.md).
- **Durante el resto de la fase 2** definir el alta del propietario, gestión de sesión, propiedad de los registros y preferencias.
- **Antes de la fase 3** confirmar acceso privado, destino de copias, objetivos de recuperación y umbrales de recursos.
- **Tras el piloto** elegir el primer módulo adicional por utilidad y esfuerzo. El resto permanece en reserva.
