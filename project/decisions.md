# Índice de decisiones

Los registros técnicos viven en [docs/decisions](../docs/decisions/). En este índice se conserva el motivo de las decisiones de producto que condicionan el trabajo futuro.

| Acuerdo | Motivo y consecuencia |
| --- | --- |
| [ADR-001 · Monolito modular](../docs/decisions/0001-monolito-modular.md) | Una sola persona y un servidor de recursos limitados. Las integraciones deben poder desactivarse |
| [ADR-002 · Desarrollo local](../docs/decisions/0002-desarrollo-local.md) | Probar los flujos en la laptop y reservar la verificación ARM64 y de red para un piloto autorizado |
| [ADR-003 · HTML portátil](../docs/decisions/0003-demo-portatil.md) | La experiencia se puede revisar sin conexión. Los datos de ejemplo quedan aislados de la futura API |
| [ADR-004 · Continuidad y coordinación](../docs/decisions/0004-continuidad.md) | Separar datos canónicos, resumen de sesión y trabajo de especialistas para poder cambiar de chat y equipo |

## Decisiones del propietario · 2026-12-18

- Se aprobó el diseño inicial con tema oscuro, violeta, formas orbitales y un tema claro opcional. Evitar imágenes de fondo. Conservar el saludo con el nombre de pila Luis.
- El calendario es una parte del producto. El panel diario reunirá resúmenes de herramientas independientes. La primera ampliación prepara la navegación, sin adelantar las funciones de cada módulo.
- Completar primero la secuencia de revisión visual 1.1 a 1.9. Para iniciar el backend se necesita una entrega visual revisada y autorización de la fase 2.
- Automatizar el trabajo de desarrollo sin añadir asistentes al producto. El propietario mantiene la decisión sobre eliminaciones, publicación, acceso a cuentas y cambios de infraestructura.

Si cambia una decisión, añadir una nueva entrada con su fecha, el motivo y el acuerdo al que sustituye. Conservar la historia.
