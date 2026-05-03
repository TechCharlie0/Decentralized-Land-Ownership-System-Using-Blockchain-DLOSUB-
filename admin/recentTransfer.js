/* land-owner.js ------------------------------------------------------------ */
import { contractABI, contractAddress } from "../contract-config.js";

let web3;
let contract;
let accounts = [];

/* 1️⃣  Connect wallet + load data  */
// document.getElementById("connectBtn").addEventListener("click", async () => {
window.addEventListener("load", async () => {
  if (typeof window.ethereum === "undefined") {
    alert("Please install MetaMask.");
    return;
  }

  try {
    web3 = new Web3(window.ethereum);
    accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    contract = new web3.eth.Contract(contractABI, contractAddress);

    // document.getElementById("connectBtn").classList.add("hidden");
    document.getElementById('recentDeals').classList.remove('hidden')
  } catch (err) {
    console.error("Wallet connection failed:", err);
    alert("❌ Failed to connect wallet.");
  }
});

document.getElementById("showRecentBtn").addEventListener("click", async () => {
  const count = parseInt(document.getElementById("recentCount").value);
  const output = document.getElementById("recentTransfers");

  if (isNaN(count) || count <= 0) {
    output.innerHTML = `
  <div class="mt-2 bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded text-sm   ">
    ⚠️ Please enter a valid number.
  </div>
`;
    return;
  }

  output.innerHTML = `<p class="text-gray-500 text-sm">⏳ Loading recent transfers...</p>`;

  try {
    const allLands = await contract.methods.getAllLands().call();
    const recentLogs = [];

    for (const land of allLands) {
      const history = await contract.methods.getPastOwnershipDetails(land.id).call();
      // Skip lands with only 1 owner (no transfer)
      if (history.length > 1) {
        for (let i = 1; i < history.length; i++) {
          recentLogs.push({
            landId: land.id,
            from: history[i - 1].owner,
            to: history[i].owner,
            timestamp: parseInt(history[i].timestamp)
          });
        }
      }
    }

    // Sort by most recent timestamp
    recentLogs.sort((a, b) => b.timestamp - a.timestamp);

    const top = recentLogs.slice(0, count);
    if (top.length === 0) {
      output.innerHTML = ` <div class="flex items-center justify-center mt-6">
                <div
                    class="bg-yellow-50 border border-yellow-300 text-yellow-700 px-6 py-4 rounded-lg shadow-sm text-center max-w-md w-full">
                    <div class="flex items-center justify-center mb-2">
                        <svg class="h-6 w-6 text-yellow-500 mr-2" fill="none" stroke="currentColor" stroke-width="2"
                            viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M13 16h-1v-4h-1m1-4h.01M12 9v2m0 0v2m0 2h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span class="text-sm sm:text-base font-semibold">No recent transfers available.</span>
                    </div>
                </div>
            </div>`;
      return;
    }

    output.innerHTML = "";

    for (const log of top) {
      const date = new Date(log.timestamp * 1000).toLocaleString();

      const card = document.createElement("div");
      card.className = "p-4 bg-gray-300 border border-gray-300 rounded-lg shadow hover:shadow-md transition max-w-full";

      card.innerHTML = `
  <div class="text-sm font-semibold text-orange-500 mb-2 truncate">
    🆔 Land ID: <span class="text-orange-500 break-words">${log.landId}</span>
  </div>

  <div class="text-xs text-black mb-1 truncate">
    🔁 <span class="font-medium">From:</span>
    <span class="font-mono break-words">${log.from}</span>
  </div>

  <div class="text-xs text-black mb-1 truncate">
    ➡️ <span class="font-medium">To:</span>
    <span class="font-mono break-words">${log.to}</span>
  </div>

  <div class="text-[11px] text-black mt-2 italic truncate">
    🕒 ${date}
  </div>
`;




      output.appendChild(card);
    }

  } catch (err) {
    console.error("Failed to fetch recent transfers:", err);
    output.innerHTML = `<p class="text-red-600 text-sm">Error loading transfers.</p>`;
  }
});


