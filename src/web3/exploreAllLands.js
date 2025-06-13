import { web3, contract } from "../web3/connect.js";

document.getElementById("exploreLands").addEventListener("click", async () => {

  try {
    const allLands = await contract.methods.getAllLands().call();
    const allLandsList = document.getElementById("allLandsList");
    allLandsList.innerHTML = "";

    if (allLands.length === 0) {
      allLandsList.innerHTML = `<p class="text-center text-gray-500 col-span-full">No lands found on the platform.</p>`;
      return;
    }

    for (const land of allLands) {
      const card = document.createElement("div");
      card.className =
        "bg-orange-50 border border-orange-200 rounded-xl p-6 mb-6 shadow-sm hover:shadow-md transition";

      card.innerHTML = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
          <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Land ID</div>
          <div class="text-sm font-semibold text-gray-800">${land.id}</div>
        </div>

        <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
          <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Plot No</div>
          <div class="text-sm font-semibold text-gray-800">${land.plotNumber
        }</div>
        </div>

        <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
          <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Area</div>
          <div class="text-sm font-semibold text-gray-800">${land.area}</div>
        </div>

        <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
          <div class="text-xs text-orange-600 font-semibold uppercase mb-1">District</div>
          <div class="text-sm font-semibold text-gray-800">${land.district
        }</div>
        </div>

        <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
          <div class="text-xs text-orange-600 font-semibold uppercase mb-1">City</div>
          <div class="text-sm font-semibold text-gray-800">${land.city}</div>
        </div>

        <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm hover:shadow-md transition">
          <div class="text-xs text-orange-600 font-semibold uppercase mb-1">State</div>
          <div class="text-sm font-semibold text-gray-800">${land.state}</div>
        </div>

        <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm hover:shadow-md transition col-span-1 sm:col-span-2">
          <div class="text-xs text-orange-600 font-semibold uppercase mb-1">For Sale</div>
          <div class="text-sm font-semibold text-gray-800">${land.isForSale ? "Yes" : "No"
        }</div>
        </div>

        <div class="col-span-1 sm:col-span-2 mt-4 text-center">
          <button 
            onclick="window.location.href='./requestLandTransfer.html'"
            class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg shadow transition duration-300"
          >
            View Details
          </button>
        </div>
      </div>
    `;

      allLandsList.appendChild(card);
    }
  }
  catch (err) {

    allLandsList.innerHTML = `
            <div class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">
                <strong class="font-bold">Wallet Error:</strong>
                <span class="block sm:inline">Please connect your wallet to proceed.</span>
            </div>
        `;
    setTimeout(() => {
      allLandsList.innerHTML = '';
    }, 5000);
  }
});
