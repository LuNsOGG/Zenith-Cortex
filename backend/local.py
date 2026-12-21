"""Banco local en la laptop. Conserva cada instancia y nunca instala servicios."""

import argparse
from getpass import getpass
import os
from pathlib import Path
import secrets
import shutil
import socket
import subprocess
import sys

import uvicorn
from psycopg import sql


ROOT = Path(__file__).resolve().parent
LOCAL = ROOT.parent / "local"
DEFAULT_BIN = LOCAL / "postgresql-17.12-4" / "pgsql" / "bin"


def binary(name: str) -> str:
    directory = os.environ.get("CORTEX_PG_BIN")
    if not directory and DEFAULT_BIN.is_dir():
        directory = str(DEFAULT_BIN)
    path = shutil.which(name, path=directory)
    if not path:
        raise SystemExit(f"Falta {name}. Indica la carpeta bin de PostgreSQL en CORTEX_PG_BIN.")
    return path


def free_port() -> int:
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        return sock.getsockname()[1]


def initialize(data: Path, database: str, password: str) -> None:
    data.mkdir(parents=True, exist_ok=False)
    subprocess.run([
        binary("initdb"), "-D", data, "--no-clean", "--no-locale", "-E", "UTF8",
        "-U", "cortex_boot", "--auth=reject", "--no-instructions",
        "-c", "listen_addresses=127.0.0.1", "-c", "timezone=UTC",
        "-c", "log_min_error_statement=panic", "-c", "log_error_verbosity=terse",
    ], check=True)
    # Crear el rol limitado antes de escuchar en TCP. La contraseña solo viaja por stdin.
    role = sql.SQL("CREATE ROLE cortex_local LOGIN PASSWORD {}").format(sql.Literal(password))
    create = sql.SQL("CREATE DATABASE {} OWNER cortex_local").format(sql.Identifier(database))
    result = subprocess.run([
        binary("postgres"), "--single", "-D", data, "-c", "log_min_error_statement=panic", "postgres",
    ], input=f"{role.as_string()};\n{create.as_string()};\n".encode(), capture_output=True)
    if result.returncode or b"ERROR:" in result.stderr:
        raise RuntimeError("No se pudo preparar el rol local en la instancia nueva.")
    with (data / "cortex_hba.conf").open("x", encoding="ascii") as file:
        file.write(f"host {database} cortex_local 127.0.0.1/32 scram-sha-256\n")


def run() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("mode", choices=["probar", "servir"])
    test = parser.parse_args().mode == "probar"
    database = "cortex_test" if test else "cortex_dev"
    data = LOCAL / "postgres" / (f"prueba-{secrets.token_hex(6)}" if test else "desarrollo")
    # La contraseña de desarrollo no debe heredarse en los procesos de PostgreSQL.
    password = os.environ.pop("CORTEX_DB_PASSWORD", None)
    if test:
        password = secrets.token_urlsafe(32)
    if not test and not password and sys.stdin.isatty():
        password = getpass("Contraseña local de desarrollo (usa la misma al reiniciar): ")
    if not password or any(c in password for c in "\0\n\r"):
        raise SystemExit("Usa una contraseña local de una línea o configura CORTEX_DB_PASSWORD.")
    port = free_port()
    print(f"Instancia local en {data}", flush=True)
    for tool in ("initdb", "postgres", "pg_ctl"):
        binary(tool)
    if test or not data.exists():
        initialize(data, database, password)
    if not (data / "cortex_hba.conf").is_file():
        raise SystemExit("Instancia sin inicialización de Cortex. Se conserva intacta.")
    command = [binary("pg_ctl"), "-D", data, "-w", "-t", "45"]
    options = f"-h 127.0.0.1 -p {port} -c hba_file=cortex_hba.conf"
    start = [*command, "-l", data / "servidor.log", "-o", options, "start"]
    stop = [*command, "-m", "fast", "stop"]
    env = dict(os.environ, CORTEX_DB_NAME=database, CORTEX_DB_PASSWORD=password,
               CORTEX_DB_PORT=str(port), PYTHONDONTWRITEBYTECODE="1")

    def python(*args: str) -> None:
        result = subprocess.run([sys.executable, "-m", *args], cwd=ROOT, env=env)
        if result.returncode:
            raise SystemExit(result.returncode)

    subprocess.run(start, cwd=data, check=True)
    try:
        python("alembic", "upgrade", "head")
        if test:
            python("alembic", "check")
            python("pytest", "-q", "-p", "no:cacheprovider", "--maxfail=1")
            python("tests.restart", "guardar", str(data))
            subprocess.run([*command, "-m", "fast", "-l", data / "servidor.log",
                            "-o", options, "restart"], cwd=data, check=True)
            python("alembic", "upgrade", "head")
            python("tests.restart", "comparar", str(data))
        else:
            # Atender Ctrl+C en el mismo proceso antes de detener PostgreSQL.
            os.environ.update(env)
            try:
                uvicorn.run("cortex.main:app", host="127.0.0.1", port=8000,
                            proxy_headers=False, access_log=False)
            except KeyboardInterrupt:
                print("Cerrando la instancia de desarrollo.")
            finally:
                os.environ.pop("CORTEX_DB_PASSWORD", None)
    finally:
        subprocess.run(stop, check=True)


if __name__ == "__main__":
    run()
