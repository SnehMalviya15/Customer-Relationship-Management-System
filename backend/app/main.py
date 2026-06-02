from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from .database import engine
from .database import Base

from .routes import tickets

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Support CRM API"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    tickets.router,
    prefix="/api"
)


@app.get("/")
def home():
    return {
        "message": "Support CRM Running"
    }