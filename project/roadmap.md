# Plan de entregas

**Próximo objetivo · 0.3.0.** En 0.2.0 se comprobó la persistencia de prueba del [backend local](../backend/README.md). La interfaz de referencia sigue en 0.1.2. El siguiente trabajo disponible es TASK-007, proteger la sesión del propietario y guardar preferencias. El [acuerdo del 20 de diciembre](../docs/decisions/0005-nucleo-y-modulos.md) da prioridad al uso diario del núcleo. Las versiones indican alcance previsto, sin fechas comprometidas. Consultar el [estado](status.md) y el [registro de tareas](tasks.json) antes de comenzar.

| Fase | Versión objetivo | Entrega | Evidencia para avanzar |
| --- | --- | --- | --- |
| 0 · Organización | 0.0.1 | Estructura, requisitos, arquitectura, decisiones, pruebas y tareas | TEST-001 a TEST-003 y revisión del alcance |
| 1 · Interfaz local | 0.1.0 | Navegación adaptable y panel de hoy con ejemplos ficticios | Revisión en escritorio, celular y tablet, incluidos estados vacíos y de error |
| 1.1 · Organización funcional | 0.1.1 | Contexto, especialistas, cierre verificable y exploración de trece módulos | TEST-036 a TEST-039 |
| 1.2 · Dashboard personalizable | 0.1.2 | Elegir qué aparece en Hoy y cómo se ordena | TASK-022 · TEST-040 |
| 2 · Datos | 0.2.0 | FastAPI y PostgreSQL en la laptop, contratos del núcleo y migraciones | TASK-006 · Instancia vacía, reinicio con datos ficticios y entradas inválidas rechazadas |
| 2 · Acceso y tareas | 0.3.0 | Sesión del propietario, preferencias, control de módulos y tareas persistentes | TASK-007 y TASK-008 · Probar permisos, activación reversible con un ejemplo y ciclo de una tarea |
| 2 · Calendario y Hoy | 0.4.0 | Citas, panel y configuración de widgets persistentes | TASK-009 y TASK-010 · Probar una jornada, reinicio, seguridad y funcionamiento con todos los módulos opcionales inactivos |
| 3 · Nube privada | 0.5.0 | Piloto autorizado en una Raspberry Pi 4 | TASK-011 a TASK-014 · Acceso privado, recuperación probada, reinicio y uso sin laptop |
| 4 · Ampliaciones bajo demanda | 0.6.0 a 0.9.x | Diseñar y habilitar el módulo que Luis necesite, sin orden fijo | Probar cada incorporación activa e inactiva sin afectar al núcleo |
| 4 · Estabilización | 1.0.0 | Primera versión estable de uso diario | TASK-020 · Revisión del alcance elegido y pruebas repetibles de operación y recuperación |
| 5 · Evaluación futura | Después de 1.0.0 | Decidir si interesa incorporar IA, Zenit, agentes, MCP o automatizaciones avanzadas | Decisión expresa del propietario y revisión separada de privacidad y permisos |

## Fase 2 · Qué se prepara primero

1. **Base local completada en la laptop.** [Contratos del núcleo](../docs/architecture/README.md), API de altas y consultas, validaciones, transacciones y primera migración. TEST-006 y TEST-007 comprobados con datos ficticios.
2. **Uso personal.** Proteger el acceso de un propietario y guardar preferencias. Probar el mecanismo de activación con un módulo ficticio. Conectar creación, edición y estado de las tareas.
3. **Jornada completa.** Conectar calendario y panel. Conservar orden, visibilidad, columnas y opciones de los widgets entre sesiones. Mantener la demo portátil separada de los datos operativos. Revisar permisos, errores y continuidad local antes del piloto.

## Fase 3 · Qué debe demostrar la nube privada

El destino previsto es la Raspberry Pi 4 de 8 GB del proyecto. El [piloto](../docs/deployment/README.md) requiere autorización propia. Se prevé acceso HTTPS privado por Tailscale Serve, sin publicación abierta. El objetivo es disponer del servicio de forma continua con la laptop apagada.

Desde la laptop, el celular y la tablet se comprobará que el propietario puede consultar Hoy, completar una tarea y abrir una cita. Los cambios deben aparecer en otro dispositivo autorizado y sobrevivir a un reinicio. Antes de usar información personal se probarán respaldos cifrados fuera de la microSD y una restauración aislada. Una interrupción de Internet no debe detener el núcleo local. El acceso remoto puede depender de la conectividad.

Se aplazan el registro público, el modo multiusuario, la edición sin conexión al servidor, la sincronización externa, los adjuntos, las recurrencias avanzadas y las automatizaciones.

## Fase 4 · Elegir una ampliación cuando haga falta

Tras evaluar el piloto en TASK-014, Luis elegirá qué herramienta necesita, cómo piensa usarla y qué le interesa ver en Hoy. Cada módulo se podrá desarrollar y habilitar por separado. Si una propuesta agrupa varias áreas, se concretará únicamente la elegida y las demás seguirán en reserva. La versión estable podrá funcionar solo con el núcleo.

Las referencias 1.3 a 1.9 identifican las propuestas del [catálogo original](modules.md). Se conservan sus tareas y pruebas para retomarlas sin asignarles turno ni versión de entrega.

| Propuesta | Referencia original | Tarea de diseño | Prueba |
| --- | --- | --- | --- |
| Entrenamiento | 1.3 | TASK-023 | TEST-041 |
| Nutrición | 1.4 | TASK-024 | TEST-042 |
| Universidad o Trabajo | 1.5 | TASK-025 | TEST-043 |
| Ingeniería | 1.6 | TASK-026 | TEST-044 |
| Impresión 3D | 1.7 | TASK-027 | TEST-045 |
| Aviación, Objetivos o Finanzas | 1.8 | TASK-028 | TEST-046 |
| HomeLab | 1.9 | TASK-029 | TEST-047 |

TASK-015 a TASK-019 conservan propuestas de flujos operativos e integraciones. Hevy, Google Calendar y GitHub se evaluarán por separado, con lectura autorizada y una alternativa local cuando proceda. Gmail, Drive, Notion, Samsung Health, Home Assistant e impresoras requieren evaluar viabilidad y permisos. Se excluyen información corporativa confidencial, operaciones bancarias, recomendaciones médicas automáticas y una consola de administración web.

La versión estable deberá poder mantenerse indefinidamente sin IA.
