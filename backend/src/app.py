from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from src.routes.energy import router as energy_router

app = FastAPI(
    title="ONS Energy Delivery API",
    description="API for providing energy generation, load, and cost insights.",
    version="1.0.0",
    root_path="/api",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(energy_router)

@app.get("/health")
def health_check():
    return {"status": "ok"}
