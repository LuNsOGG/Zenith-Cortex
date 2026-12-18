# ADR-002 · Desarrollo local y piloto en una sola Raspberry Pi

**Fecha** 2026-12-18 · **Estado** Secuencia acordada

## Contexto

La laptop permite iterar sobre la interfaz y los flujos de usuario antes de operar el servidor. El destino usa ARM64, microSD y refrigeración activa. La segunda Raspberry está dedicada a otro uso.

## Decisión

Diseñar y desarrollar primero en la laptop con datos ficticios. Después de la revisión visual, conectar una función a la vez al backend local. Al llegar al piloto, validar compatibilidad ARM64, acceso privado y recuperación en la Raspberry Pi 4 designada. La operación diaria no dependerá de que la laptop esté encendida.

## Consecuencias

Una prueba en Windows no acredita compatibilidad con ARM64, persistencia tras reinicio ni acceso desde otros equipos. Se exigirá evidencia separada para cada entorno. El servidor único carece de redundancia. Se validará la restauración de una copia cifrada externa antes de usar datos personales.

Ver [entornos y condiciones de paso](../deployment/README.md) y [plan de entregas](../../project/roadmap.md).
