# Criterios para la primera interfaz

La [demostración de la fase 1](../../Zenith-Cortex.html) tiene una estética espacial oscura con acentos violetas. El diseño se apoya en tipografía, geometría, indicadores y contraste. Se descartaron las imágenes de fondo por petición del propietario.

## Decisiones de la versión 0.1.0

- El gráfico orbital indica el porcentaje de tareas completadas del día. Se redondea al entero más cercano. Si el día no tiene tareas se muestra 0 % y el estado vacío.
- La interfaz usa Space Grotesk para títulos y cifras e Inter para contenido y controles. Las fuentes viajan dentro del archivo portátil.
- La retícula y el brillo se generan con CSS. El gráfico, el símbolo de Zenith Cortex y los iconos son elementos vectoriales de la interfaz. No se cargan ilustraciones, fotografías ni fondos externos.
- Las áreas se distinguen mediante nombre, icono y color. Las acciones más frecuentes permanecen visibles. En pantallas pequeñas la navegación se sitúa abajo.
- El saludo depende de la hora en Ciudad de México y del nombre de pila indicado por el propietario. El botón Demo identifica el contenido ficticio y permite explorar distintos estados.

## Objetivo de la vista Hoy

Al abrir el panel debe ser posible identificar qué está pendiente, cuál es el próximo compromiso y qué acción se puede tomar. Priorizar tareas con vencimiento y eventos cercanos. Evitar widgets sin datos y menús que prometan módulos todavía inexistentes.

## Alcance de la revisión

- Navegación entre Hoy, Tareas, Calendario y Configuración, con ubicación actual visible. En la primera demostración las vistas secundarias pueden ser esquemáticas y deben identificarse como tales.
- Interfaz en español de México. Considerar tema claro y oscuro, azules profundos, grises y acentos cian. Conservar legibilidad, foco visible y señales comprensibles sin depender solo del color.
- Barra lateral en escritorio y navegación táctil adaptada a tablet y celular. Revisar anchos de referencia de 360, 768 y 1440 píxeles CSS, además de los dispositivos disponibles.
- Datos inequívocamente ficticios con estados de carga, día vacío, actividad y error. Ninguna credencial o integración es necesaria.

La [evidencia de revisión](../../project/status.md) distingue la simulación en navegador de una prueba en dispositivo físico. Los casos TEST-004 y TEST-005 se describen en el [catálogo de pruebas](../../tests/README.md). La demo 0.1.2 sirve de referencia para conectar el núcleo. Las demás vistas se revisarán con Luis al elegir cada módulo después del piloto, según [ADR-005](../decisions/0005-nucleo-y-modulos.md).

## Sistema visual compartido · Etapa 1.1

La referencia es la vista Hoy aprobada por Luis. Conservar la jerarquía de título, fecha, acciones, gráfica orbital y paneles. Para cambiar color o tipografía, empezar por las variables de [style.css](../../frontend/src/style.css). Las vistas futuras deben consumirlas para que también funcione el tema claro.

| Función | Variable o estilo | Oscuro | Claro |
| --- | --- | --- | --- |
| Fondo general | `--bg` | `#090911` | `#f2f2fc` |
| Navegación | `--side` | `#0d0d19` | `#faf9ff` |
| Panel | `--panel` | `#131320` | `#ffffff` |
| Texto principal | `--fg` | `#f5f5ff` | `#221e38` |
| Texto secundario | `--muted` | `#aeaec5` | `#554f6b` |
| Énfasis y foco | `--lilac` | `#b698ff` | `#6137bf` |
| Acento y estado activo | `--accent` | `#a680ff` | `#6b3cd2` |
| Función disponible | `--mint` | `#6fe1c6` | `#187560` |

### Construir una vista

1. Definir la actividad principal y la información mínima que hace falta para decidir. Usar Space Grotesk para títulos y métricas, Inter para el contenido, iconos de Lucide con nombre accesible y los elementos de [ui.tsx](../../frontend/src/ui.tsx).
2. Reutilizar [la estructura de página y la navegación](../../frontend/src/shell.css), [paneles y formularios](../../frontend/src/panels.css) y los estilos de [módulos](../../frontend/src/modules.css). Texto base de 1 rem, etiquetas secundarias de 0.875 rem y metadatos breves desde 0.75 rem. Espaciado de 8 a 24 px según jerarquía y radios de panel de 16 a 20 px.
3. Las gráficas expresan una cantidad real o de demostración identificada. Incluir unidad, periodo y alternativa textual. Para progreso diario se usa el porcentaje redondeado de tareas completadas entre las tareas de hoy. El caso sin tareas tiene valor cero y texto específico.
4. Conservar la fecha local, el acceso con teclado, el foco de 3 px, el cierre de ventanas con Escape y el modo de movimiento reducido. El color debe acompañar a una etiqueta o símbolo. Evitar imágenes de fondo, animaciones intensas y recursos de red.
5. Probar los estados pertinentes con datos de ejemplo. Los filtros deben contemplar resultados vacíos y un modo de restablecerlos. Una ficha en diseño describe las capacidades previstas sin simular que hay una cuenta o un dispositivo conectado.

### Navegación adaptable

| Ancho | Disposición |
| --- | --- |
| Desde 1081 px | Barra lateral completa o contraída, tres columnas en el catálogo |
| De 901 a 1080 px | Barra lateral de iconos con nombres accesibles, dos columnas |
| Hasta 900 px | Barra inferior con Hoy, Tareas, Calendario, Módulos y Ajustes. Este último abre Configuración |
| Hasta 520 px | Fichas en una columna y filtros adaptados al ancho |

La navegación completa vive en [responsive.css](../../frontend/src/responsive.css) y [modules.css](../../frontend/src/modules.css). Usar el [catálogo](../../frontend/src/catalog.json) para añadir una ficha, sus apartados y destinos. Registrar su alcance en [el mapa funcional](../../project/modules.md). Revisar que los accesos rápidos y la búsqueda con `Ctrl + K` lleguen al mismo contenido.

## Personalización de Hoy · Etapa 1.2

La fecha, el saludo, el resumen, las acciones y la gráfica orbital permanecen en la cabecera. **Personalizar** abre el [editor de widgets](../../frontend/src/WidgetEditor.tsx). Al abrir la demo se ven Tareas de hoy y Agenda. Las otras dos vistas son opcionales.

| Widget | Opciones | Datos de Planificación |
| --- | --- | --- |
| Tareas de hoy | Por prioridad o por hora | Las tareas sin hora aparecen al final del orden horario. Las completadas conservan su sección desplegable |
| Agenda | Semana o solo hoy | El selector semanal permite consultar las citas de un día. La opción Solo hoy usa la fecha local actual |
| Avance por área | Hoy o esta semana | Tareas completadas sobre el total de cada área con actividad. La semana va de lunes a domingo |
| Próximos días | 3 o 7 días a partir de mañana | Primera actividad por hora y cantidad restante de cada fecha con eventos o tareas pendientes. Cada fila abre esa fecha en Calendario |

Los interruptores muestran u ocultan widgets y las flechas cambian el orden de lectura. Al volver a mostrar un widget se añade al final con sus opciones. **Restablecer** recupera el diseño inicial en el borrador. **Aplicar** confirma el borrador. **Cancelar** o Escape conservan el diseño anterior.

La [cuadrícula](../../frontend/src/widgets.css) admite una o dos columnas. El último widget sin pareja se extiende al ancho de la fila. Hasta 720 px siempre se usa una columna. Si todos están ocultos se ofrece **Elegir widgets**. Un panel sin widgets se distingue de un día sin actividades.
