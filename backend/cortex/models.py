"""Datos locales de Planificación para la base de prueba de un propietario."""

from datetime import date, datetime, time
from uuid import UUID, uuid4

import sqlalchemy as sa
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


class Base(DeclarativeBase):
    pass


class _Activity(Base):
    __abstract__ = True

    id: Mapped[UUID] = mapped_column(
        primary_key=True, default=uuid4, server_default=sa.text("gen_random_uuid()")
    )
    title: Mapped[str] = mapped_column(sa.String(100))
    area: Mapped[str] = mapped_column(sa.String(20), server_default="Personal")
    source: Mapped[str] = mapped_column(sa.String(20), server_default="local")


def _activity_checks(table: str) -> tuple[sa.CheckConstraint, ...]:
    return (
        sa.CheckConstraint(r"title ~ '\S'", name=f"ck_{table}_title"),
        sa.CheckConstraint(
            "area IN ('Universidad', 'Proyectos', 'Entrenamiento', 'Personal')",
            name=f"ck_{table}_area",
        ),
        sa.CheckConstraint("source = 'local'", name=f"ck_{table}_source"),
    )


class Task(_Activity):
    __tablename__ = "tasks"
    __table_args__ = (
        *_activity_checks("tasks"),
        sa.CheckConstraint("priority IN ('Alta', 'Media', 'Baja')", name="ck_tasks_priority"),
        sa.CheckConstraint(
            "due_date BETWEEN DATE '1900-01-01' AND DATE '2100-12-31'",
            name="ck_tasks_due_date",
        ),
        sa.CheckConstraint(
            "due_time IS NULL OR (due_date IS NOT NULL AND due_time < TIME '24:00' "
            "AND due_time = CAST(due_time AS TIME(0)))",
            name="ck_tasks_due_time",
        ),
    )

    done: Mapped[bool] = mapped_column(server_default=sa.false())
    priority: Mapped[str] = mapped_column(sa.String(5), server_default="Media")
    # Fecha y hora de pared del propietario. No se desplazan al cambiar de zona.
    due_date: Mapped[date | None]
    due_time: Mapped[time | None]


class Event(_Activity):
    __tablename__ = "events"
    __table_args__ = (
        *_activity_checks("events"),
        sa.CheckConstraint(
            "(all_day_date IS NOT NULL AND starts_at IS NULL AND ends_at IS NULL) OR "
            "(all_day_date IS NULL AND starts_at IS NOT NULL AND ends_at IS NOT NULL "
            "AND starts_at < ends_at)",
            name="ck_events_schedule",
        ),
        sa.CheckConstraint(
            "all_day_date BETWEEN DATE '1900-01-01' AND DATE '2100-12-31'",
            name="ck_events_all_day_date",
        ),
        sa.CheckConstraint(
            "starts_at >= TIMESTAMPTZ '1900-01-01 00:00:00+00' "
            "AND ends_at < TIMESTAMPTZ '2101-01-01 00:00:00+00'",
            name="ck_events_range_utc",
        ),
    )

    # Un día completo conserva su fecha civil. Las citas con hora guardan instantes.
    all_day_date: Mapped[date | None]
    starts_at: Mapped[datetime | None] = mapped_column(sa.DateTime(timezone=True))
    ends_at: Mapped[datetime | None] = mapped_column(sa.DateTime(timezone=True))
