import { contractABI, contractAddress } from "../contract-config.js";

let web3;
let contract;
let accounts;

const connectButton = document.getElementById("connectButton");
const statsContainer = document.getElementById("statsContainer");
const walletDisplay = document.getElementById("walletDisplay");
const walletAddress = document.getElementById("walletAddress");
const logsContent = document.getElementById('logsContent');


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
        await setupTransferLogs(accounts);  // Pass accounts here!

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

async function setupTransferLogs(accounts) {
    const currentUser = accounts[0].toLowerCase();

    async function getBlockTimestamp(blockNumber) {
        const block = await web3.eth.getBlock(blockNumber);
        return block.timestamp;
    }

    // Format timestamp to readable string
    function formatTimestamp(ts) {
        const date = new Date(ts * 1000); // Convert UNIX timestamp to milliseconds
        return date.toLocaleString(); // You can customize format if you want
    }

    // Listen for transfer requests
    contract.events.TransferRequested({ fromBlock: 0 })
        .on('data', async (event) => {
            const landId = event.returnValues.id;
            const requester = event.returnValues.requester.toLowerCase();
            const ts = await getBlockTimestamp(event.blockNumber);
            const formattedTime = formatTimestamp(ts);

            if (requester === currentUser) {
                logsContent.innerHTML += `
  <div class="bg-blue-50 border border-blue-300 text-blue-700 px-4 py-3 rounded-lg shadow-sm mb-2 text-sm">
    📥 You requested a transfer for Land ID <strong class="font-semibold">#${landId}</strong>.<br/>
    <span class="text-xs text-gray-500">At: ${formattedTime}</span>
  </div>
`;
            }
        })
        .on('error', error => console.error('Error on TransferRequested event:', error));

    // Listen for transfer approvals
    contract.events.TransferApproved({ fromBlock: 0 })
        .on('data', async (event) => {
            const landId = event.returnValues.id;
            const newOwner = event.returnValues.newOwner.toLowerCase();
            const ts = await getBlockTimestamp(event.blockNumber);
            const formattedTime = formatTimestamp(ts);

            const land = await contract.methods.lands(landId).call();
            const pastOwner = land.owner.toLowerCase();

            if (newOwner === currentUser) {
                logsContent.innerHTML += `
  <div class="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-lg shadow-sm mb-2 text-sm">
    ✅ Your transfer request for Land ID <strong class="font-semibold">#${landId}</strong> was <span class="text-green-600 font-medium">ACCEPTED</span>.<br/>
    <span class="text-xs text-gray-500">At: ${formattedTime}</span>
  </div>
`;
            }

            if (pastOwner === currentUser) {
                logsContent.innerHTML += `
  <div class="bg-green-50 border border-green-300 text-green-700 px-4 py-3 rounded-lg shadow-sm mb-2 text-sm">
    📤 You <strong class="font-semibold text-green-700">APPROVED</strong> a transfer request for Land ID <strong class="font-semibold">#${landId}</strong>.<br/>
    <span class="text-xs text-gray-500">At: ${formattedTime}</span>
  </div>
`;
            }
        })
        .on('error', error => console.error('Error on TransferApproved event:', error));

    // Listen for transfer denials
    contract.events.TransferDenied({ fromBlock: 0 })
        .on('data', async (event) => {
            const landId = event.returnValues.id;
            const requester = event.returnValues.requester.toLowerCase();
            const ts = await getBlockTimestamp(event.blockNumber);
            const formattedTime = formatTimestamp(ts);

            const land = await contract.methods.lands(landId).call();
            const owner = land.owner.toLowerCase();

            if (requester === currentUser) {
                logsContent.innerHTML += `
  <div class="bg-red-50 border border-red-300 text-red-700 px-4 py-3 rounded-lg shadow-sm mb-2 text-sm">
    ❌ Your transfer request for Land ID <strong class="font-semibold">#${landId}</strong> was <span class="text-red-600 font-semibold">REJECTED</span>.<br/>
    <span class="text-xs text-gray-500">At: ${formattedTime}</span>
  </div>
`;
            }

            if (owner === currentUser) {
                logsContent.innerHTML += `
          <div class="bg-yellow-50 border border-yellow-300 text-yellow-800 px-4 py-3 rounded-lg shadow-sm mb-2 text-sm">
  🚫 You <strong class="font-semibold">REJECTED</strong> a transfer request for Land ID <strong class="font-semibold">#${landId}</strong>.<br/>
  <span class="text-xs text-gray-500">At: ${formattedTime}</span>
</div>
        `;
            }
        })
        .on('error', error => console.error('Error on TransferDenied event:', error));
}



