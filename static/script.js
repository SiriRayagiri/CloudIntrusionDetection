async function loadAlerts() {

    try {

        const response = await fetch("/api/alerts");
        const alerts = await response.json();

        // Last Updated Time
        document.getElementById("last-updated").textContent =
            "Last Updated: " + new Date().toLocaleTimeString();

        // Search text
        const search = document.getElementById("searchBox").value.toLowerCase();

        // Update Cards
        document.getElementById("total-alerts").textContent = alerts.length;

        let critical = 0;
        let traffic = 0;

        const table = document.getElementById("alerts-table");
        table.innerHTML = "";

        alerts
            .filter(alert =>
                alert.type.toLowerCase().includes(search) ||
                alert.source_ip.toLowerCase().includes(search)
            )
            .forEach(alert => {

                if (alert.severity === "Critical") {
                    critical++;
                }

                if (alert.type === "Traffic Spike") {
                    traffic++;
                }

                table.innerHTML += `
                    <tr>
                        <td>${alert.timestamp}</td>
                        <td>${alert.type}</td>
                        <td class="${alert.severity.toLowerCase()}">${alert.severity}</td>
                        <td>${alert.source_ip}</td>
                        <td>${alert.status}</td>
                    </tr>
                `;

            });

        document.getElementById("critical-alerts").textContent = critical;
        document.getElementById("traffic-spikes").textContent = traffic;

    } catch (error) {

        console.error("Error:", error);

    }

}

// Load when page opens
loadAlerts();

// Refresh every 5 seconds
setInterval(loadAlerts, 5000);

// Search while typing
document.getElementById("searchBox").addEventListener("keyup", loadAlerts);


// ==============================
// Traffic Chart
// ==============================

const ctx = document.getElementById("trafficChart");

new Chart(ctx, {

    type: "line",

    data: {

        labels: ["10:00", "10:15", "10:30", "10:45", "11:00", "11:15"],

        datasets: [{

            label: "Network Traffic",

            data: [20, 35, 40, 25, 50, 45],

            borderWidth: 3,

            fill: false

        }]

    },

    options: {

        responsive: true,

        plugins: {

            legend: {

                display: true

            }

        }

    }

});