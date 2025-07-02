import { web3, contract } from '../web3/connect.js';

document.getElementById('loadPendingTransfers').addEventListener('click', async () => {
  try {
    const accounts = await web3.eth.getAccounts();
    const currentAccount = accounts[0];

    const pendingIds = await contract.methods.getPendingTransferRequests(currentAccount).call();

    const pendingList = document.getElementById('pendingList');
    pendingList.innerHTML = '';

    if (pendingIds.length === 0) {
      pendingList.innerHTML = `
        <div class="col-span-full flex items-center justify-center mt-6">
          <div class="bg-yellow-50 border border-yellow-300 text-yellow-700 px-6 py-4 rounded-lg shadow-sm text-center max-w-xl w-full">
            <div class="flex items-center justify-center mb-2">
              <svg class="h-6 w-6 text-yellow-500 mr-2" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 9v2m0 0v2m0 2h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span class="text-sm sm:text-base font-semibold">No Pending Transfer Requests</span>
            </div>
            <p class="text-xs sm:text-sm">You're all caught up! There are no transfer requests to approve right now.</p>
          </div>
        </div>
      `;
      return;
    }

    for (const id of pendingIds) {
      const landReq = await contract.methods.lands(id).call();
      const land = await contract.methods.verifyLand(id).call();
      const card = document.createElement('div');
      card.className = 'bg-orange-50 border border-orange-200 rounded-xl p-6 mb-6 shadow-sm hover:shadow-md transition';

      card.innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="bg-white border border-orange-200 rounded-lg p-3 shadow-sm hover:shadow-md transition">
            <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Land ID</div>
            <div class="text-sm font-semibold text-gray-800">${id}</div>
          </div>

          <div class="bg-white border border-orange-200 rounded-lg p-3 shadow-sm hover:shadow-md transition">
            <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Plot No</div>
            <div class="text-sm font-semibold text-gray-800">${land[0]}</div>
          </div>

          <div class="bg-white border border-orange-200 rounded-lg p-3 shadow-sm hover:shadow-md transition col-span-2">
            <div class="text-xs text-orange-600 font-semibold uppercase mb-1">Requested By</div>
            <div class="text-sm font-semibold text-gray-800 break-words">${landReq.transferRequest}</div>
          </div>

          <div class="col-span-1 sm:col-span-2 mt-4 flex justify-center gap-4">
            <button data-id="${id}" class="approveBtn bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow transition">
              ✅ Approve
            </button>
            <button data-id="${id}" class="rejectBtn bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg shadow transition">
              ❌ Reject
            </button>
          </div>
        </div>
      `;

      pendingList.appendChild(card);
    }

    // ✅ Approve Handler
    document.querySelectorAll('.approveBtn').forEach(button => {
      button.addEventListener('click', async (e) => {
        const landId = e.target.getAttribute('data-id');
        try {
          await contract.methods.approveTransfer(landId).send({ from: currentAccount });
          const successDiv = document.getElementById("sucess-approve");
          successDiv.innerHTML = `
            <div class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative shadow-md" role="alert">
              <strong class="font-bold">✅ Transfer Approved!</strong>
              <span class="block sm:inline">The land ownership has been successfully transferred.</span>
            </div>
          `;
          setTimeout(() => { successDiv.innerHTML = ""; }, 5000);
          e.target.closest('div').parentElement.remove(); // remove the card
        } catch (err) {
          alert('Error approving transfer: ' + err.message);
        }
      });
    });

    // ❌ Reject Handler
    document.querySelectorAll('.rejectBtn').forEach(button => {
      button.addEventListener('click', async (e) => {
        const landId = e.target.getAttribute('data-id');
        try {
          await contract.methods.denyTransfer(landId).send({ from: currentAccount });
          const successDiv = document.getElementById("sucess-approve");
          successDiv.innerHTML = `
            <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative shadow-md" role="alert">
              <strong class="font-bold">❌ Transfer Rejected!</strong>
              <span class="block sm:inline">The transfer request has been denied.</span>
            </div>
          `;
          setTimeout(() => { successDiv.innerHTML = ""; }, 5000);
          e.target.closest('div').parentElement.remove(); // remove the card
        } catch (err) {
          alert('Error rejecting transfer: ' + err.message);
        }
      });
    });

  } catch (error) {
    const pendingList = document.getElementById('pendingList');
    pendingList.innerHTML = `
      <div class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative text-sm">
        <strong class="font-bold">Wallet Error:</strong>
        <span class="block sm:inline">Please connect your wallet to proceed.</span>
      </div>
    `;
    setTimeout(() => {
      pendingList.innerHTML = '';
    }, 5000);
  }
});
