# ADR-003 · Una interfaz y un archivo portátil para revisión

**Fecha** 2026-12-18 · **Estado** Aplicada en 0.1.0

## Motivo

La revisión de la fase 1 debe abrirse con doble clic desde Windows, sin cuenta, servidor ni conexión a Internet. Las vistas que se aprueben se reutilizarán cuando empiece la API local.

## Decisión

Mantener React, TypeScript, Vite y Tailwind CSS en [frontend](../../frontend/README.md). La compilación local reúne estilos, tipografías, iconos y lógica en un único HTML con JavaScript clásico. El panel representa el progreso con un indicador circular calculado a partir de las tareas.

La demostración consume [datos ficticios](../../frontend/src/demo.ts) y guarda los cambios en memoria mientras dura la pestaña. No escribe en disco, no solicita credenciales y no inicia conexiones con servicios externos. La muestra de día vacío utiliza un conjunto separado para conservar los cambios de la jornada de ejemplo.

## Consecuencias

La [copia portátil](../../Zenith-Cortex.html) se puede abrir directamente. Los cambios de código requieren una nueva compilación para verse en una copia posterior. No se edita a mano el HTML generado. El modo operativo futuro tendrá su propia fuente de datos y no mostrará datos de demostración como respuesta a un fallo de la API.
