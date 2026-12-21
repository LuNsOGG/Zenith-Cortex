# Historial de cambios

Las versiones siguen el formato `mayor.menor.parche`. Durante la etapa `0.x` cada hito delimita alcance y pruebas. Una entrada identifica trabajo en el repositorio, sin implicar que se haya publicado o desplegado.

## 0.2.0 — 2026-12-20

### API local y persistencia de prueba

- FastAPI, SQLAlchemy y PostgreSQL para crear y consultar tareas y eventos de prueba, incluso en lotes de hasta 100 registros. [ADR-006](docs/decisions/0006-api-local.md) establece el tratamiento de fechas, instantes y procedencia.
- Primera migración de Alembic y [lanzador de la laptop](backend/README.md) con instancias distintas para desarrollo y pruebas. El modo de prueba compara las lecturas HTTP antes y después de reiniciar PostgreSQL.
- 53 pruebas de backend superadas. Se verificaron datos ficticios, validaciones y reversión de transacciones fallidas. La demo portátil sigue en 0.1.2, aislada de la API.
- El traspaso prioriza la fase más avanzada cuando coinciden las fechas de cierre.

## Plan actualizado — 2026-12-20

- [ADR-005](docs/decisions/0005-nucleo-y-modulos.md) sitúa el backend local después de 0.1.2 y la nube privada antes de los módulos bajo demanda. Se conservan las propuestas 1.3 a 1.9 en fase 4.
- Se añadieron criterios para la persistencia de Hoy y la activación reversible de módulos. La comprobación de continuidad valida el orden vigente. La demo se mantiene en 0.1.2.

## 0.1.2 — 2026-12-20

### Personalización de Hoy

- Editor desde Hoy y Configuración con vista previa en escritorio, visibilidad por widget, flechas para ordenar y una o dos columnas. En celular se mantiene el orden en una columna.
- Tareas por prioridad u hora, agenda semanal o de hoy, avance por área y resumen de próximos días con acceso al calendario. Los cuatro widgets consultan los mismos registros de ejemplo.
- Aplicar, cancelar y recuperar la vista inicial en memoria. La recarga reinicia la demostración. Los diálogos devuelven el foco al cerrarse.
- [TEST-040](frontend/scripts/probar-widgets.mjs) comprueba la distribución, las opciones, el panel vacío y la conservación de datos.

## 0.1.1 — 2026-12-18

### Módulos y continuidad de desarrollo

- Catálogo de trece módulos con búsqueda por función, filtro de disponibilidad, grupos y accesos rápidos. Los filtros de tareas siguen en **Tareas por área**.
- Contexto permanente, traspaso actualizable y reglas para coordinar diez perfiles de desarrollo de Codex. Sin agentes en la aplicación.
- Comandos locales de inicio, comprobación y cierre. Pruebas de colisiones entre rutas de trabajo y conservación de notas del propietario.
- Guía visual y etapas intermedias de interfaz hasta 1.9. Los módulos previstos usan fichas informativas y las conexiones externas siguen aplazadas.

## 0.1.0 — 2026-12-18

### Interfaz de demostración

- [HTML portátil](Zenith-Cortex.html) con cuatro vistas adaptables, tema oscuro violeta, tema claro alternativo y gráfico de progreso orbital. Sin imágenes de fondo ni recursos de red.
- Tareas y eventos de ejemplo editables en memoria, filtros por área, búsqueda por teclado, recordatorios y calendario mensual.
- Escenarios de actividad, día vacío, carga y error para revisar la interfaz.
- Compilación con Vite y pruebas locales de navegación e interacción con el navegador sin red.

La revisión visual del propietario sigue abierta. La API, las cuentas, la persistencia y el despliegue se mantienen fuera de esta versión.

## 0.0.1 — 2026-12-18

### Organización inicial

- Estructura de trabajo para desarrollo local, infraestructura y pruebas.
- Decisiones de arquitectura, límites de la primera versión funcional y plan por fases.
- Catálogo de requisitos y pruebas, tareas con dependencias y comprobación local de trazabilidad.
- Reglas de colaboración y exclusiones de Git para configuración privada y datos de ejecución.

Esta versión es documental. La interfaz, los servicios y el despliegue quedan para fases posteriores.
