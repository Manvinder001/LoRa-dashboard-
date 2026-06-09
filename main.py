from fastapi import FastAPI, Request, WebSocket
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
import asyncio
import random

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")

sensor_data = {
    "node1": {
        "temp": 29.5,
        "humidity": 65,
        "light": 420,
        "rssi": -72,
        "pdr": 98,
        "snr": 10,
        "packet_loss": 2,
        "latency": 45
    },

    "node2": {
        "temp": 30.1,
        "humidity": 62,
        "light": 510,
        "rssi": -75,
        "pdr": 97,
        "snr": 10,
        "packet_loss": 3,
        "latency": 50
    },

    "node3": {
        "temp": 28.8,
        "humidity": 68,
        "light": 350,
        "rssi": -70,
        "pdr": 99,
        "snr": 10,
        "packet_loss": 1,
        "latency": 42
    }
}

@app.get("/")
async def dashboard(request: Request):
    return templates.TemplateResponse(
        request,
        "index.html",
        {
            "nodes": sensor_data
        }
    )

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    while True:
        data ={
            "node1": {
                "temp": random.randint(25, 35),
                "rssi": random.randint(-85, -65)
            },

            "node2": {
                "temp": random.randint(25, 35),
                "rssi": random.randint(-85, -65)
            },

            "node3": {
                "temp": random.randint(25, 35),
                "rssi": random.randint(-85, -65)
            }
        }
        await websocket.send_json(data)
        await asyncio.sleep(2)