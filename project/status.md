# Estado de Zenith Cortex

**Corte** 2026-12-18 · **Versión de trabajo** 0.1.0 · **Fase 1 en revisión visual**

Abre [Zenith-Cortex.html](../Zenith-Cortex.html) directamente en el navegador. La copia portátil funciona sin servidor. Los cambios de la demostración se mantienen solo en la pestaña actual.

## Evidencia de la fase 1

- **Entrega local**. Se probó la copia de la raíz directamente mediante `file://` en Chrome y Edge sin red en las sesiones de prueba. El nombre y la inicial se comprobaron al abrir y el saludo se volvió a comprobar después de recargar.
- **TASK-004** completada. Se recorrieron Hoy, Tareas, Calendario y Configuración en ventanas de 320, 360, 768, 1024, 1366 y 1440 px. Se comprobaron el foco, la navegación y el ancho del contenido.
- **TASK-005** en revisión. El botón Demo permite probar actividad, día vacío, carga y error. Se comprobó el indicador orbital con cambios de tareas, la edición de ejemplos, los eventos, los filtros y el reinicio al recargar.
- El propietario pidió una interfaz espacial sin imágenes de fondo y un saludo personalizado. El ajuste utiliza una gráfica de progreso, retícula y luz violeta. El nombre de pila se usa en el saludo y la inicial del perfil. Las tareas y citas siguen siendo ficticias.
- **Pendiente** recibir la revisión visual del propietario sobre esta versión. Las pruebas de tamaño y tacto fueron simuladas en la laptop. No se ha probado en dispositivos móviles físicos ni se ha iniciado la fase 2.

## Evidencia de la fase 0

| Caso | Resultado local del 2026-12-18 |
| --- | --- |
| TEST-001 | Versión y enlaces locales comprobados. Se conservó el texto original del README y se revisó el alcance del piloto |
| TEST-002 | 49 requisitos, 20 tareas y 35 casos relacionados. Pasaron las 8 pruebas de regresión del validador con Node.js 24.24.0 |
| TEST-003 | Git ignoró las 11 rutas privadas de ejemplo y mantuvo visibles las 8 rutas versionables de control |

En 0.0.1 solo se verificaron los requisitos NFR-001 a NFR-003. Los casos de interfaz se incorporaron en 0.1.0. La relación entre una tarea y un caso de prueba indica cómo evaluarla, sin implicar que ya esté implementada.

## Alcance de esta fase

Se trabaja en una interfaz local con datos temporales. Se aplazan la API, la instalación de servicios, la conexión a cuentas y cualquier cambio de red. La IA y los agentes quedan fuera del producto hasta después de la versión estable y solo se reevaluarán a petición del propietario.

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

- **Al cerrar la fase 1** confirmar la composición, la navegación y el panel con [los criterios visuales](../docs/design/README.md).
- **Durante la fase 2** definir el alta del propietario, gestión de sesión, modelo de datos y límites de validación.
- **Antes de la fase 3** confirmar acceso privado, destino de copias, objetivos de recuperación y umbrales de recursos.
- **Tras el piloto** elegir el primer módulo adicional por utilidad y esfuerzo. El resto permanece en reserva.
