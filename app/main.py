from fastapi import FastAPI, Request as FastAPIRequest
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from app.database import engine, Base
from app.models.request import Request as RequestModel
from app.routes.request import router as request_router

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.mount("/static", StaticFiles(directory="app/static"), name="static")

templates = Jinja2Templates(directory="app/templates")

@app.get("/")
def home(request: FastAPIRequest):
    return templates.TemplateResponse(
        request=request,
        name="index.html",
        context={}
    )

app.include_router(request_router)