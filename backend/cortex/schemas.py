"""Contratos de Planificación para la API local."""

import re
from datetime import UTC, date, datetime, time
from typing import Annotated, Literal, Self
from uuid import UUID

from pydantic import (
    AfterValidator,
    AwareDatetime,
    BaseModel,
    BeforeValidator,
    ConfigDict,
    Field,
    StrictBool,
    field_validator,
    model_validator,
)

MAX_BATCH = 100
FIRST_DATE = date(1900, 1, 1)
LAST_DATE = date(2100, 12, 31)


def _iso_format(native_type: type, pattern: str) -> BeforeValidator:
    """Aceptar los tipos nativos del ORM y exigir texto ISO en JSON, nunca épocas numéricas."""
    def validate(value: object) -> object:
        if type(value) is native_type:
            return value
        if not isinstance(value, str) or not re.fullmatch(pattern, value, flags=re.ASCII):
            raise ValueError("Formato de fecha u hora inválido")
        return value

    return BeforeValidator(validate)


def _utc(value: datetime) -> datetime:
    try:
        instant = value.astimezone(UTC)
    except OverflowError as exc:
        raise ValueError("El instante queda fuera del calendario") from exc
    if not FIRST_DATE <= instant.date() <= LAST_DATE:
        raise ValueError("El instante en UTC debe estar entre 1900 y 2100")
    return instant


LocalDate = Annotated[
    date,
    Field(ge=FIRST_DATE, le=LAST_DATE, description="Fecha local AAAA-MM-DD entre 1900 y 2100."),
    _iso_format(date, r"\d{4}-\d{2}-\d{2}"),
]
LocalTime = Annotated[
    time,
    Field(description="Hora local HH:MM o HH:MM:SS, sin zona horaria."),
    _iso_format(time, r"\d{2}:\d{2}(?::\d{2})?"),
]
Instant = Annotated[
    AwareDatetime,
    Field(description="Instante ISO con T y zona Z o ±HH:MM. Se devuelve en UTC entre 1900 y 2100."),
    _iso_format(
        datetime,
        r"\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,6})?)?(?:Z|[+-]\d{2}:[0-5]\d)",
    ),
    AfterValidator(_utc),
]


class Activity(BaseModel):
    model_config = ConfigDict(extra="forbid", from_attributes=True)

    title: str = Field(min_length=1, max_length=100)
    area: Literal["Universidad", "Proyectos", "Entrenamiento", "Personal"] = "Personal"

    @field_validator("title", mode="before")
    @classmethod
    def clean_title(cls, value: object) -> str:
        if not isinstance(value, str) or re.search(r"[\x00-\x1f\x7f-\x9f]", value):
            raise ValueError("Se requiere un título de texto sin caracteres de control")
        return value.strip()


class TaskCreate(Activity):
    """Tarea con vencimiento opcional. La hora de vencimiento requiere una fecha."""

    done: StrictBool = False
    priority: Literal["Alta", "Media", "Baja"] = "Media"
    due_date: LocalDate | None = None
    due_time: LocalTime | None = None

    @model_validator(mode="after")
    def check_due(self) -> Self:
        if self.due_time is not None and self.due_date is None:
            raise ValueError("La hora de vencimiento requiere una fecha")
        return self


class EventCreate(Activity):
    """Evento de día completo o intervalo con zona y fin posterior al inicio."""

    all_day_date: LocalDate | None = None
    starts_at: Instant | None = None
    ends_at: Instant | None = None

    @model_validator(mode="after")
    def check_interval(self) -> Self:
        if self.all_day_date is not None:
            if self.starts_at is not None or self.ends_at is not None:
                raise ValueError("Un evento de día completo no admite horas")
        elif self.starts_at is None or self.ends_at is None:
            raise ValueError("Indica una fecha de día completo o ambos instantes")
        elif self.ends_at <= self.starts_at:
            raise ValueError("El fin debe ser posterior al inicio")
        return self


class BatchCreate(BaseModel):
    """Entre 1 y 100 tareas y eventos en total. Se guardan en una sola transacción."""

    model_config = ConfigDict(extra="forbid")

    tasks: list[TaskCreate] = Field(default_factory=list, max_length=MAX_BATCH)
    events: list[EventCreate] = Field(default_factory=list, max_length=MAX_BATCH)

    @model_validator(mode="after")
    def check_size(self) -> Self:
        if not 1 <= len(self.tasks) + len(self.events) <= MAX_BATCH:
            raise ValueError(f"Se requieren entre 1 y {MAX_BATCH} registros por lote")
        return self


class TaskRead(TaskCreate):
    id: UUID
    source: Literal["local"]


class EventRead(EventCreate):
    id: UUID
    source: Literal["local"]


class BatchRead(BaseModel):
    tasks: list[TaskRead]
    events: list[EventRead]
