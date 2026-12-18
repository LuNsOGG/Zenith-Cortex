# Mapa funcional de Zenith Cortex

Las trece áreas tienen una ficha navegable. Hoy, Planificación y Configuración ya tienen vistas de demostración. Las otras diez fichas describen las funciones previstas. Los atajos para ver tareas relacionadas reutilizan los filtros de la demo. La etapa indica la siguiente revisión de interfaz, sin implicar que se haya conectado un servicio.

El [catálogo utilizado por la aplicación](../frontend/src/catalog.json) contiene los nombres, grupos, destinos y apartados. La [hoja de ruta](roadmap.md) ordena la entrega. La fuente de cada dato conserva su propiedad cuando se muestra en otro módulo.

| Módulo | Grupo | Apartados previstos | Etapa |
| --- | --- | --- | --- |
| Hoy | Organización | Panel diario · Progreso orbital · Widgets previstos | 1.2 |
| Planificación | Organización | Tareas · Calendario · Hábitos y recordatorios | 1.2 |
| Configuración | Sistema | Perfil · Apariencia y hora · Conexiones y permisos | 1.9 |
| Entrenamiento | Personal | Historial de Hevy · Rutinas y marcas · Progreso semanal | 1.3 |
| Nutrición | Personal | Recetario · Registro diario · Plan semanal | 1.4 |
| Universidad | Estudio y trabajo | Semestres · Evaluaciones · Entregas y exámenes | 1.5 |
| Trabajo | Estudio y trabajo | Horario · Pendientes · Vacaciones | 1.5 |
| Ingeniería | Ingeniería | Proyectos · Pruebas y requisitos · Repositorios | 1.6 |
| Impresión 3D | Ingeniería | Impresoras y perfiles · Filamentos · Cola e historial | 1.7 |
| Aviación | Ingeniería | Bitácora · Horas de vuelo · Formación | 1.8 |
| Finanzas | Personal | Movimientos · Presupuestos · Ahorro | 1.8 |
| Objetivos | Organización | Metas · Desarrollo profesional · Seguimiento | 1.8 |
| HomeLab | Sistema | Recursos · Servicios · Respaldos | 1.9 |

## Contratos y límites por área

- **Hoy.** Lee resúmenes de los demás módulos y conserva su origen. No duplica tareas.
- **Planificación.** Fechas locales para el día completo, instantes con zona para citas. Un origen y un ID por registro.
- **Configuración.** Las preferencias son temporales. No se guardan credenciales en el navegador.
- **Entrenamiento.** Distinguir kg y lb, duración y fecha de origen. Probar archivos ficticios y evitar duplicados. La lectura oficial de Hevy requiere evaluar acceso y permisos.
- **Nutrición.** Registrar gramos, ml, porciones y fuente de los valores. Distinguir kcal, g, mg y µg. Un valor desconocido no equivale a cero. Sin recomendaciones clínicas ni cambios automáticos de metas.
- **Universidad.** Conservar identificadores de materia y periodo, escala de calificación y pesos. Una modificación actualiza el vínculo con la agenda.
- **Trabajo.** Solo planificación personal. Excluir contenido corporativo y cuentas de empresa.
- **Ingeniería.** Conservar unidades, versión, origen y entorno de prueba. Distinguir simulación, banco y validación física. GitHub requerirá permiso de lectura por repositorio.
- **Impresión 3D.** Distinguir masa en g, duración, moneda y costos de material y energía. Separar valores del laminador y mediciones reales. Sin control de impresoras.
- **Aviación.** Conservar horas y minutos sin confundir horas decimales. Registro personal, sin uso operacional ni certificación.
- **Finanzas.** Módulo opcional. Conservar moneda y precisión de cada importe. Excluir conexiones bancarias y operaciones automáticas.
- **Objetivos.** Distinguir avance manual y calculado, unidad de medida y plazo. Los recordatorios reutilizan Planificación.
- **HomeLab.** Indicar origen y fecha de medición, °C, %, MiB y GiB. Solo ejemplos hasta la validación autorizada del equipo. Sin consola remota.

## Reglas compartidas

Cada ficha incluye el caso de uso y sus apartados antes de construir su vista. Los módulos nuevos deben tener un identificador estable, responsable de los datos, unidad, criterio de aceptación, prueba y tratamiento de ausencia de datos. Los servicios externos se evaluarán por separado. Una integración no disponible deja el contenido local accesible.

El panel diario recibirá resúmenes opcionales. Planificación podrá representar una entrega, un entrenamiento o un hito mediante su referencia de origen. La edición y el cambio de estado se reflejarán sin producir copias independientes. Estos contratos guían las siguientes etapas.
