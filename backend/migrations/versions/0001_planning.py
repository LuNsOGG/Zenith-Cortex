"""Crear tareas y eventos locales sin insertar datos."""

from alembic import op
import sqlalchemy as sa


revision = "0001_planning"
down_revision = None
branch_labels = None
depends_on = None


def _activity_fields(table: str) -> tuple:
    # Cada tabla recibe sus propias columnas. La revisión no importa el modelo vivo.
    return (
        sa.Column("id", sa.Uuid(), primary_key=True, server_default=sa.text("gen_random_uuid()")),
        sa.Column("title", sa.String(100), nullable=False),
        sa.Column("area", sa.String(20), nullable=False, server_default="Personal"),
        sa.Column("source", sa.String(20), nullable=False, server_default="local"),
        sa.CheckConstraint(r"title ~ '\S'", name=f"ck_{table}_title"),
        sa.CheckConstraint(
            "area IN ('Universidad', 'Proyectos', 'Entrenamiento', 'Personal')",
            name=f"ck_{table}_area",
        ),
        sa.CheckConstraint("source = 'local'", name=f"ck_{table}_source"),
    )


def upgrade() -> None:
    op.create_table(
        "tasks",
        *_activity_fields("tasks"),
        sa.Column("done", sa.Boolean(), nullable=False, server_default=sa.false()),
        sa.Column("priority", sa.String(5), nullable=False, server_default="Media"),
        sa.Column("due_date", sa.Date(), nullable=True),
        sa.Column("due_time", sa.Time(), nullable=True),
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
    op.create_table(
        "events",
        *_activity_fields("events"),
        sa.Column("all_day_date", sa.Date(), nullable=True),
        sa.Column("starts_at", sa.DateTime(timezone=True), nullable=True),
        sa.Column("ends_at", sa.DateTime(timezone=True), nullable=True),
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


def downgrade() -> None:
    raise RuntimeError("Revertir la revisión inicial eliminaría datos. Operación no implementada.")
