
import { web3, contract } from '../web3/connect.js';

document.getElementById('loadMyLands').addEventListener('click', async () => {
  try {
    const accounts = await web3.eth.getAccounts();
    const landIds = await contract.methods.getLandsByOwner(accounts[0]).call();

    const myLandsList = document.getElementById('myLandsList');
    myLandsList.innerHTML = '';

    if (landIds.length === 0) {
      myLandsList.innerHTML = `
  <div class="col-span-full flex items-center justify-center mt-6">
    <div class="bg-yellow-50 border border-yellow-300 text-yellow-700 px-6 py-4 rounded-lg shadow-sm text-center max-w-xl w-full">
      <div class="flex items-center justify-center mb-2">
        <svg class="h-6 w-6 text-yellow-500 mr-2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 9v2m0 0v2m0 2h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span class="text-sm sm:text-base font-semibold">No Lands Found</span>
      </div>
      <p class="text-xs sm:text-sm">You don't have any registered lands at the moment.</p>
    </div>
  </div>
`;

      return;
    }

    for (const id of landIds) {
      const land = await contract.methods.verifyLand(id).call();

      const card = document.createElement('div');
      card.className = 'bg-orange-50 border border-orange-200 rounded-xl p-5 shadow hover:shadow-md transition';

      card.innerHTML = `
  <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div class="bg-white border border-orange-100 rounded-lg p-3 shadow-sm">
      <div class="text-xs text-orange-600 font-medium">Land ID</div>
      <div class="text-sm font-semibold text-gray-800">${id}</div>
    </div>

    <div class="bg-white border border-orange-100 rounded-lg p-3 shadow-sm">
      <div class="text-xs text-orange-600 font-medium">Plot No</div>
      <div class="text-sm font-semibold text-gray-800">${land[0]}</div>
    </div>

    <div class="bg-white border border-orange-100 rounded-lg p-3 shadow-sm">
      <div class="text-xs text-orange-600 font-medium">Area</div>
      <div class="text-sm font-semibold text-gray-800">${land[1]}</div>
    </div>

    <div class="bg-white border border-orange-100 rounded-lg p-3 shadow-sm">
      <div class="text-xs text-orange-600 font-medium">District</div>
      <div class="text-sm font-semibold text-gray-800">${land[2]}</div>
    </div>

    <div class="bg-white border border-orange-100 rounded-lg p-3 shadow-sm">
      <div class="text-xs text-orange-600 font-medium">City</div>
      <div class="text-sm font-semibold text-gray-800">${land[3]}</div>
    </div>
    <div class="bg-white border border-orange-100 rounded-lg p-3 shadow-sm">
      <div class="text-xs text-orange-600 font-medium">Province</div>
      <div class="text-sm font-semibold text-gray-800">${land[4]}</div>
    </div>

    <div class="bg-white border border-orange-100 rounded-lg p-3 shadow-sm col-span-1 sm:col-span-2">
      <div class="text-xs text-orange-600 font-medium">Owner</div>
      <div class="text-sm font-semibold text-gray-800 break-words">${land[6]}</div>
    </div>
  </div>
`;


      myLandsList.appendChild(card);
    }
  }
  catch (err) {

    myLandsList.innerHTML = `
            <div class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">
                <strong class="font-bold">Wallet Error:</strong>
                <span class="block sm:inline">Please connect your wallet to proceed.</span>
            </div>
        `;
    setTimeout(() => {
      myLandsList.innerHTML = '';
    }, 5000);

    // resultBox.classList.remove('hidden');
  }

});
