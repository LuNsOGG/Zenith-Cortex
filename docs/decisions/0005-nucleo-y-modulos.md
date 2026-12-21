# ADR-005 · Núcleo operativo y módulos bajo demanda

**Fecha** 2026-12-20 · **Estado** Plan aprobado por Luis

## Motivo

Luis quiere usar Zenith Cortex en sus dispositivos con la laptop apagada y decidir cómo personalizar cada herramienta a partir de necesidades concretas. Completar todas las maquetas antes del servidor retrasaría ese uso y obligaría a decidir ahora flujos que aún pueden cambiar.

## Decisión

La demo 0.1.2 cierra la primera etapa de interfaz. Se sustituye el orden acordado el 18 de diciembre que condicionaba la API a las revisiones 1.3 a 1.9. Se mantienen el [monolito modular](0001-monolito-modular.md), el [desarrollo local](0002-desarrollo-local.md), la [demo portátil](0003-demo-portatil.md) y las reglas de [continuidad](0004-continuidad.md).

1. Preparar primero el núcleo local de un propietario con sesión, preferencias, tareas, calendario y personalización persistente de Hoy. Definir cómo incorporar módulos y conectores sin depender de ninguno.
2. Probar el núcleo en la Raspberry Pi 4 como nube privada cuando se autorice el piloto. Verificar acceso desde los dispositivos previstos, uso sin laptop, reinicio, copias y recuperación.
3. Tras el piloto, diseñar, probar y habilitar por separado las ampliaciones que Luis elija. El uso diario orientará sus vistas, campos y widgets.

## Consecuencias

- TASK-006 puede seguir a TASK-022. TASK-023 a TASK-029 quedan como candidatas de fase 4 tras TASK-014, sin dependencias entre ellas. El campo `demo_stage` conserva la referencia del catálogo de 0.1.2. Para planificar se usan `phase` y `dependencies`.
- Ocultar un widget afecta a la vista de Hoy. Desactivar un módulo conserva sus datos y deja operativo el núcleo. Conectar una cuenta externa requiere una autorización independiente.
- Se conserva la versión 0.1.2. Este acuerdo actualiza el plan y sus comprobaciones. El desarrollo de la fase 2, el acceso a equipos y el despliegue quedan pendientes de autorización.
