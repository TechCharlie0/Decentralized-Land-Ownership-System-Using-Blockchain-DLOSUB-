import { contractABI, contractAddress } from "../contract-config.js";

let web3;
let contract;
let accounts;

const connectButton = document.getElementById("connectButton");
const statsContainer = document.getElementById("statsContainer");
const walletDisplay = document.getElementById("walletDisplay");
const walletAddress = document.getElementById("walletAddress");

connectButton.addEventListener("click", async () => {
    if (typeof window.ethereum === "undefined") {
        alert("Please install MetaMask to continue.");
        return;
    }

    try {
        accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        web3 = new Web3(window.ethereum);
        contract = new web3.eth.Contract(contractABI, contractAddress);

        connectButton.classList.add("hidden");
        walletDisplay.classList.remove("hidden");
        statsContainer.classList.remove("hidden");
        walletAddress.innerText = accounts[0];

        await loadOwnerStats(accounts[0]);
    } catch (error) {
        console.error("Wallet connection error:", error);
        alert("❌ Could not connect wallet.");
    }
});

async function loadOwnerStats(ownerAddress) {
    try {
        const ownedIds = await contract.methods.getLandsByOwner(ownerAddress).call();

        let totalLands = ownedIds.length;
        let landsForSale = 0;
        let pendingTransfers = 0;
        let approvedTransfers = 0;

        for (const id of ownedIds) {
            const land = await contract.methods.lands(id).call();

            if (land.isForSale) landsForSale++;

            if (
                land.transferRequest &&
                land.transferRequest.toLowerCase() !== "0x0000000000000000000000000000000000000000"
            ) {
                pendingTransfers++;
            }

            const history = await contract.methods.getPastOwnershipDetails(id).call();
            approvedTransfers += Math.max(0, history.length - 1);
        }

        // Directly set values
        document.getElementById("totalLands").innerText = totalLands;
        document.getElementById("landsForSale").innerText = landsForSale;
        document.getElementById("pendingRequests").innerText = pendingTransfers;
        document.getElementById("totalTransfers").innerText = approvedTransfers;


        let Chart = document.getElementById('chartsContainer');
        Chart.classList.remove('hidden')
        displayUserCharts({
            totalLands,
            landsForSale,
            pendingTransfers,
            approvedTransfers
        });


    } catch (error) {
        console.error("Error loading stats:", error);
        alert("❌ Could not load owner stats.");
    }
}



function displayUserCharts({ totalLands, landsForSale, pendingTransfers, approvedTransfers }) {
    // Line Chart
    const lineCtx = document.getElementById('lineChart').getContext('2d');
    new Chart(lineCtx, {
        type: 'line',
        data: {
            labels: ['Total Lands', 'Lands for Sale', 'Pending Transfers', 'Approved Transfers'],
            datasets: [{
                label: 'Your Land Stats',
                data: [totalLands, landsForSale, pendingTransfers, approvedTransfers],
                borderColor: 'rgba(54, 162, 235, 0.8)',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                tension: 0.3,
                fill: true,
                pointRadius: 5,
                pointHoverRadius: 7,
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    precision: 0
                }
            }
        }
    });

    // Polar Area Chart
    const polarCtx = document.getElementById('polarChart').getContext('2d');
    new Chart(polarCtx, {
        type: 'polarArea',
        data: {
            labels: ['Total Lands', 'Lands for Sale', 'Pending Transfers'],
            datasets: [{
                data: [totalLands, landsForSale, pendingTransfers],
                backgroundColor: [
                    'rgba(255, 159, 64, 0.6)',
                    'rgba(255, 205, 86, 0.6)',
                    'rgba(255, 99, 132, 0.6)',
                ],
                borderColor: [
                    'rgba(255, 159, 64, 1)',
                    'rgba(255, 205, 86, 1)',
                    'rgba(255, 99, 132, 1)',
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'right',

                }
            }
        }
    });
}
