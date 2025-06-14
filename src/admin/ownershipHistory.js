import { contractABI, contractAddress } from "../contract-config.js";

let web3;
let contract;
let accounts;



document.getElementById("connectBtn").addEventListener("click", async () => {
    if (typeof window.ethereum === "undefined") {
        alert("Please install MetaMask.");
        return;
    }

    try {
        web3 = new Web3(window.ethereum);
        accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
        contract = new web3.eth.Contract(contractABI, contractAddress);
        document.getElementById("connectBtn").classList.add("hidden");

        loadOwnershipLogs();
    } catch (err) {
        console.error("Wallet connection failed", err);
        alert("❌ Failed to connect wallet.");
    }
});

async function loadOwnershipLogs() {
    const container = document.getElementById("logsContainer");
    container.innerHTML = `<p class="text-center text-gray-600">⏳ Loading ownership logs...</p>`;

    try {
        const ownedLandIds = await contract.methods.getLandsByOwner(accounts[0]).call();

        if (ownedLandIds.length === 0) {
            container.innerHTML = `<p class="text-center text-gray-600">📭 No lands owned yet.</p>`;
            return;
        }

        container.innerHTML = "";

        for (const landId of ownedLandIds) {
            const land = await contract.methods.lands(landId).call();
            const history = await contract.methods.getPastOwnershipDetails(landId).call();

            const historyRows = history.map(entry => {
                const date = new Date(entry.timestamp * 1000).toLocaleString();
                return `<li class="flex items-center justify-between gap-4 bg-white border border-gray-200 rounded-lg px-4 py-2 shadow-sm text-sm  m-2">
  <div class="flex items-center gap-2 text-gray-700">
    👤 <strong class="font-mono text-gray-800">${entry.owner}</strong>
  </div>
  <span class="text-xs text-red-500">${date}</span>
</li>
`;
            }).join("");

            const card = document.createElement("div");
            card.className =
                "bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 p-6 sm:p-8 max-w-3xl w-full mx-auto";

            card.innerHTML = `
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between flex-wrap gap-2">
      <h2 class="text-2xl font-bold text-orange-600 flex items-center gap-2">
        🏡 Land ID: <span class="text-gray-800">${land.id}</span>
      </h2>
      <button onclick="downloadCSV(${land.id})"
        class="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm transition">
        📥 Download PDF
      </button>
    </div>

    <!-- Plot & Area -->
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div class="bg-orange-50 p-4 rounded-lg border border-orange-100">
        <p class="text-sm text-gray-500">Plot Number</p>
        <p class="text-lg font-medium text-gray-800">${land.plotNumber}</p>
      </div>
      <div class="bg-orange-50 p-4 rounded-lg border border-orange-100">
        <p class="text-sm text-gray-500">Area (sq. yd)</p>
        <p class="text-lg font-medium text-gray-800">${land.areaSqYd}</p>
      </div>
    </div>

    <!-- Location -->
    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
        <p class="text-sm text-gray-500">City</p>
        <p class="text-lg font-medium text-gray-800">${land.city}</p>
      </div>
      <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
        <p class="text-sm text-gray-500">District</p>
        <p class="text-lg font-medium text-gray-800">${land.district}</p>
      </div>
      <div class="bg-gray-50 p-4 rounded-lg border border-gray-100">
        <p class="text-sm text-gray-500">State</p>
        <p class="text-lg font-medium text-gray-800">${land.state}</p>
      </div>
    </div>

    <!-- Ownership History -->
    <div class="bg-white border-t pt-4">
      <h3 class="text-lg font-semibold text-gray-700 mb-2 flex items-center gap-1">
        📖 Ownership History:
      </h3>
      <ul class="list-none divide-y p-4 text-center  divide-gray-200 bg-gray-50 border border-gray-200 rounded-xl overflow-hidden shadow-sm text-sm text-gray-700">
  ${historyRows}
</ul>

    </div>
  </div>
`;



            card.dataset.history = JSON.stringify(history);
            container.appendChild(card);
        }
    } catch (err) {
        console.error("Error loading ownership logs:", err);
        container.innerHTML = `<p class="text-center text-red-600">⚠️ Failed to load ownership logs.</p>`;
    }
}

function downloadCSV(landId) {
    const card = [...document.querySelectorAll("#logsContainer > div")].find(el =>
        el.querySelector("h2")?.textContent.includes(`Land ID: ${landId}`)
    );

    const history = JSON.parse(card.dataset.history);
    let csv = "Owner Address,Timestamp (UTC)\n";

    history.forEach(entry => {
        const date = new Date(entry.timestamp * 1000).toISOString();
        csv += `${entry.owner},${date}\n`;
    });

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.setAttribute("href", url);
    link.setAttribute("download", `land_${landId}_ownership_log.csv`);
    link.style.display = "none";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

