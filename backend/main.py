from fastapi import FastAPI
from dictionary1 import get_system_status
from network_monitor import get_network_status
from network_monitor import byte_conversion
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://100.107.17.97:8081"],
    allow_methods=["GET"],
    allow_headers=["*"],
)

@app.get("/api/system")
def system():
    return get_system_status()

@app.get("/api/network")
def network():
	return get_network_status()
	return byte_conversion()


@app.get("/")
def home():
    return {"message": "Welcome to PCMS"}


