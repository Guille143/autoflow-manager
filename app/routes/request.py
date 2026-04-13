from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.request import Request
from app.schemas.request import RequestCreate, RequestUpdate
router = APIRouter()

@router.get("/requests")
def get_requests(db: Session = Depends(get_db)):
    requests = db.query(Request).all()
    return requests

@router.post("/requests")
def create_request(request: RequestCreate, db: Session = Depends(get_db)):
    nueva_request = Request(
        titulo=request.titulo,
        descripcion=request.descripcion,
        tipo=request.tipo,
        prioridad=request.prioridad,
        estado="pendiente"
    )

    db.add(nueva_request)
    db.commit()
    db.refresh(nueva_request)

    return nueva_request
@router.get("/requests/{request_id}")
def get_request_by_id(request_id: int, db: Session = Depends(get_db)):
    request = db.query(Request).filter(Request.id == request_id).first()

    if request is None:
        raise HTTPException(status_code=404, detail="Request no encontrada")

    return request
@router.put("/requests/{request_id}")
def update_request(request_id: int, data: RequestUpdate, db: Session = Depends(get_db)):
    request = db.query(Request).filter(Request.id == request_id).first()

    if request is None:
        raise HTTPException(status_code=404, detail="Request no encontrada")

    request.estado = data.estado

    db.commit()
    db.refresh(request)

    return request