# Catálogo de pruebas

Las filas definen escenarios y criterios, sin atribuir resultados al sistema. La evidencia de ejecución se registra en `validation` de la [tarea](../project/tasks.json) con fecha, entorno y resultado. Un caso pendiente no cuenta como aprobado. Consultar los [requisitos](../docs/requirements/README.md) y los [controles de seguridad](../docs/security/README.md) para localizar los criterios de cada ID.

## Fase 0

En la raíz del repositorio, desde la laptop, ejecutar `node scripts/validar-proyecto.mjs`. Este comando usa Node.js y Git locales en modo de lectura. Complementar el resultado con la revisión del alcance y de los archivos que se incorporarían a Git.

Para probar el validador por separado, ejecutar `node --test tests/validar-proyecto.test.mjs`. Los [casos de regresión](validar-proyecto.test.mjs) usan ejemplos en memoria. Un resultado satisfactorio valida las reglas de seguimiento, sin demostrar que las funciones del producto estén implementadas.

| ID | Entorno | Procedimiento y resultado esperado |
| --- | --- | --- |
| TEST-001 | Repositorio | Verificar versión, historial, rutas y enlaces locales. Revisar que el plan y las decisiones separen la interfaz, el piloto y las ampliaciones |
| TEST-002 | Repositorio | Comprobar IDs, criterios, cobertura de requisitos, pruebas, estados, dependencias y evidencias de cierre. Una referencia inexistente o un ciclo deben fallar |
| TEST-003 | Git local | Probar nombres ficticios de configuración, claves, exportaciones, bases, registros y dependencias con `git check-ignore`. Confirmar que las plantillas y archivos del proyecto sigan visibles. Revisar el contenido antes de versionarlo |

## Continuidad y revisiones de interfaz

| ID | Entorno | Procedimiento y resultado esperado |
| --- | --- | --- |
| TEST-036 | Copia local | Generar el traspaso, repetir la actualización y comprobar que conserva notas y refleja versión, última entrega y tareas disponibles sin depender del chat |
| TEST-037 | Repositorio | Validar diez perfiles de desarrollo y probar rutas de escritura repetidas, anidadas, independientes y de solo lectura sin lanzar agentes |
| TEST-038 | HTML sin conexión | Recorrer las trece fichas, distinguir tres accesos de demo y diez diseños, filtrar, buscar términos con y sin acento, comprobar el regreso y abrir atajos laterales |
| TEST-039 | Documentación y demo | Comparar catálogo, guía y plan con los estilos y tareas reales. Verificar con las [pruebas de continuidad](continuidad.test.mjs) que la API sigue a 1.2, que el piloto sigue al núcleo y que las ampliaciones se eligen por separado tras el piloto |
| TEST-040 | HTML sin conexión · [Widgets](../frontend/scripts/probar-widgets.mjs) | Crear tarea y cita, mover y ocultar widgets, ajustar columnas y periodos, probar Escape, cancelar y recuperar la disposición desde el panel vacío. Comparar los registros de Tareas y Calendario antes y después. Comprobar que la recarga vuelve a la muestra inicial. |
| TEST-041 | Demo de Entrenamiento | Contrastar dos sesiones sintéticas, sus totales y la unidad de carga. Revisar los estados sin historial y sin acceso externo. |
| TEST-042 | Demo de Nutrición | Ajustar una receta ficticia a dos tamaños y contrastar cantidades, energía, nutrientes y procedencia. Probar datos incompletos. |
| TEST-043 | Demo de Universidad o Trabajo | Modificar una entrega o un turno ficticio según el módulo elegido y comprobar que la agenda refleja un solo registro con su área correcta. |
| TEST-044 | Demo de Ingeniería | Abrir un caso simulado y otro de banco con distintas versiones. Verificar que ninguno se presenta como validación física de un vehículo. |
| TEST-045 | Demo de Impresión 3D | Comparar una impresión estimada y su resultado de ejemplo. Comprobar unidades, precio por masa y ausencia de control físico. |
| TEST-046 | Demo de Aviación, Objetivos o Finanzas | Según la herramienta elegida, probar horas de dos tipos, un hito con fecha o dos importes en monedas distintas con datos ficticios. |
| TEST-047 | Demo de HomeLab | Revisar la vista y su resumen a 360, 768 y 1440 px. Comprobar origen simulado, unidades y estados vacíos y de error. Registrar la revisión de Luis sin consultar equipos reales. |

## Producto y operación

TEST-004 y TEST-005 disponen de [pruebas de navegador](../frontend/scripts/probar-interfaz.mjs) en la fase 1. Las instrucciones de ejecución están en [frontend](../frontend/README.md).

Para TEST-006 y TEST-007, desde la raíz en `[LAPTOP / POWERSHELL]`, ejecutar `.\backend\.venv\Scripts\python.exe -B .\backend\local.py probar` con el [entorno local](../backend/README.md) preparado. La suite comprueba la [validación HTTP](../backend/tests/test_api.py) y la [integridad SQL](../backend/tests/test_integrity.py). La [comparación tras el reinicio](../backend/tests/restart.py) se ejecuta por separado al final del mismo comando. Usar datos sintéticos y accesos de prueba autorizados. Una prueba sobre una instalación aislada no acredita el comportamiento de la Raspberry de producción.

| ID | Entorno | Procedimiento y resultado esperado |
| --- | --- | --- |
| TEST-004 | Interfaz local | Recorrer todas las vistas a 360, 768 y 1440 px de ancho. Verificar teclado, foco, etiquetas, controles táctiles y ausencia de desbordamiento horizontal |
| TEST-005 | Interfaz local | Alternar ejemplos de jornada normal, sin actividad, carga y error. Comprobar español, indicación de demostración y ausencia de datos reales |
| TEST-006 | Backend de prueba | Aplicar migraciones a una base aislada, guardar datos de muestra, reiniciar y comparar campos y recuentos. Repetir desde la versión previa cuando exista |
| TEST-007 | Backend de prueba | Enviar títulos vacíos, intervalos inválidos y datos fuera de los límites definidos. Verificar respuesta de validación y ausencia de escrituras parciales |
| TEST-008 | Aplicación local | Probar inicio y cierre de sesión, sesión expirada y acceso sin permiso a un registro de prueba. Ningún acceso indebido devuelve o modifica datos |
| TEST-009 | Aplicación local | Cambiar tema y zona horaria, volver a entrar y comprobar persistencia y fecha local con un instante conocido |
| TEST-048 | Aplicación local | Guardar orden, visibilidad, columnas y opciones de Hoy. Cerrar sesión, reiniciar y comprobar que otro cliente autorizado recupera la misma vista. Restablecerla y comparar tareas y eventos |
| TEST-049 | Aplicación local | Partir con las ampliaciones deshabilitadas. Activar un módulo ficticio, registrar una muestra, desactivarlo y volver a habilitarlo. Verificar que la selección persiste, se conserva la muestra, las funciones del núcleo siguen disponibles y no hay conexiones externas |
| TEST-010 | Aplicación local | Crear tareas con y sin vencimiento, editar prioridad y completar una. Recargar y comprobar los cambios en la lista |
| TEST-011 | Aplicación local | Crear y editar citas con hora y de día completo. Confirmar que una hora final anterior al inicio no se guarda |
| TEST-012 | Aplicación local | Probar vencimientos a ambos lados de medianoche y eventos que cruzan el día. Contrastar Hoy con la agenda. Ante fallo de la API nunca presentar ejemplos como datos reales |
| TEST-013 | Red de prueba aislada | Iniciar el núcleo sin credenciales externas y sin salida a Internet. Crear y consultar datos por la vía local de prueba. Revisar dependencias y destinos de red para descartar IA y agentes |
| TEST-014 | Raspberry Pi ARM64 | En una ventana autorizada, guardar una tarea, cita y disposición de Hoy desde la laptop. Reiniciar la Raspberry y apagar la laptop. Comprobar los datos y preferencias desde el celular, completar la tarea y consultarla en la tablet. Registrar tiempos, compatibilidad y estado tras el arranque |
| TEST-015 | Piloto aislado | Contrastar configuración de servicios, puertos efectivos y conexiones permitidas. La base y la API interna no tienen rutas directas externas |
| TEST-016 | Raspberry Pi ARM64 | Registrar carga y duración del escenario, CPU en %, RAM en MiB, temperatura en °C y almacenamiento en GiB. Medir crecimiento y probar la alerta con umbral simulado |
| TEST-017 | Recuperación aislada | Verificar dos generaciones cifradas fuera de la microSD. Restaurar una en un destino independiente, comparar integridad y consultas, registrar duración, antigüedad y próxima revisión |
| TEST-018 | Conector de prueba | Simular falta de autorización, indisponibilidad y revocación. Verificar permisos mínimos, reintentos acotados y continuidad de las funciones locales |
| TEST-019 | Dispositivo compatible | Instalar la aplicación web desde el origen HTTPS privado, abrir desde su icono y verificar sesión y acceso. Registrar dispositivo y navegador |
| TEST-020 | Entrenamiento | Importar dos veces la misma muestra y contrastar unidades y recuentos. Documentar viabilidad y permisos antes de cualquier lectura externa de Hevy |
| TEST-021 | Nutrición | Guardar una receta de ejemplo y asignarla al plan semanal. Confirmar ingredientes y objetivos sin alteraciones automáticas |
| TEST-022 | Universidad | Registrar una materia y una entrega, modificar su vencimiento y verificar que solo existe una entrada actualizada en la agenda |
| TEST-023 | Conexión autorizada | Leer un calendario de prueba, identificar el origen y desactivar la conexión. Confirmar que las citas locales siguen intactas |
| TEST-024 | Conexión autorizada | Verificar que solo se ven repositorios de prueba seleccionados y que el módulo local permanece utilizable sin la conexión |
| TEST-025 | Red del piloto | Revisar rutas y aperturas para Cortex en el alcance autorizado. Contrastar accesos privados permitidos y acceso externo denegado. Registrar cualquier punto sin comprobar |
| TEST-026 | Red del piloto | Verificar acceso HTTPS mediante Serve desde un dispositivo autorizado, denegación desde otro fuera de la política y ausencia de publicación con Funnel |
| TEST-027 | Servidor autorizado | Revisar configuración efectiva de SSH para las cuentas relevantes y verificar acceso por clave y rechazo de otros métodos sin exponer material privado |
| TEST-028 | Red del piloto | Comparar matriz esperada y resultados IPv4 e IPv6 de interfaces, reglas de entrada y puertos publicados, incluidos los de contenedores |
| TEST-029 | Entorno de prueba | Usar marcadores ficticios de credencial. Verificar que no aparecen en archivos públicos, historial de cambios de la versión, registros ni respuestas de error |
| TEST-030 | Contenedores de prueba | Revisar usuario, capacidades, montajes y justificación de permisos. Confirmar que ningún servicio recibe privilegios generales ni el socket de Docker |
| TEST-031 | Aplicación de prueba | Revisar escape de texto, protección de escrituras según sesión, consultas parametrizadas y rechazo de operaciones fuera de permisos mediante pruebas de regresión |
| TEST-032 | Aplicación de prueba | Comparar eventos auditados con las acciones realizadas y comprobar que los registros excluyen contenido personal y restringen su lectura |
| TEST-033 | Versión candidata | Revisar dependencias e imágenes exactas de la versión, registrar hallazgos, acciones y decisión de salida antes del piloto |
| TEST-034 | Datos de prueba | Mostrar un texto con una instrucción simulada como contenido literal. Comprobar que no cambia datos ajenos, permisos ni configuración |
| TEST-035 | Candidata a 1.0.0 | Repetir los casos obligatorios del alcance elegido, incluida recuperación. Revisar cobertura, fallos abiertos, límites conocidos y aprobación para uso diario |
