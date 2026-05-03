import { web3, contract } from "../web3/connect.js";

document.getElementById("exploreLands").addEventListener("click", async () => {
    try {
        const allLands = await contract.methods.getAllLands().call();
        const allLandsList = document.getElementById("allLandsList");
        allLandsList.innerHTML = "";

        // Filter only lands that are marked as "for sale"
        const landsForSale = allLands.filter(land => land.isForSale);

        if (landsForSale.length === 0) {
            allLandsList.innerHTML = `
                <div class="col-span-full flex items-center justify-center mt-6 px-4">
                    <div class="bg-blue-50 border border-blue-200 text-blue-800 px-6 py-5 rounded-xl shadow-md text-center w-full max-w-xl">
                        <div class="flex flex-col items-center justify-center mb-2">
                            <div class="bg-blue-100 border border-blue-300 rounded-full p-2">
                                <svg class="h-6 w-6 text-blue-600" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01M12 5a7 7 0 110 14 7 7 0 010-14z" />
                                </svg>
                            </div>
                            <span class="text-base font-semibold mt-2">No Lands For Sale</span>
                        </div>
                        <p class="text-sm sm:text-base">Currently, there are no lands marked for sale.</p>
                    </div>
                </div>`;
            return;
        }

        for (const land of landsForSale) {
            const card = document.createElement("div");
            card.className = "bg-orange-50 border border-orange-200 rounded-xl p-6 mb-6 shadow-sm hover:shadow-md transition";

            card.innerHTML = `
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm">
                        <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Land ID</div>
                        <div class="text-sm font-semibold text-gray-800">${land.id}</div>
                    </div>

                    <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm">
                        <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Plot No</div>
                        <div class="text-sm font-semibold text-gray-800">${land.plotNumber}</div>
                    </div>

                    <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm">
                        <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Area</div>
                        <div class="text-sm font-semibold text-gray-800">${land.area}</div>
                    </div>

                    <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm">
                        <div class="text-xs text-orange-600 font-semibold uppercase mb-1">District</div>
                        <div class="text-sm font-semibold text-gray-800">${land.district}</div>
                    </div>

                    <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm">
                        <div class="text-xs text-orange-600 font-semibold uppercase mb-1">City</div>
                        <div class="text-sm font-semibold text-gray-800">${land.city}</div>
                    </div>

                    <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm">
                        <div class="text-xs text-orange-600 font-semibold uppercase mb-1">State</div>
                        <div class="text-sm font-semibold text-gray-800">${land.state}</div>
                    </div>

                    <div class="bg-white border border-orange-200 rounded-lg p-4 shadow-sm col-span-1 sm:col-span-2">
                        <div class="text-xs text-orange-600 font-semibold uppercase mb-1">For Sale</div>
                        <div class="text-sm font-semibold text-gray-800">${land.isForSale ? "Yes" : "No"}</div>
                    </div>

                    <div class="col-span-1 sm:col-span-2 mt-4 text-center">
                        <button 
                            onclick="window.location.href='./requestLandTransfer.html'"
                            class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg shadow transition duration-300"
                        >
                            Buy Land
                        </button>
                    </div>
                </div>
            `;

            allLandsList.appendChild(card);
        }
    } catch (err) {
        const allLandsList = document.getElementById("allLandsList");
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
