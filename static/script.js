const socket = new WebSocket("ws://127.0.0.1:8000/ws")

socket.onmessage = function (event) {
    const data = JSON.parse(event.data);;
    console.log(data)
    document.getElementById("temp1").innerText = data.node1.temp;
    document.getElementById("rssi1").innerText = data.node1.rssi;

    document.getElementById("temp2").innerText = data.node2.temp;
    document.getElementById("rssi2").innerText = data.node2.rssi;

    document.getElementById("temp3").innerText = data.node3.temp;
    document.getElementById("rssi3").innerText = data.node3.rssi;

    tempChart.data.labels.push("");
    tempChart.data.datasets[0].data.push(data.node1.temp);
    tempChart.data.datasets[1].data.push(data.node2.temp);
    tempChart.data.datasets[2].data.push(data.node3.temp);
    if (tempChart.data.labels.length > 20) {
        tempChart.data.labels.shift();
        tempChart.data.datasets[0].data.shift();
    }
    tempChart.update('none');

    rssiChart.data.labels.push("");
    rssiChart.data.datasets[0].data.push(data.node1.rssi);
    rssiChart.data.datasets[1].data.push(data.node2.rssi);
    rssiChart.data.datasets[2].data.push(data.node3.rssi);
    if (rssiChart.data.labels.length > 20) {
        rssiChart.data.labels.shift();
        rssiChart.data.datasets[0].data.shift();
    }

    rssiChart.update('none');
}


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