# Continuar Zenith Cortex

Leer este resumen junto con [el contexto permanente](../PROJECT_CONTEXT.md). El bloque de estado se calcula desde [VERSION](../VERSION) y [tasks.json](tasks.json). Las notas fuera del bloque se conservan entre actualizaciones.

<!-- inicio:sesion -->
## Versión 0.2.0

### Última entrega registrada

- TASK-006 · Etapa 2 · Preparar la API local y la persistencia de prueba (done)
  - TEST-006 · 2026-12-20 · Laptop Windows x64, Python 3.12.16 y PostgreSQL 17.12 · Alembic aplicó 0001_planning desde cero y verificó el esquema. Tras reiniciar PostgreSQL y repetir la migración, las lecturas HTTP de 102 tareas y 3 eventos ficticios coincidieron en recuentos, identificadores y campos. Sin revisión previa.
  - TEST-007 · 2026-12-20 · Laptop, FastAPI y PostgreSQL locales · 53 pruebas del backend superadas en conjunto. Se rechazaron entradas y lotes inválidos sin escrituras parciales. Al fallar la segunda escritura SQL se revirtió la primera.

### Trabajo en curso, en revisión o bloqueado

Sin tareas abiertas en estos estados.

### Siguiente trabajo disponible

- TASK-007 · Etapa 2 · Proteger la sesión del propietario y guardar preferencias (ready)

Una tarea lista requiere que el propietario autorice su etapa.
<!-- fin:sesion -->

## Notas de continuidad

- El siguiente chat puede comenzar con «Continúa con Zenith Cortex». Revisar la fase que Luis autoriza en ese momento. La disponibilidad de una tarea no equivale a permiso para iniciarla.
- Las decisiones de diseño y los requisitos del propietario están en [decisiones](decisions.md). Consultar el [estado](status.md) para distinguir pruebas en navegador de verificaciones físicas.
- Antes de cambiar de PC, verificar si el trabajo existe solo en esta copia. Otra clonación obtiene únicamente lo publicado en la revisión elegida. Usar una copia completa de fuentes si todavía no se ha sincronizado el repositorio.
- Si hay cambios independientes en dos equipos, comparar las revisiones y archivos pendientes antes de integrarlos. No descartar ni reemplazar trabajo de otro equipo.
