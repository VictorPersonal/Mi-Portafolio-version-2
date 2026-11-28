from fastapi import APIRouter, HTTPException
from app.database import supabase
from app.schemas import Experiencia

router= APIRouter(prefix="/experiencias", tags=["Experiencias"])
@router.get("", response_model=list[Experiencia])
def listar_experiencias():
    try:
        res = supabase.table("experiencia").select("id_experiencia, empresa_trabaje, cargo, descripcion, fecha_inicio, fecha_fin").execute()
    except Exception:
        raise HTTPException(status_code=500, detail="No se pudieron obtener las experiencias")
    return res.data
    