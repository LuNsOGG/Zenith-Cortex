# Flujo entre sesiones y equipos

## Inicio y cierre desde la raíz

En `[LAPTOP / POWERSHELL]` con Node.js y Git, usar solo el comando correspondiente al momento de trabajo.

| Momento | Comando | Efecto |
| --- | --- | --- |
| Abrir un chat o revisar otra copia | `node scripts/sesion.mjs inicio` | Muestra la versión real, la última entrega, el trabajo abierto y las tareas listas. Advierte si hay cambios locales o un resumen desactualizado |
| Verificar | `node scripts/sesion.mjs verificar` | Revisa versiones, trazabilidad, enlaces, perfiles, reparto de archivos, pruebas de seguimiento y vigencia del traspaso |
| Cerrar | `node scripts/sesion.mjs cierre` | Tras superar las comprobaciones, actualiza solo el bloque automático de [handoff.md](handoff.md) si ha cambiado |
| Cerrar un cambio de interfaz | `node scripts/sesion.mjs cierre --interfaz` | Añade comprobación de tipos y pruebas de navegador sin red sobre el HTML de la raíz. Requiere el entorno de [frontend](../frontend/README.md) |

La sesión principal registra primero resultados y bloqueos en [tasks.json](tasks.json), actualiza [status.md](status.md) y revisa las decisiones. El comando de cierre no marca tareas como terminadas, no sustituye las pruebas del módulo ni escribe en Git. Mantener las notas manuales fuera de los comentarios del bloque calculado. Una diferencia en el resumen hace fallar `verificar` hasta revisar y ejecutar el cierre.

## Trabajo independiente

En un reparto paralelo se pueden añadir a una tarea activa `"owner": "cortex_frontend"` y `"write_paths": ["frontend/src/widgets"]`. Indicar rutas relativas y concretas. Para revisión en lectura usar una lista vacía. El verificador detecta coincidencias, incluso de un subdirectorio con su carpeta superior, entre las asignaciones declaradas. No bloquea archivos ni detecta automáticamente el trabajo de otra PC.

El integrador revisa las [reglas de coordinación](agents.md). Si las interfaces compartidas no están acordadas, resolverlas antes de distribuir el trabajo. Una fase autorizada no habilita cambios de producción.

## Cambio de PC

1. Comprobar rama, revisión y diferencias locales en la PC de origen. Revisar también archivos nuevos, incluidos los perfiles de `.codex/agents/`. Evitar dejar una selección parcial preparada para un commit.
2. Cuando Luis autorice la sincronización, confirmar código, documentación, perfiles y archivos de bloqueo revisados, y verificar que la misma revisión esté en el repositorio privado. Hasta entonces usar una copia local completa de fuentes y documentación sin secretos, dependencias instaladas ni bases reales.
3. En el equipo destino, abrir la carpeta raíz. Confirmar la revisión si se usa Git. Una copia de fuentes sin `.git` admite `inicio` y la revisión del HTML, pero necesita una copia con Git para las verificaciones del repositorio. No sobrescribir una carpeta de trabajo previa.
4. Para desarrollo, restaurar las dependencias desde el bloqueo de [frontend](../frontend/README.md) y preparar el [backend local](../backend/README.md) con Python, sus dependencias fijadas y PostgreSQL. Ejecutar las verificaciones y contrastar los resultados con los límites registrados. La configuración de confianza, permisos y herramientas de Codex pertenece a cada instalación.

El archivo portátil permite ver la interfaz por sí solo. Para modificar el proyecto se necesitan los archivos fuente.
