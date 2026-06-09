# LoRa Monitoring Dashboard

A real-time multi-node environmental monitoring dashboard built with **FastAPI**, **WebSockets**, **Chart.js**, and **ESP32 LoRa nodes**.

The dashboard provides live visualization of environmental and communication metrics from multiple sensor nodes, making it suitable for IoT monitoring, wireless network analysis, and educational projects.

---

## Features

* Real-time data updates using WebSockets
* Multi-node monitoring (Node 1, Node 2, Node 3)
* Live environmental metrics

  * Temperature
  * Humidity
  * Light Intensity
* Communication performance analysis

  * RSSI
  * SNR
  * Packet Delivery Ratio (PDR)
  * Packet Loss
  * Latency
* Live trend graphs using Chart.js
* Network-wide aggregate statistics
* Node online/offline status
* Last update timestamps
* Responsive dark-themed dashboard UI

---

## Tech Stack

### Backend

* FastAPI
* WebSockets
* Jinja2 Templates
* Python

### Frontend

* HTML
* CSS
* JavaScript
* Chart.js

### Hardware

* ESP32
* LoRa Modules
* Environmental Sensors

---

## Project Structure

```
LoRa-dashboard/
│
├── main.py
├── requirements.txt
│
├── static/
│   ├── style.css
│   └── script.js
│
├── templates/
│   └── index.html
│
└── README.md
```

---

## Running the Project

### 1. Clone the repository

```bash
git clone https://github.com/Ishaan-Gill/fastapi-lora-dashboard.git
cd dastapi-lora-dashboard
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Configure Serial Port  

Open `main.py` and set the correct serial port:

```python 
SERIAL_PORT = "COM3" 
BAUD_RATE = 115200 
``` 
  
Examples:  
* Windows: `COM3`
* Linux: `/dev/ttyUSB0`
* Linux: `/dev/ttyACM0` 
* macOS: `/dev/cu.usbserial-*`  
     
If no ESP32 is connected, the dashboard can still run for UI development. 


### 4. Start the server

```bash
uvicorn main:app --reload
```

### 5. Open the dashboard

```
http://127.0.0.1:8000
```

---

## ESP32 Integration

The dashboard is designed to receive serial data from ESP32 LoRa nodes.

Expected data format:

```
node,temp,humidity,light,rssi,snr,pdr,packet_loss,latency
```

Example:

```
1,29.5,63,540,-72,8.1,98.5,1.5,45
```

---

## Current Status

* [x] Multi-node dashboard
* [x] WebSocket live updates
* [x] Real-time graphs
* [x] Professional responsive UI
* [x] ESP32 integration structure
* [ ] SQLite data logging
* [ ] Historical analytics
* [ ] Network topology visualization
* [ ] Alert and threshold system

---

## Future Improvements

* Database storage for historical sensor data
* Export reports
* User authentication
* Cloud deployment
* Multi-device support
* Advanced network analytics

---

## Demo/ScreenShots

Hardware integration is currently in progress. Dashboard screenshots and demo GIFs will be added in a future update.

---

## License

This project is intended for educational and IoT learning purposes.
