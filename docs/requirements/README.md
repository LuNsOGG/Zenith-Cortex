# Requisitos de producto y de proyecto

El alcance se deriva del planteamiento original y de la decisión posterior de construir primero un producto autónomo. Las prioridades son una propuesta inicial. Los controles SEC conservan sus identificadores en el [catálogo de seguridad](../security/README.md).

- **P0** es obligatorio para cerrar la entrega en la que se aplica. **P1** es importante para esa entrega. **P2** es candidato para una ampliación.
- **Pendiente** indica falta de evidencia. **Verificado** exige haber cumplido el criterio en el entorno indicado. **Aplazado** deja el requisito fuera del piloto.
- Cada fila se relaciona por ID con [tasks.json](../../project/tasks.json) y con el [catálogo de pruebas](../../tests/README.md). Los identificadores son estables aunque se cambie el orden de desarrollo.

## Organización

| ID | Requisito | Prioridad | Criterio de aceptación | Estado | Prueba |
| --- | --- | --- | --- | --- | --- |
| NFR-001 | Mantener una estructura navegable y versionada | P0 | El índice enlaza las áreas de trabajo, la versión figura en el historial y el plan distingue desarrollo, piloto y ampliaciones | Verificado | TEST-001 |
| NFR-002 | Conservar trazabilidad entre requisitos, trabajo y pruebas | P0 | Cada requisito tiene una tarea y una prueba. Los IDs son únicos, las dependencias no forman ciclos y los cierres contienen evidencia | Verificado | TEST-002 |
| NFR-003 | Excluir de Git configuración privada y datos de ejecución | P0 | Los ejemplos de rutas privadas de TEST-003 se ignoran y las plantillas y registros del proyecto se pueden versionar | Verificado | TEST-003 |

## Primera interfaz y piloto

| ID | Requisito | Prioridad | Criterio de aceptación | Estado | Prueba |
| --- | --- | --- | --- | --- | --- |
| FR-001 | Navegar entre Hoy, Tareas, Calendario y Configuración | P0 | Se alcanza cada vista desde el menú y se identifica cuál está activa en los tres formatos de pantalla | Verificado | TEST-004 |
| FR-002 | Visualizar un resumen diario con ejemplos | P0 | El panel de demostración indica la fecha, las tareas prioritarias y los próximos eventos. Prevé carga, ausencia de datos y error | Verificado | TEST-005 |
| FR-003 | Iniciar y cerrar una sesión personal | P0 | Sin una sesión válida se rechaza el acceso a información personal. Tras cerrar sesión no se puede reutilizar | Pendiente | TEST-008 |
| FR-004 | Configurar preferencias | P1 | La zona horaria y el tema elegidos persisten entre sesiones. La fecha inicial corresponde a la zona configurada | Pendiente | TEST-009 |
| FR-005 | Gestionar tareas locales | P0 | Se puede crear, editar y completar una tarea con título, prioridad y vencimiento opcional. El resultado persiste al recargar | Pendiente | TEST-010 |
| FR-006 | Consultar y editar un calendario local | P0 | Se crea y modifica una cita, se admite un evento de día completo y se rechaza un intervalo horario inválido | Pendiente | TEST-011 |
| FR-007 | Mostrar tareas y eventos reales en Hoy | P0 | El panel refleja los cambios confirmados sin duplicar entradas y usa los límites del día en la zona elegida | Pendiente | TEST-012 |
| FR-020 | Conservar el diseño de Hoy por propietario | P0 | Orden, visibilidad, columnas y opciones se recuperan en otra sesión y tras reiniciar. Restablecer la vista conserva tareas y eventos | Pendiente | TEST-048 |
| FR-021 | Habilitar y deshabilitar módulos disponibles por separado | P0 | Las ampliaciones empiezan inactivas. El propietario puede cambiar su selección sin perder registros, afectar al núcleo ni conectar servicios automáticamente | Pendiente | TEST-049 |

## Calidad y operación

| ID | Requisito | Prioridad | Criterio de aceptación | Estado | Prueba |
| --- | --- | --- | --- | --- | --- |
| NFR-004 | Diseñar en español para teclado y pantalla táctil | P0 | Los controles principales tienen nombre, foco visible y navegación por teclado. Las tres vistas de prueba caben sin desplazamiento horizontal de página | Verificado | TEST-004 |
| NFR-005 | Aislar la demostración del producto operativo | P0 | Todos los datos de la primera interfaz son ficticios e identificables. El modo operativo no usa ejemplos cuando falta la API | Pendiente | TEST-005, TEST-012 |
| NFR-006 | Conservar los datos y versionar el esquema | P0 | Las migraciones se aplican a una instancia de prueba vacía y al esquema anterior cuando exista. Tras reiniciar se recuperan las mismas filas | Verificado | TEST-006 |
| NFR-007 | Operar localmente sin IA, agentes ni proveedores externos | P0 | Con salida a Internet interrumpida en pruebas y sin credenciales externas, la API local permite consultar y modificar tareas y citas | Pendiente | TEST-013 |
| NFR-008 | Operar en una Raspberry Pi 4 ARM64 sin la laptop | P0 | Los servicios se recuperan tras reinicio y se completa un flujo desde otro dispositivo autorizado con la laptop apagada | Pendiente | TEST-014 |
| NFR-009 | Medir el uso de recursos del servidor | P1 | Se registran RAM, CPU, temperatura, espacio y crecimiento de datos y registros bajo carga definida. Se acuerdan límites y alertas antes de producción | Pendiente | TEST-016 |
| NFR-010 | Recuperar el servicio con datos íntegros | P0 | Se restaura una copia externa en un entorno aislado y se comprueban integridad, consultas, tiempo de recuperación y antigüedad de la copia | Pendiente | TEST-017 |
| NFR-011 | Aislar integraciones opcionales | P0 | Una integración deshabilitada, sin permisos o con error no impide abrir, editar ni conservar datos locales | Aplazado | TEST-018 |
| NFR-012 | Permitir el uso como aplicación web instalable | P1 | Un dispositivo compatible abre la instalación desde su icono sobre el acceso HTTPS autorizado. Se documentan las plataformas verificadas | Pendiente | TEST-019 |
| NFR-013 | Demostrar estabilidad antes de 1.0.0 | P0 | La versión candidata supera las pruebas obligatorias del alcance acordado y documenta fallos conocidos y una recuperación repetible | Pendiente | TEST-035 |

## Continuidad y ampliación de la interfaz

La etapa 1.2 cierra la demo local. [ADR-005](../decisions/0005-nucleo-y-modulos.md) sitúa las revisiones opcionales de FR-013 a FR-019 en fase 4, después del piloto. Las integraciones operativas conservan sus propios requisitos y su propia validación.

| ID | Requisito | Prioridad | Criterio de aceptación | Estado | Prueba |
| --- | --- | --- | --- | --- | --- |
| NFR-014 | Retomar el trabajo desde una copia del proyecto | P0 | El inicio identifica la versión y la siguiente tarea sin abrir un chat anterior. El cierre preserva las notas manuales | Verificado | TEST-036 |
| NFR-015 | Coordinar especialistas de desarrollo | P0 | Hay diez perfiles identificables, una responsabilidad de integración y una comprobación de rutas de escritura declaradas | Verificado | TEST-037 |
| FR-011 | Explorar los módulos y sus funciones | P0 | Se consultan trece fichas con sus apartados, se distinguen vistas disponibles y futuras, y funcionan accesos rápidos, búsqueda y filtros | Verificado | TEST-038 |
| NFR-016 | Conservar el lenguaje visual y la secuencia de trabajo | P0 | La guía identifica los estilos y anchos aplicados. El mapa y el registro sitúan el núcleo después de 1.2 y los módulos opcionales tras el piloto, sin un orden obligatorio | Verificado | TEST-039 |
| FR-012 | Elegir qué aparece en Hoy y cómo se ordena | P1 | El cambio de orden y visibilidad se refleja en Hoy en escritorio y celular, y se puede volver a la vista inicial. | Verificado | TEST-040 |

## Vistas opcionales de fase 4

| ID | Requisito | Prioridad | Criterio de aceptación | Estado | Prueba |
| --- | --- | --- | --- | --- | --- |
| FR-013 | Revisar sesiones, rutinas y progreso con muestras de entrenamiento | P2 | Se recorre una sesión y se comparan series, repeticiones y cargas con unidad y periodo indicados. | Aplazado | TEST-041 |
| FR-014 | Revisar recetas, porciones y registro de nutrientes | P2 | Al cambiar porciones se conservan proporciones y unidades y se distinguen los valores desconocidos de los ceros. | Aplazado | TEST-042 |
| FR-015 | Relacionar materias, entregas y jornadas personales con la planificación | P2 | En el módulo elegido se distingue el origen de cada actividad y un cambio de fecha se refleja una sola vez en la agenda. | Aplazado | TEST-043 |
| FR-016 | Explorar proyectos, hitos y evidencias por versión | P2 | Se puede ir del requisito a la evidencia y distinguir el entorno de cada prueba. | Aplazado | TEST-044 |
| FR-017 | Explorar perfiles, inventario y costos de impresión | P2 | Cada pieza diferencia material, duración, moneda y costo previsto de los valores medidos. | Aplazado | TEST-045 |
| FR-018 | Revisar una bitácora, metas y un presupuesto manual | P2 | Según el módulo elegido, se distinguen vuelos y simulador, el progreso de metas o las cantidades por moneda. | Aplazado | TEST-046 |
| FR-019 | Revisar la telemetría de ejemplo de HomeLab y su integración en Hoy | P2 | Se identifica el origen simulado de cada indicador y se revisan la vista y su resumen opcional con Luis. | Aplazado | TEST-047 |

## Candidatos para la fase 4

| ID | Requisito | Prioridad | Criterio de aceptación | Estado | Prueba |
| --- | --- | --- | --- | --- | --- |
| FR-008 | Consultar el historial de entrenamiento | P2 | Se muestran fechas, series, repeticiones y cargas con sus unidades desde una importación de ejemplo | Aplazado | TEST-020 |
| FR-009 | Planificar comidas con recetas personales | P2 | Se guarda una receta con sus ingredientes y se asigna a un día de la semana sin cambiar objetivos nutricionales | Aplazado | TEST-021 |
| FR-010 | Organizar entregas universitarias | P2 | Una entrega vinculada a una materia y a un semestre se refleja en la agenda una sola vez | Aplazado | TEST-022 |
| INT-001 | Evaluar Hevy en modo de lectura | P2 | Se documentan acceso oficial, coste y permisos. Se demuestra una importación sin duplicados aun sin acceso a la API | Aplazado | TEST-020 |
| INT-002 | Evaluar Google Calendar con acceso limitado | P2 | Una prueba autorizada de lectura distingue el origen de los eventos y deja intactas las citas locales al desconectar | Aplazado | TEST-023 |
| INT-003 | Evaluar GitHub para proyectos seleccionados | P2 | Solo se consultan repositorios autorizados y la vista local funciona al retirar el acceso | Aplazado | TEST-024 |

Para incorporar otro módulo se definirá primero su caso de uso, criterio de aceptación y prueba. El resto de las ideas permanece en el [plan de entregas](../../project/roadmap.md).
