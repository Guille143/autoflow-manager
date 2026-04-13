from sqlalchemy import Column, Integer, String
from app.database import Base

class Request(Base):
    __tablename__ = "requests"

    id = Column(Integer, primary_key=True, index=True)
    titulo = Column(String, nullable=False)
    descripcion = Column(String, nullable=False)
    tipo = Column(String, nullable=False)
    prioridad = Column(String, nullable=False)
    estado = Column(String, nullable=False, default="pendiente")