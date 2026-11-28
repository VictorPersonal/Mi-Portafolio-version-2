from fastapi import APIRouter, HTTPException

from app.database import supabase
from app.schemas import Certificacion

router = APIRouter(prefix="/certificaciones", tags=["Certificaciones"])


@router.get("", response_model=list[Certificacion])
def listar_certificaciones():
    try:
        response = supabase.table("certificacion").select(
            "id_certificado, titulo, institucion, image_url, url_drive"
        ).execute()
    except Exception:
        raise HTTPException(
            status_code=500,
            detail="No se pudieron obtener las certificaciones",
        )

    return response.data