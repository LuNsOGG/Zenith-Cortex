# Mapa funcional de Zenith Cortex

Hoy, Planificación y Configuración forman el núcleo. En la fase 2 se conectarán al backend local. El piloto de fase 3 deberá funcionar con las otras diez áreas inactivas. Luis elegirá cada ampliación en fase 4 según su uso diario.

La columna **Demo 0.1.2** conserva la referencia del [catálogo portátil](../frontend/src/catalog.json) para identificar las propuestas originales. La columna **Plan vigente** sigue la [hoja de ruta](roadmap.md). Por ejemplo, Configuración forma parte del núcleo aunque su ficha original mencione 1.9.

| Módulo | Grupo | Apartados previstos | Demo 0.1.2 | Plan vigente |
| --- | --- | --- | --- | --- |
| Hoy | Organización | Panel diario · Progreso orbital · Widgets personalizables | 1.2 | 2 · Núcleo |
| Planificación | Organización | Tareas · Calendario · Hábitos y recordatorios | 1.2 | 2 · Núcleo |
| Configuración | Sistema | Perfil · Apariencia y hora · Conexiones y permisos | 1.9 | 2 · Núcleo |
| Entrenamiento | Personal | Historial de Hevy · Rutinas y marcas · Progreso semanal | 1.3 | 4 · Bajo demanda |
| Nutrición | Personal | Recetario · Registro diario · Plan semanal | 1.4 | 4 · Bajo demanda |
| Universidad | Estudio y trabajo | Semestres · Evaluaciones · Entregas y exámenes | 1.5 | 4 · Bajo demanda |
| Trabajo | Estudio y trabajo | Horario · Pendientes · Vacaciones | 1.5 | 4 · Bajo demanda |
| Ingeniería | Ingeniería | Proyectos · Pruebas y requisitos · Repositorios | 1.6 | 4 · Bajo demanda |
| Impresión 3D | Ingeniería | Impresoras y perfiles · Filamentos · Cola e historial | 1.7 | 4 · Bajo demanda |
| Aviación | Ingeniería | Bitácora · Horas de vuelo · Formación | 1.8 | 4 · Bajo demanda |
| Finanzas | Personal | Movimientos · Presupuestos · Ahorro | 1.8 | 4 · Bajo demanda |
| Objetivos | Organización | Metas · Desarrollo profesional · Seguimiento | 1.8 | 4 · Bajo demanda |
| HomeLab | Sistema | Recursos · Servicios · Respaldos | 1.9 | 4 · Bajo demanda |

## Activación prevista

- La fase 2 prepara el control de módulos con un ejemplo ficticio. Una ficha de diseño por sí sola no permite habilitar una herramienta pendiente de desarrollo.
- Cada módulo opcional tendrá una elección independiente. Desactivarlo conserva sus registros y deja disponibles las funciones del núcleo. Ocultar su widget solo cambia la presentación de Hoy.
- Los servicios externos se evalúan por separado. Activar un módulo local no concede acceso a una cuenta.

## Contratos y límites por área

- **Hoy.** Lee resúmenes de los demás módulos y conserva su origen. No duplica tareas.
- **Planificación.** Fechas locales para el día completo, instantes con zona para citas. Un origen y un ID por registro.
- **Configuración.** La demo usa preferencias temporales. El núcleo operativo conservará el perfil, la distribución de Hoy y la selección de módulos. No se guardan credenciales en el navegador.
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
