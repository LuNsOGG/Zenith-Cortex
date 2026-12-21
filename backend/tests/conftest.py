"""La suite de integración requiere una instancia de PostgreSQL de pruebas."""

import pytest
from fastapi.testclient import TestClient

from cortex.db import database_url
from cortex.main import app


@pytest.fixture(scope="session")
def client():
    if database_url().database != "cortex_test":
        pytest.fail("Usa una base aislada con python local.py probar.")
    with TestClient(app, base_url="http://127.0.0.1", client=("127.0.0.1", 41000)) as session:
        for collection in ("tasks", "events"):
            response = session.get(f"/api/v1/{collection}")
            assert response.status_code == 200 and response.json() == [], "Se requiere una base vacía."
        yield session
