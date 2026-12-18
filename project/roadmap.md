# Plan de entregas

La secuencia acordada comienza con la organización del repositorio. La infraestructura entra en la fase 3. El [estado](status.md) indica dónde estamos y [tasks.json](tasks.json) contiene las tareas concretas. Las versiones expresan objetivos de alcance, sin fechas comprometidas.

| Fase | Versión objetivo | Entrega | Evidencia para avanzar |
| --- | --- | --- | --- |
| 0 · Organización | 0.0.1 | Estructura, requisitos, arquitectura, decisiones, pruebas y tareas | TEST-001 a TEST-003 y revisión del alcance |
| 1 · Interfaz local | 0.1.0 | Navegación adaptable y panel de hoy con ejemplos ficticios | Revisión en escritorio, celular y tablet, incluidos estados vacíos y de error |
| 1.1 · Organización funcional | 0.1.1 | Contexto, especialistas, cierre verificable y exploración de trece módulos | TEST-036 a TEST-039 |
| 1.2 · Dashboard personalizable | 0.1.2 | Elegir qué aparece en Hoy y cómo se ordena | TASK-022 · TEST-040 |
| 1.3 · Entrenamiento | 0.1.3 | Revisar sesiones, rutinas y progreso con muestras de entrenamiento | TASK-023 · TEST-041 |
| 1.4 · Nutrición | 0.1.4 | Revisar recetas, porciones y registro de nutrientes | TASK-024 · TEST-042 |
| 1.5 · Universidad y trabajo | 0.1.5 | Relacionar materias, entregas y jornadas personales con la planificación | TASK-025 · TEST-043 |
| 1.6 · Ingeniería | 0.1.6 | Explorar proyectos, hitos y evidencias por versión | TASK-026 · TEST-044 |
| 1.7 · Impresión 3D | 0.1.7 | Explorar perfiles, inventario y costos de impresión | TASK-027 · TEST-045 |
| 1.8 · Aviación, objetivos y finanzas | 0.1.8 | Revisar una bitácora, metas y un presupuesto manual | TASK-028 · TEST-046 |
| 1.9 · HomeLab y revisión integral | 0.1.9 | Revisar telemetría de ejemplo, ajustes y coherencia de las vistas | TASK-029 · TEST-047 |
| 2 · Datos | 0.2.0 | API local, esquema de datos y migraciones | Datos de prueba que persisten tras reiniciar y entradas inválidas rechazadas |
| 2 · Acceso y tareas | 0.3.0 | Sesión personal, preferencias y tareas | Flujos completos desde la interfaz, con acceso protegido |
| 2 · Calendario | 0.4.0 | Agenda local y panel con datos persistentes | Jornada completa simulada, controles de aplicación y revisión de registros |
| 3 · Piloto privado | 0.5.0 | Primera instalación autorizada en la Raspberry Pi | Acceso privado, recuperación probada, reinicio y uso sin laptop |
| 4 · Ampliaciones | 0.6.0 a 0.9.x | Módulos opcionales elegidos de uno en uno | Cada módulo pasa sus pruebas y puede quedar inactivo sin afectar al núcleo |
| 4 · Estabilización | 1.0.0 | Primera versión estable de uso diario | Revisión de los requisitos obligatorios y pruebas repetibles de operación y recuperación |
| 5 · Evaluación futura | Después de 1.0.0 | Decidir si interesa incorporar inteligencia artificial | Decisión expresa del propietario y revisión separada de privacidad y permisos |

## Antes de iniciar la fase 2

La interfaz base quedó aprobada. Primero se revisarán de forma progresiva las vistas del [mapa de módulos](modules.md). Las etapas 1.2 a 1.9 emplearán datos de ejemplo en memoria. La última revisión visual debe documentar qué datos necesitará cada pantalla y qué vistas se conectarán primero. El orden aprobado sitúa la API después de TASK-029. Ni una etapa disponible ni una maqueta que pase pruebas autorizan el acceso a servicios reales.

## Qué debe resolver el primer piloto

Al comenzar el día, el usuario accede a su panel, identifica qué vence, crea o completa una tarea y consulta una cita local. Puede ver los cambios en otro dispositivo autorizado. El servidor conserva los datos al reiniciar. La recuperación se demuestra con datos de prueba antes de introducir información personal.

Incluye un usuario, preferencias de idioma y zona horaria, tareas con vencimiento y prioridad, eventos locales y una vista de hoy. Se aplazan el registro público, el modo multiusuario, la edición sin conexión al servidor, la sincronización externa, los adjuntos, las recurrencias avanzadas y las automatizaciones. Una interrupción de Internet no debe detener el núcleo local. El acceso remoto puede depender de la conectividad.

## Cómo elegir la siguiente ampliación operativa tras el piloto

Primero se evalúan entrenamiento, nutrición y universidad. Cada incorporación empieza con el flujo manual o local que vaya a usarse. Hevy, Google Calendar y GitHub se evaluarán por separado, con lectura autorizada y una alternativa local donde tenga sentido. Las tareas de esta fase son candidatas y su orden queda abierto.

Trabajo, proyectos de ingeniería, aviación, objetivos profesionales, finanzas personales y estado del servidor quedan en reserva hasta concretar su necesidad. Se excluyen información corporativa confidencial, operaciones bancarias, recomendaciones médicas automáticas y una consola de administración web. Gmail, Drive, Notion, Samsung Health, Home Assistant e impresoras requieren una evaluación posterior de viabilidad y permisos.

Para 1.0.0 se exigirán las funciones elegidas y su confiabilidad. Completar todos los módulos opcionales no es un requisito. La versión estable debe poder permanecer en uso indefinidamente sin añadir IA.
