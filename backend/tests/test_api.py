"""TEST-006 y TEST-007. Contrato HTTP con datos ficticios de una base aislada."""

from uuid import UUID

import pytest


API = "/api/v1"
TASK = {"title": "Preparar muestra de prueba"}
EVENT = {"title": "Revisión de prueba", "all_day_date": "2028-02-29"}
START = "2027-01-01T05:45:00Z"
END = "2027-01-01T06:15:00Z"
TIMED = {"title": "Prueba de intervalo", "starts_at": START, "ends_at": END}
MARKER = "DATO_FICTICIO_QA"


def read(client, resource):
    response = client.get(f"{API}/{resource}")
    assert response.status_code == 200
    rows = response.json()
    assert isinstance(rows, list)
    ids = [UUID(row["id"]) for row in rows]
    assert ids == sorted(set(ids))
    return rows


def create(client, resource, payload):
    response = client.post(f"{API}/{resource}", json=payload)
    assert response.status_code == 201, response.text
    return response.json()


def assert_rejected(client, resource, payload):
    # Comparar ambas colecciones completas permite detectar también modificaciones.
    tasks = read(client, "tasks")
    events = read(client, "events")
    response = client.post(f"{API}/{resource}", json=payload)
    assert response.status_code == 422, response.text
    assert MARKER not in response.text
    assert read(client, "tasks") == tasks
    assert read(client, "events") == events


def test_tarea_sin_vencimiento_y_valores_iniciales(client):
    task = create(client, "tasks", {"title": "  Ñ  "})
    assert task["title"] == "Ñ"
    assert task["source"] == "local"
    assert task["area"] == "Personal"
    assert task["priority"] == "Media"
    assert task["done"] is False
    assert task["due_date"] is None and task["due_time"] is None
    assert task in read(client, "tasks")


def test_fecha_local_y_evento_que_cruza_medianoche(client):
    event = create(client, "events", EVENT)
    assert event["source"] == "local"
    assert event["all_day_date"] == "2028-02-29"
    assert event["starts_at"] is None and event["ends_at"] is None
    timed = create(client, "events", {
        "title": "  Sesión de ejemplo  ",
        "area": "Entrenamiento",
        "starts_at": "2026-12-31T23:45:00-06:00",
        "ends_at": "2027-01-01T00:15:00-06:00",
    })
    assert timed["title"] == "Sesión de ejemplo"
    assert timed["area"] == "Entrenamiento"
    assert timed["all_day_date"] is None
    assert (timed["starts_at"], timed["ends_at"]) == (START, END)
    rows = read(client, "events")
    assert event in rows and timed in rows


@pytest.mark.parametrize("date", ["1900-01-01", "2100-12-31"])
def test_lote_de_una_tarea_con_hora_local(client, date):
    task = {
        "title": "A" * 100, "area": "Universidad", "priority": "Alta",
        "due_date": date, "due_time": "00:00", "done": True,
    }
    batch = create(client, "batch", {"tasks": [task]})
    assert batch["events"] == []
    saved, = batch["tasks"]
    assert saved == {**task, "due_time": "00:00:00", "source": "local", "id": saved["id"]}
    assert saved in read(client, "tasks")


def test_lote_mixto_de_cien_conserva_filas_anteriores(client):
    before = {key: read(client, key) for key in ("tasks", "events")}
    payload = {
        "tasks": [{"title": f"Muestra {i}", "area": "Proyectos"} for i in range(99)],
        "events": [EVENT],
    }
    batch = create(client, "batch", payload)
    for key in ("tasks", "events"):
        assert sorted(row["title"] for row in batch[key]) == sorted(row["title"] for row in payload[key])
        assert all(row["source"] == "local" for row in batch[key])
        expected = sorted(before[key] + batch[key], key=lambda row: row["id"])
        assert read(client, key) == expected


@pytest.mark.parametrize("fields", [
    {"title": ""}, {"title": " \t "}, {"title": "A" * 101},
    {"title": "Muestra\u0000inválida"}, {"title": 123},
    {"done": 1}, {"done": "false"}, {"priority": "Urgente"}, {"area": MARKER},
    {"id": "00000000-0000-0000-0000-000000000001"}, {"source": "local"}, {MARKER: 1},
    {"due_date": "1899-12-31"}, {"due_date": "2101-01-01"},
    {"due_date": "2027-02-29"}, {"due_date": 0}, {"due_time": "12:30"},
    {"due_date": "2027-01-01", "due_time": "24:00"},
    {"due_date": "2027-01-01", "due_time": "11:15-06:00"},
])
def test_tarea_invalida_no_se_guarda(client, fields):
    assert_rejected(client, "tasks", {**TASK, **fields})


@pytest.mark.parametrize("payload", [
    {"title": "Sin fecha"}, {**EVENT, "title": "  "}, {**EVENT, "all_day_date": 0},
    {**EVENT, "starts_at": START, "ends_at": END},
    {**TIMED, "starts_at": None}, {**TIMED, "ends_at": None},
    {**TIMED, "ends_at": START}, {**TIMED, "starts_at": "2027-01-01T07:00:00Z"},
    {**TIMED, "ends_at": "2027-01-01T06:30:00+01:00"},  # Fin anterior en UTC.
    {**TIMED, "starts_at": "2027-01-01T05:45:00"},
    {**TIMED, "starts_at": "2027-01-01 05:45:00Z"},
    {**TIMED, "starts_at": "1900-01-01T00:30:00+01:00"},
    {**TIMED, "ends_at": "2100-12-31T23:30:00-01:00"},
])
def test_evento_invalido_no_se_guarda(client, payload):
    assert_rejected(client, "events", payload)


@pytest.mark.parametrize("payload", [
    {"tasks": [], "events": []},
    {"tasks": [TASK] * 100, "events": [EVENT]},
    {"tasks": [TASK, {"title": ""}], "events": [EVENT]},
    {"tasks": [TASK], "events": [EVENT, {**TIMED, "ends_at": START}]},
    {"tasks": [TASK], "events": [EVENT], MARKER: True},
])
def test_lote_invalido_no_deja_escrituras_parciales(client, payload):
    assert_rejected(client, "batch", payload)
