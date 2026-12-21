"""Comprobaciones de integración que cruzan la validación HTTP y la base real."""

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import text
from sqlalchemy.exc import IntegrityError, OperationalError

from cortex.db import database_url, get_session
from cortex.main import VERSION


@pytest.mark.parametrize("invalid", [
    "INSERT INTO tasks(title) VALUES ('    ')",
    "INSERT INTO tasks(title, due_time) VALUES ('Prueba', '15:00')",
    "INSERT INTO tasks(title, source) VALUES ('Prueba', 'externo')",
    "INSERT INTO events(title) VALUES ('Sin intervalo')",
    "INSERT INTO events(title, starts_at, ends_at) VALUES "
    "('Fin anterior', '2026-12-20 18:00Z', '2026-12-20 10:00-06')",
])
def test_fallo_en_segunda_escritura_revierte_la_primera(client, invalid):
    before = client.get("/api/v1/tasks").json()
    with pytest.raises(IntegrityError) as failure:
        with client.app.state.engine.begin() as connection:
            connection.execute(text("INSERT INTO tasks(title) VALUES ('Transacción de prueba')"))
            connection.execute(text(invalid))
    assert failure.value.orig.sqlstate == "23514"  # Falló una restricción CHECK.
    assert client.get("/api/v1/tasks").json() == before


def test_rol_restringido_y_base_aislada(client):
    with client.app.state.engine.connect() as connection:
        row = connection.execute(text(
            "SELECT current_database(), current_user, rolsuper, rolcreatedb, rolcreaterole "
            "FROM pg_roles WHERE rolname = current_user"
        )).one()
    assert tuple(row) == ("cortex_test", "cortex_local", False, False, False)


def test_contrato_y_salud(client):
    assert client.get("/api/v1/health").json() == {"status": "ok", "version": VERSION}
    contract = client.get("/api/v1/openapi.json").json()
    assert contract["info"]["version"] == VERSION
    assert set(contract["paths"]) == {"/api/v1/" + name for name in ("health", "tasks", "events", "batch")}
    assert client.get("/docs").status_code == 404


def test_sin_acceso_fuera_de_la_laptop(client):
    assert client.get("/api/v1/tasks", headers={"host": "ejemplo.invalid"}).status_code == 400
    remote = TestClient(client.app, base_url="http://127.0.0.1", client=("192.0.2.1", 43210))
    assert remote.get("/api/v1/tasks").status_code == 403


def test_cuerpos_invalidos(client):
    path = "/api/v1/tasks"
    headers = {"content-type": "application/json"}
    before = client.get(path).json()
    assert client.post(path, content=b"{}", headers={"content-type": "text/plain"}).status_code == 415
    assert client.post(path, content=b"{}", headers={**headers, "transfer-encoding": "chunked"}).status_code == 411
    assert client.post(path, content=b" " * 262145, headers=headers).status_code == 413
    assert client.post(path, content=b"{", headers=headers).status_code == 422
    assert client.get(path).json() == before


def test_sin_fuga_ni_datos_simulados_ante_fallo(client, monkeypatch):
    def unavailable():
        raise OperationalError("SELECT 1", {}, Exception("MARCADOR_FICTICIO"))

    monkeypatch.setitem(client.app.dependency_overrides, get_session, unavailable)
    response = client.get("/api/v1/events")
    assert response.status_code == 503
    assert "MARCADOR_FICTICIO" not in response.text


def test_configuracion_fuera_de_las_bases_locales(monkeypatch):
    monkeypatch.setenv("CORTEX_DB_NAME", "otra")
    with pytest.raises(RuntimeError):
        database_url()
