"""Comparar una lectura HTTP completa antes y después de reiniciar PostgreSQL."""

import hashlib
from http.client import HTTPConnection
import json
from pathlib import Path
import socket
import sys
from threading import Thread
from time import monotonic, sleep

import uvicorn

from cortex.db import database_url
from cortex.main import app


def read_snapshot() -> dict:
    if database_url().database != "cortex_test":
        raise RuntimeError("La comparación solo admite una base de prueba.")
    snapshot = {}
    # Cada ejecución usa un proceso Python nuevo y un puerto libre en la laptop.
    server = uvicorn.Server(uvicorn.Config(app, proxy_headers=False, access_log=False, log_level="warning"))
    with socket.socket() as sock:
        sock.bind(("127.0.0.1", 0))
        client = HTTPConnection(*sock.getsockname(), timeout=6)
        thread = Thread(target=server.run, kwargs={"sockets": [sock]})
        thread.start()
        try:
            deadline = monotonic() + 10
            while not server.started:
                if not thread.is_alive() or monotonic() >= deadline:
                    raise RuntimeError("Uvicorn no inició.")
                sleep(0.05)
            for key in ("tasks", "events"):
                client.request("GET", "/api/v1/" + key)
                response = client.getresponse()
                if response.status != 200:
                    raise RuntimeError(f"Lectura HTTP fallida con estado {response.status}.")
                records = json.load(response)
                if not records:
                    raise RuntimeError("Faltan registros de prueba.")
                body = json.dumps(records, sort_keys=True).encode()
                snapshot[key] = {"count": len(records), "sha256": hashlib.sha256(body).hexdigest()}
        finally:
            client.close()
            server.should_exit = True
            thread.join()
    return snapshot


if __name__ == "__main__":
    mode, directory = sys.argv[1:]
    evidence = Path(directory) / "prueba-reinicio.json"
    current = read_snapshot()
    if mode == "guardar":
        with evidence.open("x", encoding="utf-8") as output:
            json.dump(current, output, indent=2)
    elif mode != "comparar" or json.loads(evidence.read_text(encoding="utf-8")) != current:
        raise RuntimeError("Las lecturas no coinciden después del reinicio.")
    else:
        print("TEST-006 OK. Mismos campos, identificadores y recuentos tras el reinicio:", current)
