# Especialistas de desarrollo

Los perfiles se guardan con el código en [la carpeta de agentes](../.codex/agents/). Se emplean en Codex y no se incluyen en el HTML. Siguen el [formato de subagentes de OpenAI](https://learn.chatgpt.com/docs/agent-configuration/subagents). Las [instrucciones del repositorio](https://learn.chatgpt.com/docs/agent-configuration/agents-md) complementan cada encargo.

| Perfil | Identificador | Cuándo usarlo |
| --- | --- | --- |
| [Cortex Manager](../.codex/agents/cortex_manager.toml) | `cortex_manager` | Organizar tareas, dependencias y entregas paralelas. |
| [Cortex Architect](../.codex/agents/cortex_architect.toml) | `cortex_architect` | Revisar límites de módulos, contratos, requisitos y decisiones técnicas. |
| [Cortex Frontend](../.codex/agents/cortex_frontend.toml) | `cortex_frontend` | Implementar componentes y comportamiento en React y TypeScript. |
| [Cortex Designer](../.codex/agents/cortex_designer.toml) | `cortex_designer` | Mantener la identidad visual, el diseño adaptable y la accesibilidad. |
| [Cortex Backend](../.codex/agents/cortex_backend.toml) | `cortex_backend` | Desarrollar los casos de uso de la API cuando se autorice la fase correspondiente. |
| [Cortex Data](../.codex/agents/cortex_data.toml) | `cortex_data` | Modelar información, unidades, integridad, migraciones y recuperación. |
| [Cortex Security](../.codex/agents/cortex_security.toml) | `cortex_security` | Revisar privacidad, permisos, exposición de servicios y gestión de secretos. |
| [Cortex DevOps](../.codex/agents/cortex_devops.toml) | `cortex_devops` | Preparar la reproducibilidad local y el futuro piloto ARM64. |
| [Cortex QA](../.codex/agents/cortex_qa.toml) | `cortex_qa` | Verificar criterios de aceptación, flujos, regresiones y cobertura. |
| [Cortex Documentation](../.codex/agents/cortex_documentation.toml) | `cortex_documentation` | Conservar contexto, criterios de aceptación y referencias entre sesiones. |

## Reparto de responsabilidades

La sesión principal representa al integrador. Conserva la responsabilidad de definir el alcance, coordinar cambios compartidos, verificar las pruebas, actualizar tareas e informar a Luis. El perfil Manager puede preparar el reparto en lectura. Los perfiles no inician conversaciones ni procesos al abrir la aplicación.

1. Comprobar la tarea y sus dependencias. Si se autoriza trabajo paralelo, separar la investigación, los cambios y la revisión. Asignar por escrito las rutas de edición. Para tareas con varios editores activos se pueden usar los campos `owner` y `write_paths` del registro. La comprobación rechaza solapamientos entre rutas declaradas.
2. Incluir en cada encargo el objetivo, las restricciones, las pruebas esperadas, los archivos propios y el contrato compartido. Si dos especialistas requieren el mismo archivo, integrarlo en serie en la sesión principal.
3. Pedir a cada especialista un resultado breve con evidencia verificable, rutas, dudas y pruebas pendientes. La sesión principal vuelve a probar la entrega integrada.
4. Actualizar el registro y ejecutar el [cierre de sesión](workflow.md). Conservar el trabajo sin confirmar. La sincronización con GitHub requiere autorización.

## Ejemplo para la siguiente revisión del panel

Una vez autorizada la etapa 1.2, la sesión principal puede definir el tipo de widget y encargar al especialista de interfaz los componentes en una ruta nueva. El de diseño puede preparar una hoja de estilos independiente. QA revisa los criterios y prueba la entrega combinada. La integración de importaciones, controles compartidos y HTML queda a cargo de la sesión principal.

Un encargo posible es «Usa cortex_qa para revisar la navegación táctil de la demo sin modificar el producto. Devuelve anchos, pasos para reproducir los problemas y pruebas pendientes».

## Al cambiar de equipo

Abrir la raíz con una versión de Codex compatible y verificar que el proyecto es el correcto antes de confiar en sus instrucciones. Comprobar que los diez TOML llegaron a la copia y que la sesión puede delegar. Los perfiles heredan las capacidades y permisos disponibles en la sesión. La indicación de trabajar en lectura es una regla operativa, no un aislamiento adicional. Si el cliente no los detecta, las instrucciones se pueden consultar como guías y aplicar secuencialmente. Validar el formato local no comprueba una delegación efectiva.
