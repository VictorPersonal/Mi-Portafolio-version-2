from fastapi import APIRouter, HTTPException
from app.database import supabase
from app.schemas import Proyecto

router = APIRouter(prefix="/proyectos", tags=["Proyectos"])#prefix es una cadena de texto que se añade al principio de todas las rutas definidas en el router, y tags es una lista de etiquetas que se utilizan para agrupar las rutas en la documentación generada por FastAPI.

@router.get("", response_model=list[Proyecto])
def listar_proyectos():
    try:
        res = supabase.table("proyecto").select(
            "id_proyecto, titulo, descripcion, image_url, github_url, "
            "proyecto_con_tecnologia(tecnologia(nombre))"
        ).execute()
    except Exception:
        raise HTTPException(status_code=500, detail="No se pudieron obtener los proyectos")

    proyectos = []

    for p in res.data:
        tecnologias = []

        for relacion in p["proyecto_con_tecnologia"]:
            nombre = relacion["tecnologia"]["nombre"]
            tecnologias.append(nombre)

        proyecto = {
            "id_proyecto": p["id_proyecto"],
            "titulo": p["titulo"],
            "descripcion": p["descripcion"],
            "image_url": p["image_url"],
            "github_url": p["github_url"],
            "tecnologias": tecnologias
        }
        proyectos.append(proyecto)

    return proyectos