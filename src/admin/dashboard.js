import { contractABI, contractAddress } from "../contract-config.js";

let web3;
let contract;

const connectButton = document.getElementById("connectButton");
const statsContainer = document.getElementById("statsContainer");

connectButton.addEventListener("click", async () => {
    if (typeof window.ethereum === "undefined") {
        alert("Please install MetaMask to continue.");
        return;
    }

    try {
        await window.ethereum.request({ method: "eth_requestAccounts" });
        web3 = new Web3(window.ethereum);
        contract = new web3.eth.Contract(contractABI, contractAddress);

        connectButton.classList.add("hidden");
        statsContainer.classList.remove("hidden");

        await loadAdminStats();
    } catch (error) {
        console.error("User denied wallet connection or error:", error);
        alert("Could not connect wallet.");
    }
});

async function loadAdminStats() {
    try {
        const lands = await contract.methods.getAllLands().call();

        const totalLands = lands.length;
        const landsForSale = lands.filter((l) => l.isForSale).length;
        const pendingTransfers = lands.filter(
            (l) =>
                l.transferRequest &&
                l.transferRequest.toLowerCase() !==
                "0x0000000000000000000000000000000000000000"
        ).length;

        const owners = new Set();
        let approvedTransfers = 0;

        for (const land of lands) {
            if (!land.id) continue;

            try {
                const history = await contract.methods
                    .getPastOwnershipDetails(land.id)
                    .call();

                history.forEach((h) => {
                    if (h.owner) {
                        owners.add(h.owner.toLowerCase());
                    }
                });

                approvedTransfers += Math.max(0, history.length - 1);
            } catch (err) {
                console.warn(`Failed to load history for land ID ${land.id}:`, err);
                continue;
            }
        }

        animateCounter("totalLands", totalLands);
        animateCounter("landsForSale", landsForSale);
        animateCounter("pendingRequests", pendingTransfers);
        animateCounter("uniqueOwners", owners.size);
        animateCounter("totalTransfers", approvedTransfers);



        let Chart = document.getElementById('chartsContainer');
        Chart.classList.remove('hidden');

        displayCharts({
            totalLands,
            landsForSale,
            pendingTransfers,
            approvedTransfers,
            uniqueOwners: owners.size
        });

    } catch (error) {
        console.error("Error loading admin stats:", error);
        alert("Failed to load stats. Check console.");
    }
}

function animateCounter(id, end) {
    const el = document.getElementById(id);
    if (!el || typeof end !== "number") return;

    let start = 0;
    const duration = 1000;
    const step = Math.max(1, Math.ceil(end / 30));

    if (end === 0) {
        el.innerText = 0;
        return;
    }

    const interval = setInterval(() => {
        start += step;
        if (start >= end) {
            el.innerText = end;
            clearInterval(interval);
        } else {
            el.innerText = start;
        }
    }, duration / Math.ceil(end / step));
}


function displayCharts({ totalLands, landsForSale, pendingTransfers, approvedTransfers, uniqueOwners }) {
    // Bar Chart
    const barCtx = document.getElementById('barChart').getContext('2d');
    new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: ['Total Lands', 'Lands For Sale', 'Pending Requests', 'Total Transfers', 'Unique Owners'],
            datasets: [{
                label: 'Admin Stats',
                data: [totalLands, landsForSale, pendingTransfers, approvedTransfers, uniqueOwners],
                backgroundColor: [
                    'rgba(234, 88, 12, 1)',
                    ' rgb(234, 166, 20)',
                    ' rgba(220 ,38, 38, 1)',
                    ' rgba(22 ,163, 74, 1)',
                    ' rgba(79 ,70 ,229 ,1)'
                ],
                borderColor: [
                    'rgba(234, 88, 12, 1)',
                    ' rgb(234, 166, 20)',
                    ' rgba(220 ,38, 38, 1)',
                    ' rgba(22 ,163, 74, 1)',
                    ' rgba(79 ,70 ,229 ,1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    precision: 0
                }
            }
        }
    });

    // Pie Chart
    const pieCtx = document.getElementById('pieChart').getContext('2d');
    new Chart(pieCtx, {
        type: 'doughnut',
        data: {
            labels: ['Lands For Sale', 'Lands Not For Sale'],
            datasets: [{
                data: [landsForSale, totalLands - landsForSale],
                backgroundColor: [
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(201, 203, 207, 0.7)'
                ],
                borderColor: [
                    'rgba(255, 206, 86, 1)',
                    'rgba(201, 203, 207, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}
