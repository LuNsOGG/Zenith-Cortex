# ADR-006 · Persistencia local de prueba

**Fecha** 2026-12-20 · **Estado** Aplicada en 0.2.0 para la laptop

## Motivo

El [plan del núcleo](0005-nucleo-y-modulos.md) requiere saber qué datos sobrevivirán al reinicio antes de conectar la interfaz. Las fechas de vencimiento y los días completos deben mantener su fecha local. Una cita con hora puede empezar y terminar en días distintos, incluso al cambiar de año.

## Decisión

- Usar FastAPI y Pydantic para las entradas, SQLAlchemy con psycopg para las transacciones y Alembic para el esquema de PostgreSQL. Cada alta o lote se valida completo y se confirma en una sola transacción.
- Planificación conserva la actividad con UUID y procedencia local. Los vencimientos son fechas con hora local opcional. Los eventos usan una fecha civil o dos instantes normalizados a UTC. Hoy reutilizará esa información y Configuración guardará preferencias por separado.
- Mantener la demo portátil aislada. La API de prueba admite solo datos sintéticos y escucha en la propia laptop. Un rol local sin privilegios de superusuario es propietario de la base de laboratorio. El lanzador separa desarrollo y pruebas en instancias distintas.
- Conservar cada instancia de prueba. La migración inicial solo avanza. Una reversión que afecte a datos requiere evaluación y autorización específica.

## Consecuencias

El [procedimiento local](../../backend/README.md) permite repetir altas, rechazos y reinicios desde una base vacía. Los datos de prueba ocupan espacio fuera de Git. Antes de introducir datos personales faltan la sesión del propietario, comprobaciones de pertenencia, aislamiento del piloto y recuperación verificable. Habrá que definir la migración de las filas existentes al incorporar al propietario. Esta decisión deja abiertos el empaquetado ARM64 y la operación en la Raspberry Pi.
