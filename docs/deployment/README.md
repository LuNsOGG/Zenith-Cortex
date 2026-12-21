# Plan de despliegue y recuperación

Documento de planificación para la fase 3. Esta versión no contiene instaladores ni requiere acceso al servidor.

La nube privada prevista en [ADR-005](../decisions/0005-nucleo-y-modulos.md) se probará en una sola Raspberry Pi 4 después de validar el núcleo local en TASK-010. El piloto incluirá Hoy, Planificación y Configuración con las ampliaciones inactivas. TASK-011 a TASK-014 cubren el inventario, la instalación autorizada, la recuperación y el uso con la laptop apagada.

| Entorno | Función | Datos permitidos |
| --- | --- | --- |
| Desarrollo en laptop | Interfaz, API, migraciones y pruebas rápidas | Ejemplos ficticios |
| Pruebas aisladas | Ensayar la instalación, los fallos y la recuperación | Conjuntos de datos reproducibles |
| Piloto en Raspberry Pi 4 ARM64 | Confirmar el comportamiento en el equipo destino | Datos de prueba hasta validar acceso y recuperación |
| Uso diario | Operar una versión identificada y aprobada | Datos personales protegidos y respaldados |

## Antes del piloto

1. Identificar versión, equipo y entorno. Verificar el estado real de sistema, almacenamiento, interfaces, acceso SSH y firewall mediante una revisión autorizada de solo lectura. Conservar las configuraciones existentes.
2. Acordar cómo localizar el servidor en la red, qué dispositivos podrán acceder, el destino de respaldos y la estrategia de recuperación de acceso. Cualquier ajuste del router requiere autorización específica.
3. Probar la aplicación local, las migraciones y la configuración de ejemplo. Registrar las versiones de dependencias e imágenes y comprobar su compatibilidad con ARM64.
4. Preparar instalación, verificación y plan de recuperación de la versión anterior sin descartar datos. Documentar riesgos y obtener autorización antes de desplegar.

## Criterios de salida

- Acceso HTTPS privado desde los dispositivos permitidos. Comprobar políticas IPv4 e IPv6, rutas efectivas y ausencia de publicación directa de PostgreSQL y de servicios internos.
- Reinicio con recuperación de servicios y datos, uso sin laptop y prueba local sin dependencia de Internet. Medir recursos y comportamiento con poco espacio mediante un escenario simulado.
- Al menos dos generaciones de respaldo cifrado en un medio distinto de la microSD. Elegir entre laptop, almacenamiento externo u otro medio autorizado. Si el destino está desconectado, registrar el fallo y definir reintentos acotados y aviso.
- Restauración en un entorno independiente, con comprobación de integridad y consultas de muestra. Acordar pérdida máxima de datos tolerable, tiempo de recuperación, periodicidad, custodia de claves y retención. No automatizar eliminaciones sin permiso expreso para cada una.

GitHub conserva código y documentación. Los datos operativos requieren su propio respaldo. La segunda Raspberry Pi queda excluida. Ver [pruebas](../../tests/README.md) y [seguridad](../security/README.md).
