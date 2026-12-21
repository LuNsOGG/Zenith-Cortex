"""Conexiones exclusivas de las bases de desarrollo locales."""

import os
from collections.abc import Iterator

from fastapi import Request
from sqlalchemy import URL, create_engine
from sqlalchemy.engine import Engine
from sqlalchemy.orm import Session


def database_url() -> URL:
    name = os.getenv("CORTEX_DB_NAME")
    password = os.getenv("CORTEX_DB_PASSWORD")
    port = os.getenv("CORTEX_DB_PORT", "")
    if name not in {"cortex_dev", "cortex_test"} or not password:
        raise RuntimeError("Falta configurar una base local de Cortex y su contraseña.")
    if not port.isascii() or not port.isdecimal() or not 1024 <= int(port) <= 65535:
        raise RuntimeError("El puerto local de PostgreSQL no es válido.")
    return URL.create(
        "postgresql+psycopg", username="cortex_local", password=password,
        host="127.0.0.1", port=int(port), database=name,
        query={"hostaddr": "127.0.0.1", "connect_timeout": "4", "options": "-c timezone=UTC"},
    )


def open_engine() -> Engine:
    return create_engine(database_url(), hide_parameters=True, pool_pre_ping=True)


def get_session(request: Request) -> Iterator[Session]:
    with Session(request.app.state.engine, expire_on_commit=False) as session:
        yield session
