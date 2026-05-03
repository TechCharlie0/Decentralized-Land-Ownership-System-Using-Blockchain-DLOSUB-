

import { contractABI, contractAddress } from "../contract-config.js";

let web3;
let contract;
let accounts;

// document.getElementById("connectBtn").addEventListener("click", async () => {
window.addEventListener("load", async () => {
  if (typeof window.ethereum === 'undefined') {
    alert("Please install MetaMask to continue.");
    return;
  }

  try {
    web3 = new Web3(window.ethereum);
    accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });

    // document.getElementById("connectBtn").classList.add("hidden");

    contract = new web3.eth.Contract(contractABI, contractAddress);

    loadLandsForSale();
  } catch (error) {
    console.error("Connection failed", error);
    alert("❌ Failed to connect wallet.");
  }
});

async function loadLandsForSale() {
  const container = document.getElementById("landsContainer");
  container.innerHTML = `<p class="col-span-full text-center text-gray-600">⏳ Loading lands for sale...</p>`;

  try {
    const allLands = await contract.methods.getAllLands().call();
    const landsForSale = allLands.filter(land => land.isForSale);

    if (landsForSale.length === 0) {
      container.outerHTML = `
  <div class="flex items-center justify-center ">
    <div class="bg-orange-50 border border-orange-200 text-orange-700 px-6 py-5 rounded-xl shadow-sm text-center max-w-md w-full">
      <div class="text-4xl mb-2">🚫</div>
      <h2 class="text-lg font-semibold">No Lands Currently for Sale</h2>
      <p class="text-sm mt-1 text-orange-600">
        Please check back later or explore other available features.
      </p>
    </div>
  </div>
`;

      return;
    }

    container.innerHTML = "";
    landsForSale.forEach(land => {
      const card = document.createElement("div");
      card.className =
        "bg-gray-400 border border-gray-300 rounded-xl p-6 mb-6 shadow-sm hover:shadow-md transition";

      card.innerHTML = `
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <!-- Land ID -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Land ID</div>
      <div class="text-sm font-bold text-green-600">🏡 ${land.id}</div>
    </div>

    <!-- Owner -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">status</div>
      <div class="text-sm font-semibold ${land.isForSale ? 'text-green-600' : 'text-red-600'
        }">
        ${land.isForSale ? "For Sale" : "Not For Sale"}
      </div>
    </div>

    <!-- Plot No -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Plot No</div>
      <div class="text-sm font-semibold text-gray-800">${land.plotNumber}</div>
    </div>

    <!-- Area -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Area (sq. yd)</div>
      <div class="text-sm font-semibold text-gray-800">${land.areaSqYd}</div>
    </div>

    <!-- City -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">City</div>
      <div class="text-sm font-semibold text-gray-800">${land.city}</div>
    </div>

    <!-- District -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">District</div>
      <div class="text-sm font-semibold text-gray-800">${land.district}</div>
    </div>

    <!-- State -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">State</div>
      <div class="text-sm font-semibold text-gray-800">${land.state}</div>
    </div>

    <!-- Status -->
    <div class="bg-white border border-gray-200 rounded-lg p-3 shadow-sm transition col-span-1 sm:col-span-2">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">owner</div>
            <div class="text-[11px] font-semibold text-gray-800">${land.owner}</div>

    </div>
  </div>
`;




      container.appendChild(card);
    });
  } catch (err) {
    console.error(err);
    container.innerHTML = `<p class="col-span-full text-center text-red-600">⚠️ Error loading lands.</p>`;
  }
}
