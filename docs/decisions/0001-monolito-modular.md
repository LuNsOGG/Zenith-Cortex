# ADR-001 · Monolito modular y autonomía del núcleo

**Fecha** 2026-12-18 · **Estado** Dirección de diseño para el piloto

## Contexto

El sistema dará servicio a una persona en un equipo de 8 GB de RAM con almacenamiento inicial limitado. Tareas y calendario deben conservar su utilidad cuando falte Internet o un proveedor externo deje de estar disponible.

## Decisión

Agrupar los casos de uso en un backend, con separaciones internas por responsabilidad, una API y una base de datos PostgreSQL. Usar contratos de entrada y salida entre módulos. Mantener las integraciones externas opcionales y fuera de la ruta de arranque. Excluir IA y agentes durante el desarrollo de la versión estable.

## Consecuencias

Hay una sola unidad de publicación del backend. Un fallo interno puede afectarla completa, por lo que harán falta pruebas de regresión y límites de tiempo para futuras conexiones. No se planifican microservicios, clúster ni intermediario de mensajes. Reevaluar si las mediciones de carga o la necesidad de aislamiento justifican más procesos.

Se comprobará con NFR-006, NFR-007 y NFR-011 del [catálogo](../requirements/README.md).
