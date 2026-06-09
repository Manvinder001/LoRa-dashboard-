from fastapi import FastAPI, Request, WebSocket
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from starlette.websockets import WebSocketDisconnect
import asyncio
import serial

app = FastAPI()

app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")

sensor_data = {
    "node1": {
        "temp": 0,
        "humidity": 0,
        "light": 0,
        "rssi": 0,
        "pdr": 0,
        "snr": 0,
        "packet_loss": 0,
        "latency": 0
    },

    "node2": {
        "temp": 0,
        "humidity": 0,
        "light": 0,
        "rssi": 0,
        "pdr": 0,
        "snr": 0,
        "packet_loss": 0,
        "latency": 0
    },

    "node3": {
        "temp": 0,
        "humidity": 0,
        "light": 0,
        "rssi": 0,
        "pdr": 0,
        "snr": 0,
        "packet_loss": 0,
        "latency": 0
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
    try:
        while True:
            await websocket.send_json(sensor_data)
            await asyncio.sleep(2)
    except (WebSocketDisconnect, Exception):
        print("WebSocket Closed")


def update_sensor_data(
    node,
    temp,
    humidity,
    light,
    rssi,
    snr,
    pdr,
    packet_loss,
    latency
):
    sensor_data[node]["temp"] = temp
    sensor_data[node]["humidity"] = humidity
    sensor_data[node]["light"] = light
    sensor_data[node]["rssi"] = rssi
    sensor_data[node]["snr"] = snr
    sensor_data[node]["pdr"] = pdr
    sensor_data[node]["packet_loss"] = packet_loss
    sensor_data[node]["latency"] = latency

try:
    ser = serial.Serial("COM3", 115200)
except:
    print("EsP32 not connected")

def read_serial():
    while True:
        line = ser.readline().decode().strip()
        parts = line.split(",")
        node = "node" + parts[0]

        update_sensor_data(
            node,
            float(parts[1]),
            float(parts[2]),
            float(parts[3]),
            int(parts[4]),
            float(parts[5]),
            float(parts[6]),
            float(parts[7]),
            float(parts[8])
        )