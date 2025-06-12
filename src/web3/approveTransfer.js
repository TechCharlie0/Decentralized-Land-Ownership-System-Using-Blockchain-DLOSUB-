import { web3, contract } from '../web3/connect.js';

document.getElementById('loadPendingTransfers').addEventListener('click', async () => {
    const accounts = await web3.eth.getAccounts();
    const currentAccount = accounts[0];

    // Correctly call the function with the current account
    const pendingIds = await contract.methods.getPendingTransferRequests(currentAccount).call();

    const pendingList = document.getElementById('pendingList');
    pendingList.innerHTML = '';
    for (const id of pendingIds) {
        const land = await contract.methods.verifyLand(id).call();
        const li = document.createElement('li');
        li.innerHTML = `
            Land ID: ${id}, Plot: ${land[0]}, Owner: ${land[6]}
            <button data-id="${id}" class="approveBtn ml-2 bg-green-600 text-white px-2 rounded">Approve</button>
        `;
        pendingList.appendChild(li);
    }

    document.querySelectorAll('.approveBtn').forEach(button => {
        button.addEventListener('click', async (e) => {
            const landId = e.target.getAttribute('data-id');
            try {
                await contract.methods.approveTransfer(landId).send({ from: currentAccount });
                alert('Transfer Approved');
                e.target.parentElement.remove();
            } catch (err) {
                alert('Error approving transfer: ' + err.message);
            }
        });
    });
});
