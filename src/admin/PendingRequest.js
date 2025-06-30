import { contractABI, contractAddress } from "../contract-config.js";


let web3;
let contract;
let accounts;


// document.getElementById("connectBtn").addEventListener("click", async () => {
window.addEventListener("load", async () => {
  if (typeof window.ethereum === 'undefined') {
    alert("Please install MetaMask.");
    return;
  }

  try {
    web3 = new Web3(window.ethereum);
    accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });

    contract = new web3.eth.Contract(contractABI, contractAddress);
    // document.getElementById("connectBtn").classList.add("hidden");

    loadPendingRequests();

  } catch (err) {
    console.error("Wallet connection failed", err);
    alert("❌ Failed to connect wallet.");
  }
});

async function loadPendingRequests() {
  const container = document.getElementById("pendingContainer");
  container.innerHTML = `<p class="col-span-full text-center text-gray-600">⏳ Loading pending transfer requests...</p>`;

  try {
    const pendingLandIds = await contract.methods.getAllPendingTransferRequests().call();

    if (pendingLandIds.length === 0) {
      container.outerHTML = `
  <div class="flex items-center justify-center ">
    <div class="bg-yellow-50 border border-yellow-300 text-yellow-800 px-6 py-5 rounded-xl shadow-sm text-center max-w-md w-full">
      <div class="text-4xl mb-2">📭</div>
      <h2 class="text-lg font-semibold">No Pending Transfer Requests</h2>
      <p class="text-sm mt-1 text-yellow-700">
        You're all caught up! There are no transfer requests to approve at the moment.
      </p>
    </div>
  </div>
`;

      return;
    }

    container.innerHTML = "";
    for (const id of pendingLandIds) {
      const land = await contract.methods.lands(id).call();
      const card = document.createElement("div");
      card.className =
        "bg-gray-400 border border-gray-300 rounded-xl p-6 mb-6 shadow-sm hover:shadow-md transition";

      card.innerHTML = `
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <!-- Land ID -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs font-semibold text-orange-600 uppercase mb-1">Land ID</div>
      <div class="text-sm font-semibold text-gray-800">🏡 ${land.id}</div>
    </div>

    <!-- Plot No -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs font-semibold text-orange-600 uppercase mb-1">Plot No</div>
      <div class="text-sm font-semibold text-gray-800">${land.plotNumber}</div>
    </div>

    <!-- Area -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs font-semibold text-orange-600 uppercase mb-1">Area (sq. yd)</div>
      <div class="text-sm font-semibold text-gray-800">${land.areaSqYd}</div>
    </div>

    

    <!-- City -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs font-semibold text-orange-600 uppercase mb-1">City</div>
      <div class="text-sm font-semibold text-gray-800">${land.city}</div>
    </div>

    <!-- District -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs font-semibold text-orange-600 uppercase mb-1">District</div>
      <div class="text-sm font-semibold text-gray-800">${land.district}</div>
    </div>

    <!-- State -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs font-semibold text-orange-600 uppercase mb-1">State</div>
      <div class="text-sm font-semibold text-gray-800">${land.state}</div>
    </div>

    <!-- Status -->
    <div class="bg-white border border-gray-200 rounded-lg p-3 shadow-sm transition col-span-1 sm:col-span-2">
      <div class="text-xs font-semibold text-orange-600 uppercase mb-1">Status</div>
      <div class="text-sm font-semibold text-yellow-600">⏳ Pending Transfer</div>
    </div>

    <!-- Owner (Full Width) -->
    <div class="bg-white border border-gray-200 rounded-lg p-3 shadow-sm transition col-span-1 sm:col-span-2">
      <div class="text-xs font-semibold text-orange-600 uppercase mb-1">Current Owner</div>
      <div class="text-[11px] font-semibold text-gray-800">${land.owner}</div>
    </div>

    <!-- Requested By (Full Width) -->
    <div class="bg-white border border-gray-200 rounded-lg p-3 shadow-sm transition col-span-1 sm:col-span-2">
      <div class="text-xs font-semibold text-orange-600 uppercase mb-1">Requested By</div>
      <div class="text-[11px] font-semibold text-gray-800">${land.transferRequest}</div>
    </div>
  </div>
`;



      container.appendChild(card);
    }
  } catch (err) {
    console.error(err);
    container.innerHTML = `<p class="col-span-full text-center text-red-600">⚠️ Error loading pending requests.</p>`;
  }
}