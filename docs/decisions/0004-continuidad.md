# ADR-004 · Continuidad, revisión y trabajo paralelo

**Fecha** 2026-12-18 · **Estado** Aplicada a la etapa 1.1

## Necesidad

Luis quiere cambiar de chat o de equipo sin reconstruir el proyecto a partir de conversaciones. Las tareas independientes se beneficiarán de especialistas de desarrollo sin trasladar esa infraestructura al producto.

## Acuerdo

Mantener [AGENTS.md](../../AGENTS.md) como entrada, [el contexto permanente](../../PROJECT_CONTEXT.md) para acuerdos duraderos y [el registro de tareas](../../project/tasks.json) para estados, dependencias y evidencias. El resumen de sesión se calcula desde los archivos de referencia. Los cambios de decisiones y los bloqueos que requieran explicación se documentan manualmente.

Los perfiles de Codex son archivos del proyecto. Heredan los permisos de la sesión. La sesión principal decide el reparto y controla las rutas comunes. Las verificaciones locales son explícitas y repetibles. No se instalan tareas del sistema ni procesos residentes.

## Consecuencias

Una copia completa del proyecto permite recuperar el contexto sin acceso a un chat previo. El trabajo local no llega a otro equipo por sí mismo. El cierre informa del estado de Git y evita suponer que existe una copia remota actualizada. Los datos de sesión, secretos y registros operativos permanecen fuera del repositorio.

La fase 1 incorpora etapas intermedias con `phase` entero y `stage` textual, por ejemplo `1.1`. La versión del software es independiente del número de fase. El siguiente paso previsto requiere que se satisfagan sus dependencias y que exista autorización para iniciar esa etapa.
