from pydantic import BaseModel
from enum import Enum

class RequestStatus(str, Enum):
    pendiente = "pendiente"
    en_ejecucion = "en_ejecucion"
    completada = "completada"
    error = "error"

class RequestCreate(BaseModel):
    titulo: str
    descripcion: str
    tipo: str
    prioridad: str

class RequestUpdate(BaseModel):
    estado: RequestStatus