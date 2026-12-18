# Zenith Cortex · Contexto permanente

Este archivo conserva el propósito y los acuerdos del proyecto. Para retomar el trabajo, consultar primero el [traspaso de sesión](project/handoff.md) y el [estado](project/status.md). Si se contradicen, comprobar el árbol de trabajo, los datos de origen y la última indicación de Luis antes de actuar.

## Producto y prioridades

Zenith Cortex es el entorno privado de organización personal de Luis. Reúne planificación, estudio, salud, ingeniería y vida personal. **Hoy** resume información útil de cada área. **Módulos** permite explorar las herramientas y su grado de avance. El calendario muestra los elementos con fecha y respeta su procedencia.

La prioridad es completar y revisar la experiencia visual, módulo por módulo, antes de conectar el backend. La [demostración](Zenith-Cortex.html) funciona al abrirla en un navegador, sin servidor. Las ediciones duran una pestaña. El saludo usa Luis y la inicial L por decisión del propietario. Las actividades son ficticias. No incorporar datos personales adicionales ni datos corporativos.

- Interfaz en español de México. Usar la zona `America/Mexico_City`, distinguir fechas locales de instantes y conservar las unidades en todas las mediciones.
- Conservar la [identidad visual aprobada](docs/design/README.md). Predominan tonos oscuros y violeta, trazos vectoriales, retícula y progreso orbital. Sin ilustraciones ni fondos fotográficos.
- Priorizar flujos locales. Una futura conexión con Hevy empezará por evaluar lectura autorizada e importación manual. Nutrición mostrará cantidades, unidades y origen de los valores. Impresión 3D separará estimaciones y mediciones.
- Los perfiles de Codex sirven al equipo de desarrollo. El producto funciona sin IA. Zenit, agentes de aplicación y MCP quedan aplazados hasta una evaluación posterior a la versión estable.

## Organización técnica

Desarrollo y pruebas en la laptop. Código fuente de React y TypeScript en [frontend](frontend/README.md), estilos con Tailwind y CSS, compilación local con Vite. El HTML de la raíz es la copia portátil generada. Se revisa el código fuente y se comprueba el resultado en el navegador.

El [diseño técnico](docs/architecture/README.md) prevé un backend modular en Python, FastAPI y PostgreSQL. El piloto se destina a una sola Raspberry Pi 4 de 8 GB, ARM64 y microSD inicial de 32 GB. La segunda Raspberry queda reservada para otro uso. La configuración efectiva del servidor se verificará cuando se autorice esa etapa.

El plan contempla HTTPS privado por Tailscale Serve, servicios internos sin publicar, acceso SSH con clave, respaldos cifrados fuera de la microSD y ensayos de restauración. Los [controles de seguridad](docs/security/README.md) distinguen requisitos de resultados comprobados. No abrir puertos ni acceder a equipos o cuentas para preparar una maqueta.

## Dónde consultar cada dato

| Pregunta | Fuente de referencia |
| --- | --- |
| ¿Qué versión estoy viendo? | [VERSION](VERSION). El manifiesto de la interfaz debe coincidir |
| ¿Qué sigue y qué se verificó? | [Registro de tareas](project/tasks.json). Cada cierre conserva la fecha, el entorno y las pruebas |
| ¿Qué está aprobado o pendiente? | [Estado y límites](project/status.md) y [decisiones](project/decisions.md) |
| ¿Cómo se organiza cada área? | [Mapa de módulos](project/modules.md) y [plan de entregas](project/roadmap.md) |
| ¿Qué criterios y pruebas aplican? | [Requisitos](docs/requirements/README.md) y [casos de prueba](tests/README.md) |
| ¿Cómo colaboramos? | [Reglas del repositorio](AGENTS.md) y [coordinación de especialistas](project/agents.md) |
| ¿Qué cambió entre versiones? | [Historial](CHANGELOG.md) |

El repositorio conserva decisiones, código y evidencias suficientes para trabajar en otra sesión. No se necesita copiar una conversación completa. Para cambiar de equipo hace falta la misma revisión del proyecto, incluidos los archivos todavía sin confirmar en Git. El HTML por sí solo sirve para revisar la interfaz.
