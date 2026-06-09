Chart.defaults.color = "#94a3b8";
Chart.defaults.borderColor = "#252d3d";

// Temperature Graph:
const tempCtx = document.getElementById('tempChart');
const tempChart = new Chart(tempCtx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [
            {
                label: "Node 1",
                data: []
            },
            {
                label: "Node 2",
                data: []
            },
            {
                label: "Node 3",
                data: []
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false
    }
});

// RSSI Graph:
const rssiCtx = document.getElementById('rssiChart');
const rssiChart = new Chart(rssiCtx, {
    type: 'line',
    data: {
        labels: [],
        datasets: [
            {
                label: "Node 1",
                data: []
            },
            {
                label: "Node 2",
                data: []
            },
            {
                label: "Node 3",
                data: []
            }
        ]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false
    }
});

const socket = new WebSocket("ws://127.0.0.1:8000/ws")
let lastPacketTime = Date.now();

socket.onmessage = function (event) {

    lastPacketTime = Date.now();
    document.getElementById("status1").innerText = "ONLINE";
    document.getElementById("status2").innerText = "ONLINE";
    document.getElementById("status3").innerText = "ONLINE";
    setInterval(function () {
        if (Date.now() - lastPacketTime > 5000) {
            document.getElementById("dot1").style.background = "red";
            document.getElementById("dot2").style.background = "red";
            document.getElementById("dot3").style.background = "red";
            document.getElementById("status1").innerText = "OFFLINE";
            document.getElementById("status2").innerText = "OFFLINE";
            document.getElementById("status3").innerText = "OFFLINE";
        }
    }, 1000);

    const data = JSON.parse(event.data);
    console.log(data)
    const now = new Date().toLocaleTimeString('en-IN');
    document.getElementById("lastUpdate1").innerText = now;
    document.getElementById("lastUpdate2").innerText = now;
    document.getElementById("lastUpdate3").innerText = now;
    document.getElementById("networkUpdate").innerText = now;

    document.getElementById("temp1").innerText = data.node1.temp;
    document.getElementById("humidity1").innerText = data.node1.humidity;
    document.getElementById("light1").innerText = data.node1.light;
    document.getElementById("rssi1").innerText = data.node1.rssi;
    document.getElementById("snr1").innerText = data.node1.snr;
    document.getElementById("pdr1").innerText = data.node1.pdr;
    document.getElementById("packetloss1").innerText = data.node1.packet_loss;
    document.getElementById("latency1").innerText = data.node1.latency;

    document.getElementById("temp2").innerText = data.node2.temp;
    document.getElementById("humidity2").innerText = data.node2.humidity;
    document.getElementById("light2").innerText = data.node2.light;
    document.getElementById("rssi2").innerText = data.node2.rssi;
    document.getElementById("snr2").innerText = data.node2.snr;
    document.getElementById("pdr2").innerText = data.node2.pdr;
    document.getElementById("packetloss2").innerText = data.node2.packet_loss;
    document.getElementById("latency2").innerText = data.node2.latency;

    document.getElementById("temp3").innerText = data.node3.temp;
    document.getElementById("humidity3").innerText = data.node3.humidity;
    document.getElementById("light3").innerText = data.node3.light;
    document.getElementById("rssi3").innerText = data.node3.rssi;
    document.getElementById("snr3").innerText = data.node3.snr;
    document.getElementById("pdr3").innerText = data.node3.pdr;
    document.getElementById("packetloss3").innerText = data.node3.packet_loss;
    document.getElementById("latency3").innerText = data.node3.latency;

    // RSSI color change:
    const rssi1 = document.getElementById("rssi1");
    rssi1.innerText = data.node1.rssi;
    updateRssiColor(rssi1.parentElement, data.node1.rssi);
    const rssi2 = document.getElementById("rssi2");
    rssi2.innerText = data.node2.rssi;
    updateRssiColor(rssi2.parentElement, data.node2.rssi);
    const rssi3 = document.getElementById("rssi3");
    rssi3.innerText = data.node3.rssi;
    updateRssiColor(rssi3.parentElement, data.node3.rssi);

    const avgRssi = (data.node1.rssi + data.node2.rssi + data.node3.rssi) / 3;
    document.getElementById("avgRssi").innerText = avgRssi.toFixed(1);
    const avgPdr = (data.node1.pdr + data.node2.pdr + data.node3.pdr) / 3;
    document.getElementById("avgPdr").innerText = avgPdr.toFixed(1);
    const avgSnr = (data.node1.snr + data.node2.snr + data.node3.snr) / 3;
    document.getElementById("avgSnr").innerText = avgSnr.toFixed(1);
    const avgPacketLoss = (data.node1.packet_loss + data.node2.packet_loss + data.node3.packet_loss) / 3;
    document.getElementById("avgPacketLoss").innerText = avgPacketLoss.toFixed(1);
    const avgLatency = (data.node1.latency + data.node2.latency + data.node3.latency) / 3;
    document.getElementById("avgLatency").innerText = avgLatency.toFixed(1);

    tempChart.data.labels.push("");
    tempChart.data.datasets[0].data.push(data.node1.temp);
    tempChart.data.datasets[1].data.push(data.node2.temp);
    tempChart.data.datasets[2].data.push(data.node3.temp);
    if (tempChart.data.labels.length > 20) {
        tempChart.data.labels.shift();
        tempChart.data.datasets[0].data.shift();
        tempChart.data.datasets[1].data.shift();
        tempChart.data.datasets[2].data.shift();
    }
    tempChart.update('none');

    rssiChart.data.labels.push("");
    rssiChart.data.datasets[0].data.push(data.node1.rssi);
    rssiChart.data.datasets[1].data.push(data.node2.rssi);
    rssiChart.data.datasets[2].data.push(data.node3.rssi);
    if (rssiChart.data.labels.length > 20) {
        rssiChart.data.labels.shift();
        rssiChart.data.datasets[0].data.shift();
        rssiChart.data.datasets[1].data.shift();
        rssiChart.data.datasets[2].data.shift();
    }
    rssiChart.update('none');
}

function updateRssiColor(element, value) {
    element.classList.remove(
        "good-rssi",
        "medium-rssi",
        "bad-rssi"
    );
    if (value > -70) {
        element.classList.add("good-rssi");
    }
    else if (value > -85) {
        element.classList.add("medium-rssi");
    }
    else {
        element.classList.add("bad-rssi");
    }
}

