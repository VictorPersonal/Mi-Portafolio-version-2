from datetime import date
from pydantic import BaseModel, EmailStr, Field

class Proyecto(BaseModel):
    id_proyecto: int
    titulo: str
    descripcion: str
    image_url: str
    github_url: str
    tecnologias: list[str] = []

class MensajeCreate(BaseModel):
    nombre_usuario: str | None = Field(default=None, max_length=100)
    email: EmailStr
    mensaje: str = Field(min_length=5, max_length=2000)
    fecha_envio: date | None= Field(default=None)

class Experiencia(BaseModel):
    id_experiencia: int
    empresa_trabaje: str
    cargo: str
    descripcion: str
    fecha_inicio: date
    fecha_fin: date | None = None

class Certificacion(BaseModel):
    id_certificado: int
    titulo: str
    institucion: str
    image_url: str | None = None
    url_drive: str | None = None