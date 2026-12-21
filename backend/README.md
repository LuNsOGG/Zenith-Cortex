# API local · Zenith Cortex 0.2.0

La API permite consultar y crear tareas y eventos de prueba en PostgreSQL. La [demo portátil](../Zenith-Cortex.html) sigue usando ejemplos en memoria. La sesión del propietario está pendiente. **Usa solo datos ficticios**. Los procesos de la laptop pueden consultar y escribir mientras la API esté encendida.

## Iniciar en esta laptop

En `[LAPTOP / POWERSHELL]`, desde la raíz del repositorio, con el entorno ya preparado, ejecuta el siguiente comando.

```powershell
.\backend\.venv\Scripts\python.exe -B .\backend\local.py servir
```

En el primer arranque elige una contraseña local exclusiva de desarrollo y consérvala fuera del repositorio. Vuelve a introducirla al reiniciar. Protege el acceso de la API a la base de datos. El comando crea `local/postgres/desarrollo/` una sola vez, aplica las migraciones y sirve la API en `http://127.0.0.1:8000`. Espera el mensaje de inicio de Uvicorn. Para terminar pulsa `Ctrl+C` una vez y espera a que se detenga PostgreSQL.

Desde otra terminal en `[LAPTOP / POWERSHELL]` puedes consultar la salud y el contrato sin añadir registros.

```powershell
$api = 'http://127.0.0.1:8000/api/v1'
Invoke-RestMethod -Uri "$api/health"
Invoke-RestMethod -Uri "$api/openapi.json"
```

Para probar una escritura, cada ejecución del ejemplo añade una tarea y una cita ficticias a la base de desarrollo.

```powershell
$muestra = '{"tasks":[{"title":"Tarea de prueba","due_date":"2027-01-08"}],"events":[{"title":"Cita de prueba","starts_at":"2027-01-08T11:00:00-06:00","ends_at":"2027-01-08T11:30:00-06:00"}]}'
Invoke-RestMethod -Method Post -Uri "$api/batch" -ContentType 'application/json' -Body $muestra
Invoke-RestMethod -Uri "$api/tasks"
Invoke-RestMethod -Uri "$api/events"
```

## Pruebas reproducibles

En `[LAPTOP / POWERSHELL]`, desde la raíz, usa el modo de prueba para verificar la entrega sin tocar la base de desarrollo.

```powershell
.\backend\.venv\Scripts\python.exe -B .\backend\local.py probar
```

1. El [lanzador](local.py) prepara una instancia independiente en `local/postgres/prueba-<id>/` con contraseña aleatoria, nombre `cortex_test` y puerto local libre. Conserva cada directorio de ejecución, incluidos los de pruebas fallidas. Cada repetición ocupa espacio adicional en disco.
2. Alembic aplica la [migración inicial](migrations/versions/0001_planning.py) y compara el esquema con [los modelos](cortex/models.py). La [suite](tests/conftest.py) exige colecciones vacías antes de escribir. Comprueba el [contrato HTTP](tests/test_api.py), las [restricciones SQL y la integridad de las transacciones](tests/test_integrity.py).
3. Una [lectura HTTP](tests/restart.py) con Uvicorn guarda recuentos y huellas SHA-256 del JSON completo en `prueba-reinicio.json`. El lanzador reinicia PostgreSQL, repite `upgrade head` y vuelve a leer desde un proceso nuevo. Exige igualdad de campos e identificadores y detiene el servidor. La revisión inicial carece de versión previa para ensayar una actualización.

## Preparar otra laptop Windows x64

Se probó con Python 3.12.16 y PostgreSQL 17.12. En una copia nueva con Python 3.12 y el lanzador `py`, prepara el entorno desde la raíz en `[LAPTOP / POWERSHELL]`. La instalación inicial requiere acceso a los paquetes o una fuente local.

```powershell
py -3.12 -m venv backend/.venv
.\backend\.venv\Scripts\python.exe -m pip install -r backend/requirements.txt
.\backend\.venv\Scripts\python.exe -m pip check
```

Usa los binarios de PostgreSQL 17 para Windows x64 con sus directorios `bin`, `lib` y `share`. En la laptop actual se usó el paquete [EDB 17.12-4](https://get.enterprisedb.com/postgresql/postgresql-17.12-4-windows-x64-binaries.zip) extraído en `local/postgresql-17.12-4/pgsql/`. El lanzador busca primero en `CORTEX_PG_BIN` si indica una carpeta `bin`, luego en la carpeta portátil predeterminada y, si falta, en `PATH`. Necesita `initdb`, `postgres` y `pg_ctl`. Funciona sin instalar servicios de Windows.

Los procesos reciben el nombre, puerto y contraseña de la base por variables de entorno. El modo `servir` admite `CORTEX_DB_PASSWORD` si ya está definida en la sesión. No se lee `.env` automáticamente. La carpeta `local/` y el entorno `.venv/` quedan fuera de Git. Si una instancia está incompleta o la contraseña falla, conserva su directorio y revisa el diagnóstico local antes de volver a intentar el arranque.

## Contrato de Planificación

Todas las rutas usan el prefijo `/api/v1`. Los [esquemas](cortex/schemas.py) y [rutas](cortex/routes.py) definen la versión ejecutable. Las altas admiten JSON con longitud declarada de hasta 256 KiB. Cada registro recibe un UUID en `id` y el origen `source = "local"`. La entrada rechaza campos desconocidos, incluidos esos dos.

| Método y ruta | Resultado |
| --- | --- |
| `GET /health` | Comprueba acceso a ambas tablas y devuelve estado y versión |
| `GET /openapi.json` | Contrato OpenAPI sin depender de recursos web |
| `GET /tasks` y `GET /events` | Listas completas ordenadas por UUID. Una colección vacía devuelve `[]` |
| `POST /tasks` y `POST /events` | HTTP 201 con el registro confirmado |
| `POST /batch` | Entre 1 y 100 registros en total en las listas `tasks` y `events`. HTTP 201 con ambas listas. Si falla una entrada, ninguna se confirma |

- **Comunes.** `title` exige de 1 a 100 caracteres tras quitar espacios de los extremos y rechaza controles. `area` acepta Personal (inicial), Universidad, Proyectos o Entrenamiento. El área clasifica la actividad y es independiente de los módulos habilitados.
- **Tarea.** `done` es booleano e inicia en `false`. `priority` acepta Alta, Media (inicial) o Baja. `due_date` es opcional y usa fecha civil `AAAA-MM-DD`. `due_time` requiere una fecha y usa hora local `HH:MM` o `HH:MM:SS`.
- **Evento.** Usa `all_day_date` para un día completo o el par `starts_at` y `ends_at` con fecha, separador `T`, hora y zona `Z` o `±HH:MM`. El fin debe ser posterior al inicio. Los instantes se devuelven en UTC. El intervalo de años admitido es de 1900 a 2100, según fecha civil o fecha UTC del instante.
- **Errores.** Se devuelve un mensaje en `detail` para longitud ausente (411), exceso de tamaño (413), formato de contenido (415), validación (422), conflictos de integridad (409) o fallo de base (503). Los mensajes de validación omiten valores recibidos.

## Próximas conexiones

El [contrato del núcleo](../docs/architecture/README.md) describe cómo se relacionan Planificación, Hoy y Configuración. El [plan de entregas](../project/roadmap.md) reserva sesión, permisos, preferencias y tareas desde la interfaz para 0.3.0. Calendario, panel y widgets persistentes corresponden a 0.4.0. El piloto en Raspberry Pi y los conectores requieren etapas posteriores.
