"""API de laboratorio. Solo registros sintéticos y acceso por loopback."""

from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import Depends, FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError, SQLAlchemyError
from sqlalchemy.orm import Session
from starlette.middleware.trustedhost import TrustedHostMiddleware

from .db import get_session, open_engine
from .models import Event, Task
from .routes import router

VERSION = (Path(__file__).resolve().parents[2] / "VERSION").read_text(encoding="utf-8").strip()
PREFIX = "/api/v1"


class Problem(BaseModel):
    detail: str


@asynccontextmanager
async def lifespan(app: FastAPI):
    engine = open_engine()
    app.state.engine = engine
    try:
        yield
    finally:
        engine.dispose()


app = FastAPI(
    title="Zenith Cortex · API local de prueba", version=VERSION, lifespan=lifespan,
    docs_url=None, redoc_url=None, openapi_url=f"{PREFIX}/openapi.json",
)
app.add_middleware(TrustedHostMiddleware, allowed_hosts=["127.0.0.1", "localhost"])
app.include_router(router, prefix=PREFIX, responses={
    409: {"model": Problem, "description": "Conflicto de integridad"},
    422: {"model": Problem, "description": "Entrada inválida"},
    503: {"model": Problem, "description": "Base local no disponible"},
})


def error(status: int, message: str) -> JSONResponse:
    return JSONResponse({"detail": message}, status_code=status)


@app.middleware("http")
async def local_only(request: Request, call_next):
    if not request.client or request.client.host != "127.0.0.1":
        return error(403, "Solo se permiten solicitudes de la laptop.")
    if request.method == "POST":
        mime = request.headers.get("content-type", "").partition(";")[0].strip().lower()
        if mime != "application/json":
            return error(415, "Se requiere un cuerpo JSON.")
        size = request.headers.get("content-length", "")
        if "transfer-encoding" in request.headers or not size.isdecimal():
            return error(411, "Indica la longitud del cuerpo.")
        if len(size) > 6 or int(size) > 262144:
            return error(413, "El cuerpo supera 256 KiB.")
    return await call_next(request)


@app.exception_handler(RequestValidationError)
async def invalid_input(request: Request, exc: RequestValidationError):
    # El detalle predeterminado puede incluir títulos o claves proporcionadas por el cliente.
    fields = {
        "title": "El título debe tener entre 1 y 100 caracteres de texto.",
        "area": "Elige un área válida.",
        "priority": "Elige una prioridad válida.",
        "done": "El estado debe ser verdadero o falso.",
        "due_date": "La fecha de vencimiento no es válida.",
        "due_time": "La hora de vencimiento debe ser local.",
        "all_day_date": "La fecha de día completo no es válida.",
        "starts_at": "Indica un inicio con zona horaria.",
        "ends_at": "Indica un fin con zona horaria.",
    }
    issue = exc.errors()[0]
    field = issue["loc"][-1] if issue.get("loc") else None
    return error(422, fields.get(field, "Datos inválidos. Revisa los campos, sus límites y las fechas."))


@app.exception_handler(IntegrityError)
async def invalid_record(request: Request, exc: IntegrityError):
    return error(409, "La operación incumple las restricciones de los registros.")


@app.exception_handler(SQLAlchemyError)
async def database_error(request: Request, exc: SQLAlchemyError):
    return error(503, "No se pudo completar la operación en la base local.")


@app.get(f"{PREFIX}/health", summary="Verificar la base de datos y las tablas del núcleo")
def health(session: Session = Depends(get_session)):
    for model in (Task, Event):
        session.execute(select(model).limit(0))
    return {"status": "ok", "version": VERSION}
