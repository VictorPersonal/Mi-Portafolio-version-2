from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes import proyectos, mensajes, experiencias, certificaciones

app = FastAPI(title="API Portafolio")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

for r in (proyectos, mensajes, experiencias, certificaciones):
    app.include_router(r.router, prefix="/api")

@app.get("/")
def salud():
    return {"status": "ok"}