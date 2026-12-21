# Arquitectura propuesta para el primer piloto

En 0.2.0 la [API de la laptop](../../backend/README.md) permite guardar y consultar tareas y eventos ficticios en PostgreSQL. El siguiente diagrama representa el destino previsto del piloto, pendiente de implementación y pruebas.

```mermaid
flowchart TD
    clientes["Laptop · Celular · Tablet"] -->|"Red privada y HTTPS"| entrada["Tailscale Serve"]
    subgraph pi["Raspberry Pi 4 · ARM64"]
        entrada -->|"Servicio local"| web["Interfaz web y ruta /api"]
        web --> api["FastAPI · servicios de aplicación"]
        api --> core["Core · tareas, calendario y preferencias"]
        core --> data["Data · persistencia y migraciones"]
        data --> db[("PostgreSQL · red interna")]
        guard["Guard · permisos y auditoría"] -.-> api
        guard -.-> core
    end
    db -.->|"Copia cifrada y verificada"| copia["Medio autorizado fuera de la microSD"]
```

## Responsabilidades

| Área | Responsabilidad | Límite |
| --- | --- | --- |
| [Interfaz](../../frontend/README.md) | React, TypeScript, Vite y Tailwind CSS. Navegación, formularios y vistas | Consume la API. No contiene credenciales de servicios ni reglas de autorización definitivas |
| [Cortex Core](../../backend/README.md) | Casos de uso y reglas de tareas, calendario, panel, preferencias y activación de módulos | Una operación por caso de uso, compartida por todas las entradas |
| Cortex Data | PostgreSQL, SQLAlchemy, migraciones Alembic e integridad | Acceso exclusivamente desde servicios internos del backend |
| [Cortex Guard](../security/README.md) | Sesión, permisos, validación, auditoría y recuperación junto con Data | Abarca todos los módulos. Cada solicitud requiere las comprobaciones que le correspondan |
| [Cortex Connect](../../integrations/README.md) | Adaptadores opcionales para servicios externos en fase 4 | Ningún proveedor es imprescindible para iniciar o usar el núcleo |
| [Automatización](../../automation/README.md) | Ejecuciones programadas y acotadas cuando se justifiquen | Sin tareas activas en el piloto inicial ni agentes autónomos |

Las [dependencias fijadas para Python 3.12](../../backend/requirements.txt) corresponden al entorno de desarrollo de Windows. Docker Compose se evaluará para la instalación reproducible en ARM64. El mecanismo de sesión y el servicio que entregará los archivos de interfaz siguen pendientes.

## Contrato del núcleo

| Área | Origen de los datos y consumo previsto | Estado en 0.2.0 |
| --- | --- | --- |
| Planificación | Las tablas `tasks` y `events` son la fuente de actividades. La API asigna `id` y `source`. La combinación de tipo e ID identifica una actividad en cualquier vista | Consulta y alta individual o en lote mediante [el contrato v1](../../backend/README.md). Edición y conexión desde React pendientes |
| Hoy | Lee actividades de Planificación y usa la zona y disposición elegidas en Configuración. Calcula agenda, tareas, avance y próximos días a partir de los mismos registros | Solo la demo calcula estas vistas. La consulta operativa y las preferencias de widgets quedan para 0.4.0 |
| Configuración | El propietario decide tema, reloj, zona, módulos activos y disposición de Hoy. El catálogo indica qué módulos existen. La autorización de un conector será independiente | La demo mantiene cambios en memoria. Sesión, propiedad, preferencias y activación persistente comienzan en 0.3.0 |

Al conectar [los tipos del frontend](../../frontend/src/demo.ts), las tareas usarán `due_date` y `due_time` como fecha y hora locales. Una tarea sin fecha seguirá en la lista general. Los eventos de día completo conservarán `all_day_date`. Para una cita, el calendario convertirá `starts_at` y `ends_at` a la zona elegida, inicialmente `America/Mexico_City`. Se incluirán los intervalos que comiencen antes del día siguiente y terminen después del inicio del día consultado. Una cita que termine a medianoche queda en el día que acaba. El adaptador distinguirá ausencia de datos, error y lista vacía. Los identificadores `demo-*` y el generador de ejemplos quedan en la demo.

Los módulos futuros expondrán sus propios casos de uso. Cuando una actividad deba aparecer en el calendario, Core deberá identificar su origen y referencia estable antes de incorporarla. Los conectores de [integraciones](../../integrations/README.md) traducirán entradas autorizadas y las someterán a validación. En v1 el cliente no puede elegir una procedencia ni escribir en nombre de un proveedor. El núcleo arranca sin credenciales externas.

## Modelo inicial y flujo de información

- **Usuario y preferencias.** Un propietario, sin registro abierto. Idioma inicial español de México y zona `America/Mexico_City`. El mecanismo de alta inicial queda pendiente.
- **Vista de Hoy.** Por propietario, orden y visibilidad de los widgets, columnas y opciones. Restablecer la vista conserva las actividades de origen.
- **Módulos opcionales.** Separar disponibilidad, activación por el propietario y permiso de conexión a servicios. Probar el mecanismo con un ejemplo local y el núcleo con todas las ampliaciones inactivas.
- **Tarea.** Propietario, título, estado, prioridad y vencimiento opcional. Un vencimiento de día completo se representa como fecha local.
- **Evento.** Propietario, título, inicio y fin. Diferenciar fechas de día completo e instantes con zona. Una cita con hora debe terminar después de empezar.
- **Panel de hoy.** Consulta las tareas y los eventos del intervalo local. Un elemento aparece una sola vez aunque se muestre en varias vistas.
- **Auditoría.** Actor, acción, resultado, instante e identificador de referencia. Evitar el contenido personal y los valores de sesión.

Al completar una tarea, la interfaz envía la operación a la API. El backend comprueba sesión, propiedad y entrada, aplica la transición y persiste el resultado. El panel vuelve a consultar el estado confirmado. Ante un error conserva el último estado conocido e informa que el cambio no se confirmó.

## Decisiones y límites

- [ADR-001 · Monolito modular y autonomía del núcleo](../decisions/0001-monolito-modular.md)
- [ADR-002 · Desarrollo local y piloto en una sola Raspberry Pi](../decisions/0002-desarrollo-local.md)
- [ADR-005 · Núcleo operativo y módulos bajo demanda](../decisions/0005-nucleo-y-modulos.md)
- [ADR-006 · Persistencia local de prueba](../decisions/0006-api-local.md)
- [Despliegue y recuperación](../deployment/README.md) · [Criterios del piloto](../../project/roadmap.md)

El proyecto no incluye Cortex Intelligence, modelos de IA, MCP, agentes ni conexiones con Zenit en esta etapa. Tampoco se crean dependencias o procesos de reserva para ellos.
