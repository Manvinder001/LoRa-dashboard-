// Temperature Graph:
const tempCtx = document.getElementById('tempChart');
new Chart(tempCtx, {
    type: 'line',
    data: {
        labels: ["1","2","3","4","5"],
        datasets: [{
            label: "Temperature",
            data: [29,30,28,31,29]
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

// RSSI Graph:
const rssiCtx = document.getElementById('rssiChart');
new Chart(rssiCtx, {
    type: 'line',
    data: {
        labels: ["1","2","3","4","5"],
        datasets: [{
            label: "RSSI",
            data: [-70,-71,-69,-72,-73]
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});