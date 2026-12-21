"""Rutas locales de Planificación. La aplicación asigna el prefijo de versión."""

from typing import Annotated

from fastapi import APIRouter, Depends, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from .db import get_session
from .models import Event, Task
from .schemas import BatchCreate, BatchRead, EventCreate, EventRead, TaskCreate, TaskRead

router = APIRouter(tags=["Planificación"])
DbSession = Annotated[Session, Depends(get_session)]


def _save(batch: BatchCreate, session: Session) -> BatchRead:
    tasks = [Task(**item.model_dump()) for item in batch.tasks]
    events = [Event(**item.model_dump()) for item in batch.events]
    with session.begin():
        session.add_all([*tasks, *events])
        # Obtener ID y origen y validar la respuesta antes de confirmar el lote.
        session.flush()
        return BatchRead.model_validate({"tasks": tasks, "events": events})


@router.get("/tasks", summary="Consultar las tareas", response_model=list[TaskRead])
def list_tasks(session: DbSession):
    with session.begin():
        return session.scalars(select(Task).order_by(Task.id)).all()


@router.get("/events", summary="Consultar los eventos", response_model=list[EventRead])
def list_events(session: DbSession):
    with session.begin():
        return session.scalars(select(Event).order_by(Event.id)).all()


@router.post("/tasks", summary="Crear una tarea", status_code=status.HTTP_201_CREATED)
def create_task(task: TaskCreate, session: DbSession) -> TaskRead:
    return _save(BatchCreate(tasks=[task]), session).tasks[0]


@router.post("/events", summary="Crear un evento", status_code=status.HTTP_201_CREATED)
def create_event(event: EventCreate, session: DbSession) -> EventRead:
    return _save(BatchCreate(events=[event]), session).events[0]


@router.post(
    "/batch",
    summary="Crear tareas y eventos en una transacción",
    status_code=status.HTTP_201_CREATED,
)
def create_batch(batch: BatchCreate, session: DbSession) -> BatchRead:
    return _save(batch, session)
