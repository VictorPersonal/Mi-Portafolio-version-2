from fastapi import APIRouter, HTTPException
from app.database import supabase
from app.schemas import MensajeCreate

router = APIRouter(prefix="/mensajes", tags=["Mensajes"])

@router.post("", status_code=201)
def crear_mensaje(datos: MensajeCreate):
    try:
        supabase.table("mensaje").insert(datos.model_dump()).execute()
    except Exception:
        raise HTTPException(status_code=500, detail="No se pudo guardar el mensaje")
    return {"ok": True}