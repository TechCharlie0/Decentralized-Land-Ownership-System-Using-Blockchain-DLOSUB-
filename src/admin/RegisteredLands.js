
import { contractABI, contractAddress } from "../contract-config.js";
// / Replace with your contract address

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

    // Hide connect button after successful connection
    // document.getElementById("connectBtn").classList.add("hidden");

    // Initialize contract
    contract = new web3.eth.Contract(contractABI, contractAddress);

    // Automatically load lands
    loadAllLands();
  } catch (error) {
    console.error("Connection failed", error);
    alert("❌ Failed to connect wallet.");
  }
});

async function loadAllLands() {
  const container = document.getElementById("landsContainer");
  container.innerHTML = `<p class="col-span-full text-center text-gray-600">⏳ Loading lands...</p>`;

  try {
    const allLands = await contract.methods.getAllLands().call();

    if (allLands.length === 0) {
      container.outerHTML = `
  <div class="flex items-center justify-center ">
    <div class="flex flex-col items-center justify-center p-6 bg-orange-50 rounded-xl shadow-md border border-orange-200 text-center max-w-md w-full">
      <div class="text-4xl mb-3">🚫</div>
      <h2 class="text-lg font-semibold text-orange-700">No Lands Found</h2>
      <p class="text-sm text-orange-600 mt-2">
        Once lands are registered or listed, they will be displayed here for you to explore.
      </p>
    </div>
  </div>
`;

      return;
    }

    container.innerHTML = "";
    allLands.forEach(land => {
      const card = document.createElement("div");
      card.className =
        "bg-gray-400 border border-gray-300 rounded-xl p-6 mb-6 shadow-sm hover:shadow-md transition";

      card.innerHTML = `
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <!-- Land ID -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Land ID</div>
      <div class="text-sm font-semibold text-gray-800">${land.id}</div>
    </div>

    <!-- plot No -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Plot No</div>
      <div class="text-sm font-semibold text-gray-800">${land.plotNumber}</div>
    </div>

   

    <!-- Area -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Area (sq. yd)</div>
      <div class="text-sm font-semibold text-gray-800">${land.areaSqYd}</div>
    </div>

    <!-- District -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">District</div>
      <div class="text-sm font-semibold text-gray-800">${land.district}</div>
    </div>

    <!-- City -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">City</div>
      <div class="text-sm font-semibold text-gray-800">${land.city}</div>
    </div>

    

    <!-- State -->
    <div class="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">State</div>
      <div class="text-sm font-semibold text-gray-800">${land.state}</div>
    </div>
    

    <!-- For Sale Status -->
    <div class="bg-white border border-gray-200 rounded-lg p-3 shadow-sm hover:shadow-md transition col-span-1 sm:col-span-2">
      <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Owner</div>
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
