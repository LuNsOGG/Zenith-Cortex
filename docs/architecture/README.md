# Arquitectura propuesta para el primer piloto

La aplicación tendrá un único backend modular y una base de datos privada. En desarrollo se usará la laptop. El siguiente diagrama representa el destino previsto del piloto, pendiente de implementación y pruebas.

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
| [Cortex Core](../../backend/README.md) | Casos de uso y reglas de tareas, calendario, panel y preferencias | Una operación por caso de uso, compartida por todas las entradas |
| Cortex Data | PostgreSQL, SQLAlchemy, migraciones Alembic e integridad | Acceso exclusivamente desde servicios internos del backend |
| [Cortex Guard](../security/README.md) | Sesión, permisos, validación, auditoría y recuperación junto con Data | Abarca todos los módulos. Cada solicitud requiere las comprobaciones que le correspondan |
| [Cortex Connect](../../integrations/README.md) | Adaptadores opcionales para servicios externos en fase 4 | Ningún proveedor es imprescindible para iniciar o usar el núcleo |
| [Automatización](../../automation/README.md) | Ejecuciones programadas y acotadas cuando se justifiquen | Sin tareas activas en el piloto inicial ni agentes autónomos |

Se prevén Python, FastAPI y Pydantic para la API. Docker Compose se evaluará para la instalación reproducible en ARM64. Las versiones concretas, el mecanismo de sesión y el servicio que entregará los archivos de interfaz se decidirán al implementar y probar cada parte.

## Modelo inicial y flujo de información

- **Usuario y preferencias.** Un propietario, sin registro abierto. Idioma inicial español de México y zona `America/Mexico_City`. El mecanismo de alta inicial queda pendiente.
- **Tarea.** Propietario, título, estado, prioridad y vencimiento opcional. Un vencimiento de día completo se representa como fecha local.
- **Evento.** Propietario, título, inicio y fin. Diferenciar fechas de día completo e instantes con zona. Una cita con hora debe terminar después de empezar.
- **Panel de hoy.** Consulta las tareas y los eventos del intervalo local. Un elemento aparece una sola vez aunque se muestre en varias vistas.
- **Auditoría.** Actor, acción, resultado, instante e identificador de referencia. Evitar el contenido personal y los valores de sesión.

Al completar una tarea, la interfaz envía la operación a la API. El backend comprueba sesión, propiedad y entrada, aplica la transición y persiste el resultado. El panel vuelve a consultar el estado confirmado. Ante un error conserva el último estado conocido e informa que el cambio no se confirmó.

## Decisiones y límites

- [ADR-001 · Monolito modular y autonomía del núcleo](../decisions/0001-monolito-modular.md)
- [ADR-002 · Desarrollo local y piloto en una sola Raspberry Pi](../decisions/0002-desarrollo-local.md)
- [Despliegue y recuperación](../deployment/README.md) · [Criterios del piloto](../../project/roadmap.md)

El proyecto no incluye Cortex Intelligence, modelos de IA, MCP, agentes ni conexiones con Zenit en esta etapa. Tampoco se crean dependencias o procesos de reserva para ellos.
