# Seguridad y privacidad

Este catálogo recoge los 23 controles iniciales del propietario. Cada criterio describe la evidencia que se exigirá. Ningún control del servidor se da por verificado por aparecer en esta lista. Los criterios de prioridad y estado se explican en [requisitos](../requirements/README.md) y los escenarios en [pruebas](../../tests/README.md).

En 0.2.0 la verificación de SEC-011 corresponde a las entradas de la [API de la laptop](../../backend/README.md) con datos ficticios. Se debe repetir para cada nueva entrada o conector. La API aún carece de autenticación de usuario y solo se ejecuta en el entorno local de desarrollo.

## Riesgos que condicionan el piloto

| Riesgo | Qué debe demostrarse antes de usar datos reales |
| --- | --- |
| Un servicio queda accesible fuera de la red prevista | Revisar rutas de entrada, interfaces IPv4 e IPv6 y puertos publicados desde equipos autorizados y no autorizados para la aplicación |
| Una sesión o una integración concede más acceso del requerido | Comprobar permisos en la API, revocación y separación entre datos externos e instrucciones |
| Un fallo de la microSD afecta al único servidor | Restaurar fuera del entorno activo una copia cifrada almacenada en otro medio |
| Archivos personales llegan a Git, registros o capturas | Revisar los cambios y probar la ausencia de valores sensibles mediante marcadores ficticios |
| Una interrupción externa impide trabajar localmente | Probar el núcleo aislado de Internet y de proveedores opcionales |

## Controles

| ID | Requisito | Prioridad | Criterio de aceptación | Estado | Prueba |
| --- | --- | --- | --- | --- | --- |
| SEC-001 | Mantener privada la aplicación | P0 | El servicio carece de una ruta pública configurada y las comprobaciones externas autorizadas no obtienen acceso | Pendiente | TEST-025 |
| SEC-002 | Mantener el router sin aperturas para Cortex | P0 | La solución no requiere cambios de reenvío de puertos. Se registra el alcance de la revisión autorizada del router | Pendiente | TEST-025 |
| SEC-003 | Usar Tailscale para acceso remoto privado | P0 | Solo los dispositivos autorizados de la red privada alcanzan la entrada remota de la aplicación | Pendiente | TEST-026 |
| SEC-004 | Utilizar HTTPS mediante Tailscale Serve | P0 | Se verifica el acceso HTTPS privado y que Funnel no está habilitado para Cortex | Pendiente | TEST-026 |
| SEC-005 | Mantener SSH por clave Ed25519 | P0 | La sesión autorizada por clave funciona y la configuración efectiva rechaza contraseña y autenticación interactiva por teclado | Pendiente | TEST-027 |
| SEC-006 | Impedir acceso SSH directo como root | P0 | La configuración efectiva aplicable al usuario root deniega ese inicio de sesión | Pendiente | TEST-027 |
| SEC-007 | Aplicar restricciones IPv4 e IPv6 | P0 | Las reglas efectivas se corresponden con la matriz de accesos autorizada en ambas familias | Pendiente | TEST-028 |
| SEC-008 | Mantener secretos fuera de Git, código, registros e interfaz | P0 | Los marcadores de prueba no aparecen en archivos versionables, registros, respuestas de error ni recursos públicos | Pendiente | TEST-003, TEST-029 |
| SEC-009 | Aislar PostgreSQL | P0 | La base de datos solo admite conexiones internas previstas y carece de puerto publicado al exterior | Pendiente | TEST-015 |
| SEC-010 | Reducir privilegios de los contenedores | P0 | Se revisan usuarios, permisos, volúmenes y capacidades de cada servicio. No hay modo privilegiado ni acceso al socket de Docker | Pendiente | TEST-030 |
| SEC-011 | Validar entradas y datos de terceros | P0 | Se rechazan formatos, tamaños e intervalos inválidos sin cambios parciales en los datos | Verificado | TEST-007 |
| SEC-012 | Prevenir XSS, CSRF, inyección SQL y accesos indebidos | P0 | Se verifican el tratamiento de texto, la protección de escrituras según el mecanismo de sesión, las consultas parametrizadas y la autorización | Pendiente | TEST-031 |
| SEC-013 | Auditar operaciones relevantes | P0 | Cada operación definida como auditable registra actor, acción, instante y resultado sin copiar contenido privado | Pendiente | TEST-032 |
| SEC-014 | Autenticar y autorizar en la aplicación | P0 | La API deniega consultas y cambios sin permiso aun cuando el origen pertenezca a la red privada | Pendiente | TEST-008 |
| SEC-015 | Crear respaldos cifrados y versionados | P0 | Hay al menos dos generaciones de prueba fuera de la microSD, con integridad verificable y clave separada | Pendiente | TEST-017 |
| SEC-016 | Probar periódicamente la restauración | P0 | Se acuerda la frecuencia, se documenta una restauración aislada satisfactoria y se registra la siguiente revisión | Pendiente | TEST-017 |
| SEC-017 | Revisar vulnerabilidades de dependencias e imágenes | P0 | Se conserva un informe por versión con resolución o decisión explícita para los hallazgos que afecten al piloto | Pendiente | TEST-033 |
| SEC-018 | Limitar permisos de integraciones y futuros agentes | P0 | Cada conector autorizado tiene permisos documentados y revocables. Los agentes quedan fuera del alcance actual | Aplazado | TEST-018 |
| SEC-019 | Comprobar el aislamiento por dispositivo e interfaz | P0 | La matriz de acceso muestra los resultados reales desde orígenes permitidos y denegados para cada interfaz activa | Pendiente | TEST-025, TEST-028 |
| SEC-020 | Controlar la publicación de puertos de Docker | P0 | Se comparan los puertos declarados, los efectivos y las reglas de red. No hay rutas directas a la API interna ni a la base fuera del acceso previsto | Pendiente | TEST-015, TEST-028 |
| SEC-021 | Tratar contenido externo como datos sin autoridad | P0 | Un texto importado con instrucciones simuladas no ejecuta acciones, cambia permisos ni revela información | Pendiente | TEST-034 |
| SEC-022 | Proteger datos personales, tokens y auditoría | P0 | Los accesos a registros, copias y credenciales están limitados. Los respaldos y las evidencias se revisan con datos ficticios | Pendiente | TEST-017, TEST-029, TEST-032 |
| SEC-023 | Evitar el envío de datos personales a proveedores de IA | P0 | El producto autónomo no incorpora clientes de IA ni transmite datos a esos servicios. Cualquier cambio futuro exige autorización y minimización | Pendiente | TEST-013 |

## Decisiones por resolver

Antes de operar el piloto, acordar el alta inicial y la recuperación de la cuenta, la matriz de accesos, la custodia de claves, la retención del historial y un destino de respaldo disponible fuera de la microSD. La rotación o eliminación de datos requiere permiso expreso en cada ocasión.

Las exclusiones de Git cubren rutas conocidas. La revisión de archivos nuevos y del contenido de los cambios sigue siendo necesaria. Las evidencias de prueba deben indicar versión, entorno, fecha y resultado sin publicar direcciones privadas, identificadores personales ni credenciales.
